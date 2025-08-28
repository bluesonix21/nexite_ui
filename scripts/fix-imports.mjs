#!/usr/bin/env node

/**
 * Fix-Imports Script
 * 
 * This script converts relative imports to types.ts files to use the @nexite/types alias.
 * It processes all TypeScript files in the project and replaces patterns like:
 * - '../types' -> '@nexite/types'  
 * - '../../types' -> '@nexite/types'
 * - '../../../types' -> '@nexite/types'
 * - './types' -> '@nexite/types' (when in root)
 * 
 * Usage: node scripts/fix-imports.mjs [--dry-run]
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, dirname, relative } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

const isDryRun = process.argv.includes('--dry-run');

// Track changes for diff output
const changes = [];
let processedFiles = 0;
let modifiedFiles = 0;

/**
 * Get all TypeScript files recursively
 */
function getAllTsFiles(dir, files = []) {
  const items = readdirSync(dir);
  
  for (const item of items) {
    const fullPath = join(dir, item);
    const stat = statSync(fullPath);
    
    if (stat.isDirectory()) {
      // Skip node_modules, .git, dist, build directories
      if (!['node_modules', '.git', 'dist', 'build', 'scripts'].includes(item)) {
        getAllTsFiles(fullPath, files);
      }
    } else if (stat.isFile() && (item.endsWith('.ts') || item.endsWith('.tsx'))) {
      files.push(fullPath);
    }
  }
  
  return files;
}

/**
 * Check if a file path is a root types import that should be converted
 */
function isTypesImport(importPath, currentFilePath) {
  // Only convert imports that point to the root types.ts file
  // Match patterns like '../../../types' (going up to root), but NOT './types' (local types)
  if (importPath === './types') {
    return false; // Don't convert local types imports
  }
  
  // Match patterns like '../types', '../../types', '../../../types'
  return /^(\.\.\/)+types$/.test(importPath);
}

/**
 * Get the appropriate @nexite/types import path
 */
function getTypesAlias(originalPath, currentFilePath) {
  // All root types imports should use @nexite/types
  return '@nexite/types';
}

/**
 * Process import statements in a file
 */
function processImports(content, filePath) {
  const lines = content.split('\n');
  const modifiedLines = [];
  let hasChanges = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Match import statements
    // Handles: import { ... } from '...';
    // Handles: import * as ... from '...';  
    // Handles: import ... from '...';
    const importMatch = line.match(/^(\s*import\s+(?:(?:\{[^}]*\}|\*\s+as\s+\w+|\w+)\s+from\s+)?['"`])([^'"`]+)(['"`][^;]*;?\s*)$/);
    
    if (importMatch) {
      const [, prefix, importPath, suffix] = importMatch;
      
      if (isTypesImport(importPath, filePath)) {
        const newPath = getTypesAlias(importPath, filePath);
        const newLine = `${prefix}${newPath}${suffix}`;
        
        if (newLine !== line) {
          changes.push({
            file: relative(rootDir, filePath),
            lineNumber: i + 1,
            oldLine: line,
            newLine: newLine
          });
          hasChanges = true;
          modifiedLines.push(newLine);
        } else {
          modifiedLines.push(line);
        }
      } else {
        modifiedLines.push(line);
      }
    } else {
      modifiedLines.push(line);
    }
  }
  
  return {
    content: modifiedLines.join('\n'),
    hasChanges
  };
}

/**
 * Process a single file
 */
function processFile(filePath) {
  try {
    const content = readFileSync(filePath, 'utf8');
    const result = processImports(content, filePath);
    
    processedFiles++;
    
    if (result.hasChanges) {
      modifiedFiles++;
      
      if (!isDryRun) {
        writeFileSync(filePath, result.content, 'utf8');
      }
    }
    
    return result.hasChanges;
  } catch (error) {
    console.error(`Error processing file ${filePath}:`, error.message);
    return false;
  }
}

/**
 * Generate and display diff
 */
function displayDiff() {
  if (changes.length === 0) {
    console.log('✨ No import changes needed!');
    return;
  }
  
  console.log('\n📋 Import Changes Summary:\n');
  
  let currentFile = '';
  for (const change of changes) {
    if (change.file !== currentFile) {
      currentFile = change.file;
      console.log(`\n📁 ${currentFile}:`);
    }
    
    console.log(`  Line ${change.lineNumber}:`);
    console.log(`    - ${change.oldLine.trim()}`);
    console.log(`    + ${change.newLine.trim()}`);
  }
}

/**
 * Main execution
 */
function main() {
  console.log('🔧 Nexite Import Fixer');
  console.log('====================');
  console.log(`Mode: ${isDryRun ? 'DRY RUN' : 'APPLY CHANGES'}`);
  console.log(`Root: ${rootDir}`);
  console.log('');
  
  // Get all TypeScript files
  console.log('📂 Scanning for TypeScript files...');
  const tsFiles = getAllTsFiles(rootDir);
  console.log(`Found ${tsFiles.length} TypeScript files`);
  
  // Process each file
  console.log('\n🔄 Processing files...');
  
  for (const filePath of tsFiles) {
    processFile(filePath);
  }
  
  // Display results
  console.log('\n📊 Results:');
  console.log(`  Processed: ${processedFiles} files`);
  console.log(`  Modified: ${modifiedFiles} files`);
  console.log(`  Changes: ${changes.length} import statements`);
  
  // Show diff
  displayDiff();
  
  // Final message
  if (changes.length > 0) {
    if (isDryRun) {
      console.log('\n💡 Run without --dry-run to apply these changes');
    } else {
      console.log('\n✅ Import fixes applied successfully!');
      console.log('\n🧪 Recommended next steps:');
      console.log('  1. Run: npm run typecheck');  
      console.log('  2. Run: npm run build');
      console.log('  3. Test your application');
    }
  }
}

// Run the script
main();