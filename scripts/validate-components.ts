#!/usr/bin/env tsx
/**
 * Component validation script with strict requirements
 * Ensures all components have required fields and proper structure
 */

import { registry, listComponents, report } from '../registry/index';
import type { NexiteComponent } from '../types';

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m',
  bold: '\x1b[1m'
};

interface ValidationResult {
  component: string;
  errors: string[];
  warnings: string[];
  passed: boolean;
}

interface ValidationReport {
  total: number;
  passed: number;
  failed: number;
  warnings: number;
  byCategory: Record<string, number>;
  missingIcon: string[];
  missingVersion: string[];
  missingPreview: string[];
  invalidVersion: string[];
  errors: ValidationResult[];
  warningsList: ValidationResult[];
}

class ComponentValidator {
  private results: ValidationResult[] = [];
  private report: ValidationReport = {
    total: 0,
    passed: 0,
    failed: 0,
    warnings: 0,
    byCategory: {},
    missingIcon: [],
    missingVersion: [],
    missingPreview: [],
    invalidVersion: [],
    errors: [],
    warningsList: []
  };

  /**
   * Validate semver-like version string
   */
  private isValidVersion(version: string): boolean {
    if (!version) return false;
    // Simple semver pattern: X.Y.Z or vX.Y.Z with optional pre-release
    const semverPattern = /^v?\d+\.\d+\.\d+(-[\w\.\-]+)?$/;
    return semverPattern.test(version);
  }

  /**
   * Validate a single component
   */
  private validateComponent(component: NexiteComponent): ValidationResult {
    const result: ValidationResult = {
      component: component?.id || 'UNKNOWN',
      errors: [],
      warnings: [],
      passed: true
    };

    // Required fields validation
    if (!component.id?.trim()) {
      result.errors.push('Missing required field: id');
      result.passed = false;
    }

    if (!component.label?.trim()) {
      result.errors.push('Missing required field: label');
      result.passed = false;
    }

    if (!component.category?.trim()) {
      result.errors.push('Missing required field: category');
      result.passed = false;
    } else if (typeof component.category !== 'string') {
      result.errors.push('Field "category" must be a string');
      result.passed = false;
    }

    // Icon validation (REQUIRED)
    if (!component.icon?.trim()) {
      result.errors.push('Missing required field: icon');
      result.passed = false;
      this.report.missingIcon.push(component.id || 'UNKNOWN');
    } else if (typeof component.icon !== 'string') {
      result.errors.push('Field "icon" must be a string');
      result.passed = false;
    }

    // Version validation (REQUIRED)
    if (!component.version?.trim()) {
      result.errors.push('Missing required field: version');
      result.passed = false;
      this.report.missingVersion.push(component.id || 'UNKNOWN');
    } else if (!this.isValidVersion(component.version)) {
      result.errors.push(`Invalid version format: "${component.version}" (expected semver like 1.0.0)`);
      result.passed = false;
      this.report.invalidVersion.push(component.id || 'UNKNOWN');
    }

    // AI metadata validation (REQUIRED)
    if (!component.ai) {
      result.errors.push('Missing required field: ai');
      result.passed = false;
    } else {
      // Check AI sub-fields
      if (!component.ai.description?.trim()) {
        result.errors.push('Missing required field: ai.description');
        result.passed = false;
      }
      if (!Array.isArray(component.ai.keywords) || component.ai.keywords.length === 0) {
        result.errors.push('Field "ai.keywords" must be a non-empty array');
        result.passed = false;
      }
      if (!Array.isArray(component.ai.intents) || component.ai.intents.length === 0) {
        result.errors.push('Field "ai.intents" must be a non-empty array');
        result.passed = false;
      }
    }

    // Template validation (REQUIRED)
    if (!component.template) {
      result.errors.push('Missing required field: template');
      result.passed = false;
    } else if (typeof component.template !== 'function') {
      result.errors.push('Field "template" must be a function');
      result.passed = false;
    }

    // Preview validation (WARNING ONLY)
    if (!component.preview) {
      result.warnings.push('Missing recommended field: preview');
      this.report.missingPreview.push(component.id || 'UNKNOWN');
    } else if (!component.preview.demoProps) {
      result.warnings.push('Field "preview.demoProps" is missing');
    }

    // Optional but recommended fields
    if (!component.description?.trim()) {
      result.warnings.push('Missing recommended field: description');
    }

    if (!component.defaultProps) {
      result.warnings.push('Missing recommended field: defaultProps');
    }

    if (!component.author?.trim()) {
      result.warnings.push('Missing recommended field: author');
    }

    if (!component.lastUpdated?.trim()) {
      result.warnings.push('Missing recommended field: lastUpdated');
    }

    if (!Array.isArray(component.tags) || component.tags.length === 0) {
      result.warnings.push('Field "tags" should be a non-empty array');
    }

    // Track category
    if (component.category) {
      this.report.byCategory[component.category] = (this.report.byCategory[component.category] || 0) + 1;
    }

    return result;
  }

  /**
   * Validate all components
   */
  public validateAll(): ValidationReport {
    const components = listComponents();
    this.report.total = components.length;

    console.log(`${colors.cyan}${colors.bold}🔍 Validating ${components.length} components...${colors.reset}\n`);

    components.forEach(component => {
      const result = this.validateComponent(component);
      this.results.push(result);

      if (result.passed) {
        this.report.passed++;
      } else {
        this.report.failed++;
        this.report.errors.push(result);
      }

      if (result.warnings.length > 0) {
        this.report.warnings++;
        this.report.warningsList.push(result);
      }
    });

    return this.report;
  }

  /**
   * Print validation report
   */
  public printReport(): void {
    const report = this.report;

    // Print header
    console.log(`${colors.bold}📊 Component Validation Report${colors.reset}\n`);
    console.log('─'.repeat(60));

    // Summary statistics
    const passRate = report.total > 0 ? ((report.passed / report.total) * 100).toFixed(1) : '0';
    
    console.log(`Total Components: ${colors.cyan}${report.total}${colors.reset}`);
    console.log(`Passed: ${colors.green}${report.passed}${colors.reset}`);
    console.log(`Failed: ${colors.red}${report.failed}${colors.reset}`);
    console.log(`Pass Rate: ${report.failed === 0 ? colors.green : colors.yellow}${passRate}%${colors.reset}`);
    console.log(`Components with Warnings: ${colors.yellow}${report.warnings}${colors.reset}`);
    console.log('─'.repeat(60));

    // Category breakdown
    console.log(`\n${colors.bold}📂 Components by Category:${colors.reset}`);
    Object.entries(report.byCategory)
      .sort(([, a], [, b]) => b - a)
      .forEach(([category, count]) => {
        console.log(`  ${category}: ${colors.cyan}${count}${colors.reset}`);
      });

    // Missing required fields
    if (report.missingIcon.length > 0) {
      console.log(`\n${colors.red}${colors.bold}❌ Components Missing Icon (${report.missingIcon.length}):${colors.reset}`);
      report.missingIcon.forEach(id => {
        console.log(`  ${colors.red}• ${id}${colors.reset}`);
      });
    }

    if (report.missingVersion.length > 0) {
      console.log(`\n${colors.red}${colors.bold}❌ Components Missing Version (${report.missingVersion.length}):${colors.reset}`);
      report.missingVersion.forEach(id => {
        console.log(`  ${colors.red}• ${id}${colors.reset}`);
      });
    }

    if (report.invalidVersion.length > 0) {
      console.log(`\n${colors.red}${colors.bold}❌ Components with Invalid Version (${report.invalidVersion.length}):${colors.reset}`);
      report.invalidVersion.forEach(id => {
        console.log(`  ${colors.red}• ${id}${colors.reset}`);
      });
    }

    // Missing preview (warning only)
    if (report.missingPreview.length > 0) {
      console.log(`\n${colors.yellow}${colors.bold}⚠️  Components Missing Preview (${report.missingPreview.length}):${colors.reset}`);
      const previewSample = report.missingPreview.slice(0, 10);
      previewSample.forEach(id => {
        console.log(`  ${colors.yellow}• ${id}${colors.reset}`);
      });
      if (report.missingPreview.length > 10) {
        console.log(`  ${colors.gray}... and ${report.missingPreview.length - 10} more${colors.reset}`);
      }
    }

    // Detailed errors
    if (report.errors.length > 0) {
      console.log(`\n${colors.red}${colors.bold}❌ Validation Errors:${colors.reset}`);
      report.errors.forEach(result => {
        console.log(`\n  ${colors.red}${result.component}:${colors.reset}`);
        result.errors.forEach(error => {
          console.log(`    ${colors.red}• ${error}${colors.reset}`);
        });
      });
    }

    // Final status
    console.log('\n' + '═'.repeat(60));
    if (report.failed === 0) {
      console.log(`${colors.green}${colors.bold}✅ All components passed validation!${colors.reset}`);
    } else {
      console.log(`${colors.red}${colors.bold}❌ Validation failed: ${report.failed} components have errors${colors.reset}`);
    }

    // Registry report integration
    console.log(`\n${colors.bold}📈 Registry Health Report:${colors.reset}`);
    try {
      const registryReport = report();
      console.log(`  Total registered: ${registryReport.total}`);
      console.log(`  Categories: ${Object.keys(registryReport.byCategory).length}`);
      
      const fieldsWithIssues = Object.keys(registryReport.missingFields || {}).length;
      if (fieldsWithIssues > 0) {
        console.log(`  ${colors.yellow}Components with missing fields: ${fieldsWithIssues}${colors.reset}`);
      }
    } catch (error) {
      console.log(`  ${colors.gray}Unable to fetch registry report${colors.reset}`);
    }
  }

  /**
   * Check if validation passed
   */
  public isPassed(): boolean {
    return this.report.failed === 0;
  }
}

// Main execution
async function main() {
  console.log(`${colors.magenta}${colors.bold}🛡️  Component Validation - Strict Mode${colors.reset}\n`);

  const validator = new ComponentValidator();
  const report = validator.validateAll();
  
  validator.printReport();

  // Exit with error if validation failed
  if (!validator.isPassed()) {
    console.log(`\n${colors.red}💥 Validation failed. Please fix the errors above.${colors.reset}`);
    process.exit(1);
  } else {
    console.log(`\n${colors.green}✨ All validations passed!${colors.reset}`);
    process.exit(0);
  }
}

// Run if executed directly
main().catch(error => {
  console.error(`${colors.red}Fatal error:${colors.reset}`, error);
  process.exit(1);
});

export { ComponentValidator, ValidationReport };