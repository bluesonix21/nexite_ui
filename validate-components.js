#!/usr/bin/env node

/**
 * @fileoverview Component validation script for Nexite UI Library
 * Validates component schemas, ID uniqueness, and structural consistency
 * 
 * Usage: node validate-components.js
 * Exit codes: 0 = success, 1 = validation errors found
 */

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const COMPONENT_DIRS = [
  'content',
  'sections', 
  'forms',
  'navigation',
  'interactive',
  'dashboards',
  'media',
  'layout',
  'ecommerce',
  'ui-elements',
  'data'
];

const REQUIRED_FILES = ['index.ts', 'types.ts', 'template.ts', 'variants.ts', 'examples.ts'];
const COMPONENT_ID_PATTERN = /^nx-(content|sections|forms|navigation|interactive|dashboards|media|layout|ecommerce|ui-elements|data)-[\w-]+$/;

// Validation state
let errors = [];
let warnings = [];
let componentIds = new Set();

/**
 * Log validation error with detailed context
 */
function logError(file, field, message, details = null) {
  const error = {
    type: 'error',
    file: path.relative(__dirname, file),
    field,
    message,
    details
  };
  errors.push(error);
  console.error(`❌ ERROR: ${error.file}${field ? `:${field}` : ''} - ${message}`);
  if (details) {
    console.error(`   Details: ${details}`);
  }
}

/**
 * Log validation warning
 */
function logWarning(file, field, message, details = null) {
  const warning = {
    type: 'warning',
    file: path.relative(__dirname, file),
    field,
    message,
    details
  };
  warnings.push(warning);
  console.warn(`⚠️  WARNING: ${warning.file}${field ? `:${field}` : ''} - ${message}`);
  if (details) {
    console.warn(`   Details: ${details}`);
  }
}

/**
 * Log success message
 */
function logSuccess(message) {
  console.log(`✅ ${message}`);
}

/**
 * Check if a file exists
 */
async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Safely parse TypeScript file content
 */
async function parseTypeScriptFile(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    return content;
  } catch (error) {
    logError(filePath, null, `Failed to read file: ${error.message}`);
    return null;
  }
}

/**
 * Extract component export from index.ts file
 */
function extractComponentFromIndex(content, filePath) {
  try {
    // Look for export const ...Component: NexiteComponent pattern
    const componentMatch = content.match(/export\s+const\s+(\w+):\s*NexiteComponent<[^>]*>\s*=\s*\{([\s\S]*?)\}(?:\s*;)?(?:\s*export|$)/);
    
    if (!componentMatch) {
      logError(filePath, 'component', 'No valid NexiteComponent export found');
      return null;
    }

    const componentBody = componentMatch[2];
    
    // Extract key fields using regex patterns
    const component = {};
    
    // Extract id
    const idMatch = componentBody.match(/id:\s*['"`]([^'"`]+)['"`]/);
    if (idMatch) component.id = idMatch[1];
    
    // Extract label
    const labelMatch = componentBody.match(/label:\s*['"`]([^'"`]+)['"`]/);
    if (labelMatch) component.label = labelMatch[1];
    
    // Extract category
    const categoryMatch = componentBody.match(/category:\s*['"`]([^'"`]+)['"`]/);
    if (categoryMatch) component.category = categoryMatch[1];
    
    // Extract version
    const versionMatch = componentBody.match(/version:\s*['"`]([^'"`]+)['"`]/);
    if (versionMatch) component.version = versionMatch[1];
    
    // Extract description
    const descMatch = componentBody.match(/description:\s*['"`]([^'"`]+)['"`]/);
    if (descMatch) component.description = descMatch[1];
    
    // Extract required props
    const reqPropsMatch = componentBody.match(/requiredProps:\s*\[([\s\S]*?)\]/);
    if (reqPropsMatch) {
      const propsStr = reqPropsMatch[1];
      component.requiredProps = propsStr
        .split(',')
        .map(prop => prop.replace(/['"`\s]/g, ''))
        .filter(prop => prop.length > 0);
    }

    return component;
  } catch (error) {
    logError(filePath, 'parsing', `Failed to parse component: ${error.message}`);
    return null;
  }
}

/**
 * Validate component ID format and uniqueness
 */
function validateComponentId(component, filePath) {
  const { id, category } = component;
  
  if (!id) {
    logError(filePath, 'id', 'Component ID is required');
    return false;
  }
  
  if (typeof id !== 'string') {
    logError(filePath, 'id', 'Component ID must be a string');
    return false;
  }
  
  if (!COMPONENT_ID_PATTERN.test(id)) {
    logError(filePath, 'id', `Invalid ID format: ${id}`, 
      'Expected format: nx-{category}-{name}');
    return false;
  }
  
  // Check if ID matches category
  const expectedPrefix = `nx-${category}-`;
  if (!id.startsWith(expectedPrefix)) {
    logError(filePath, 'id', `ID category mismatch: ${id}`, 
      `Expected to start with: ${expectedPrefix}`);
    return false;
  }
  
  // Check uniqueness
  if (componentIds.has(id)) {
    logError(filePath, 'id', `Duplicate component ID: ${id}`);
    return false;
  }
  
  componentIds.add(id);
  return true;
}

/**
 * Validate component schema
 */
function validateComponentSchema(component, filePath) {
  let isValid = true;
  
  // Required fields
  const requiredFields = ['id', 'label', 'category', 'version', 'description'];
  
  for (const field of requiredFields) {
    if (!component[field]) {
      logError(filePath, field, `Required field missing: ${field}`);
      isValid = false;
    } else if (typeof component[field] !== 'string') {
      logError(filePath, field, `Field must be string: ${field}`);
      isValid = false;
    }
  }
  
  // Validate category
  if (component.category && !COMPONENT_DIRS.includes(component.category)) {
    logError(filePath, 'category', `Invalid category: ${component.category}`, 
      `Valid categories: ${COMPONENT_DIRS.join(', ')}`);
    isValid = false;
  }
  
  // Validate version format
  if (component.version && !/^\d+\.\d+\.\d+$/.test(component.version)) {
    logWarning(filePath, 'version', `Version should follow semver format: ${component.version}`);
  }
  
  return isValid;
}

/**
 * Validate component file structure
 */
async function validateComponentStructure(componentDir, componentName) {
  let isValid = true;
  
  for (const requiredFile of REQUIRED_FILES) {
    const filePath = path.join(componentDir, requiredFile);
    const exists = await fileExists(filePath);
    
    if (!exists) {
      logError(componentDir, requiredFile, `Missing required file: ${requiredFile}`);
      isValid = false;
    }
  }
  
  return isValid;
}

/**
 * Validate a single component directory
 */
async function validateComponent(categoryDir, componentName) {
  const componentDir = path.join(categoryDir, componentName);
  const indexPath = path.join(componentDir, 'index.ts');
  
  console.log(`\n🔍 Validating component: ${componentName}`);
  
  // Check file structure
  const structureValid = await validateComponentStructure(componentDir, componentName);
  
  // Parse and validate component definition
  const content = await parseTypeScriptFile(indexPath);
  if (!content) return false;
  
  const component = extractComponentFromIndex(content, indexPath);
  if (!component) return false;
  
  // Validate schema
  const schemaValid = validateComponentSchema(component, indexPath);
  
  // Validate ID
  const idValid = validateComponentId(component, indexPath);
  
  const isValid = structureValid && schemaValid && idValid;
  
  if (isValid) {
    logSuccess(`Component validated: ${component.id}`);
  }
  
  return isValid;
}

/**
 * Validate all components in a category directory
 */
async function validateCategory(categoryName) {
  const categoryDir = path.join(__dirname, categoryName);
  
  try {
    const entries = await fs.readdir(categoryDir, { withFileTypes: true });
    const components = entries.filter(entry => entry.isDirectory()).map(entry => entry.name);
    
    console.log(`\n📁 Validating category: ${categoryName} (${components.length} components)`);
    
    let categoryValid = true;
    
    for (const componentName of components) {
      const componentValid = await validateComponent(categoryDir, componentName);
      if (!componentValid) {
        categoryValid = false;
      }
    }
    
    return categoryValid;
  } catch (error) {
    if (error.code === 'ENOENT') {
      logWarning(__dirname, categoryName, `Category directory not found: ${categoryName}`);
      return true; // Not an error if category doesn't exist yet
    }
    logError(__dirname, categoryName, `Failed to read category directory: ${error.message}`);
    return false;
  }
}

/**
 * Generate validation summary
 */
function printSummary() {
  console.log('\n' + '='.repeat(60));
  console.log('📊 VALIDATION SUMMARY');
  console.log('='.repeat(60));
  
  console.log(`✅ Components validated: ${componentIds.size}`);
  console.log(`⚠️  Warnings: ${warnings.length}`);
  console.log(`❌ Errors: ${errors.length}`);
  
  if (errors.length === 0 && warnings.length === 0) {
    console.log('\n🎉 All validations passed! Your component library is in excellent shape.');
  } else if (errors.length === 0) {
    console.log('\n✅ No errors found, but please review warnings above.');
  } else {
    console.log('\n💥 Validation failed! Please fix the errors listed above.');
    console.log('\nERROR BREAKDOWN:');
    const errorsByFile = errors.reduce((acc, error) => {
      acc[error.file] = (acc[error.file] || 0) + 1;
      return acc;
    }, {});
    
    Object.entries(errorsByFile).forEach(([file, count]) => {
      console.log(`   ${file}: ${count} error${count > 1 ? 's' : ''}`);
    });
  }
}

/**
 * Main validation function
 */
async function validateComponents() {
  console.log('🚀 Starting Nexite UI Component Validation');
  console.log('🔍 Checking component schemas, IDs, and structure...\n');
  
  console.log('📁 Scanning directories:', COMPONENT_DIRS.join(', '));
  console.log('🎯 Target patterns: component IDs, schema validation, file structure');
  console.log('');
  
  let allValid = true;
  
  // Validate each component category
  for (const categoryName of COMPONENT_DIRS) {
    const categoryValid = await validateCategory(categoryName);
    if (!categoryValid) {
      allValid = false;
    }
  }
  
  // Print summary
  printSummary();
  
  // Exit with appropriate code
  process.exit(errors.length === 0 ? 0 : 1);
}

// Run validation if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  validateComponents().catch(error => {
    console.error('💥 Unexpected error during validation:', error);
    process.exit(1);
  });
}

export { validateComponents };