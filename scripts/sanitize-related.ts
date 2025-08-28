#!/usr/bin/env tsx
/**
 * Sanitize related component references
 * Ensures all ai.related IDs actually exist in the registry
 * Auto-prunes broken references or remaps them based on configuration
 */

import * as fs from 'fs';
import * as path from 'path';
import glob from 'fast-glob';

// Import registry to get valid component IDs
import { registry, listComponents } from '../registry/index';

interface SanitizeResult {
  component: string;
  file: string;
  original: string[];
  kept: string[];
  missing: string[];
  modified: boolean;
}

interface SanitizeOptions {
  write: boolean;
  verbose: boolean;
}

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

class RelatedSanitizer {
  private validIds: Set<string>;
  private aliasMap: Map<string, string>;
  private results: SanitizeResult[] = [];
  
  constructor() {
    // Build set of valid component IDs from registry
    this.validIds = new Set(listComponents().map(c => c.id));
    
    // Optional alias map for remapping old IDs to new ones
    this.aliasMap = new Map([
      // Examples:
      // ['nx-ui-card', 'nx-content-card'],
      // ['nx-sections-hero-banner', 'nx-sections-hero'],
    ]);
  }

  /**
   * Sanitize a single component's related array
   */
  private sanitizeRelated(related: string[]): { kept: string[]; missing: string[] } {
    const kept: string[] = [];
    const missing: string[] = [];
    
    for (const id of related) {
      // Check if ID exists in registry
      if (this.validIds.has(id)) {
        kept.push(id);
      }
      // Check if there's an alias mapping
      else if (this.aliasMap.has(id)) {
        const newId = this.aliasMap.get(id)!;
        if (this.validIds.has(newId)) {
          kept.push(newId);
        } else {
          missing.push(id);
        }
      }
      // ID doesn't exist and has no valid alias
      else {
        missing.push(id);
      }
    }
    
    return { kept, missing };
  }

  /**
   * Process a single component file
   */
  private async processFile(filePath: string, options: SanitizeOptions): Promise<SanitizeResult | null> {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      
      // Extract component ID from file
      const idMatch = content.match(/id:\s*['"`]([^'"`]+)['"`]/);
      if (!idMatch) return null;
      
      const componentId = idMatch[1];
      
      // Find ai.related array
      // Look for patterns like: related: [...] or relatedComponents: [...]
      const relatedPattern = /(?:related|relatedComponents):\s*\[([\s\S]*?)\]/;
      const relatedMatch = content.match(relatedPattern);
      
      if (!relatedMatch) {
        // No related field found
        return null;
      }
      
      // Extract the array content
      const arrayContent = relatedMatch[1];
      
      // Extract string IDs from the array
      const idPattern = /['"`]([^'"`]+)['"`]/g;
      const originalIds: string[] = [];
      let match;
      
      while ((match = idPattern.exec(arrayContent)) !== null) {
        originalIds.push(match[1]);
      }
      
      if (originalIds.length === 0) {
        // Empty related array
        return null;
      }
      
      // Sanitize the related IDs
      const { kept, missing } = this.sanitizeRelated(originalIds);
      
      const result: SanitizeResult = {
        component: componentId,
        file: filePath,
        original: originalIds,
        kept,
        missing,
        modified: missing.length > 0
      };
      
      // If write mode and there are changes, update the file
      if (options.write && result.modified) {
        await this.updateFile(filePath, content, originalIds, kept);
      }
      
      return result;
    } catch (error) {
      if (options.verbose) {
        console.error(`${colors.red}Error processing ${filePath}:${colors.reset}`, error);
      }
      return null;
    }
  }

  /**
   * Update file with sanitized related array
   */
  private async updateFile(
    filePath: string,
    content: string,
    originalIds: string[],
    keptIds: string[]
  ): Promise<void> {
    try {
      // Find the related array in the content
      const relatedPattern = /((?:related|relatedComponents):\s*\[)([\s\S]*?)(\])/;
      const match = content.match(relatedPattern);
      
      if (!match) return;
      
      // Format the new array
      const indent = '      '; // Adjust based on your formatting
      const newArrayContent = keptIds.length > 0
        ? `\n${keptIds.map(id => `${indent}'${id}'`).join(',\n')}\n    `
        : '';
      
      // Replace the array content
      const newContent = content.replace(
        relatedPattern,
        `$1${newArrayContent}$3`
      );
      
      // Write the updated content
      fs.writeFileSync(filePath, newContent, 'utf-8');
    } catch (error) {
      console.error(`${colors.red}Error updating ${filePath}:${colors.reset}`, error);
    }
  }

  /**
   * Process all component files
   */
  async processAll(options: SanitizeOptions): Promise<void> {
    console.log(`${colors.cyan}${colors.bold}🔍 Scanning for component files...${colors.reset}\n`);
    
    // Find all component index.ts files
    const patterns = [
      'content/*/index.ts',
      'sections/*/index.ts',
      'forms/*/index.ts',
      'navigation/*/index.ts',
      'interactive/*/index.ts',
      'dashboards/*/index.ts',
      'media/*/index.ts',
      'data/*/index.ts',
      'ui-elements/*/index.ts'
    ];
    
    const files = await glob(patterns, {
      cwd: path.join(process.cwd()),
      absolute: true
    });
    
    console.log(`Found ${colors.yellow}${files.length}${colors.reset} component files\n`);
    
    // Process each file
    for (const file of files) {
      const result = await this.processFile(file, options);
      if (result) {
        this.results.push(result);
      }
    }
    
    // Print results
    this.printResults(options);
  }

  /**
   * Print sanitization results
   */
  private printResults(options: SanitizeOptions): void {
    if (this.results.length === 0) {
      console.log(`${colors.green}✅ No components with related references found${colors.reset}`);
      return;
    }
    
    // Summary statistics
    let totalOriginal = 0;
    let totalKept = 0;
    let totalMissing = 0;
    let modifiedCount = 0;
    
    // Print header
    console.log(`${colors.bold}📊 Related References Sanitization Report${colors.reset}\n`);
    console.log('─'.repeat(80));
    console.log(
      `${colors.bold}Component ID`.padEnd(35) +
      'Original'.padEnd(10) +
      'Kept'.padEnd(10) +
      'Missing'.padEnd(10) +
      `Status${colors.reset}`
    );
    console.log('─'.repeat(80));
    
    // Print each component's results
    for (const result of this.results) {
      totalOriginal += result.original.length;
      totalKept += result.kept.length;
      totalMissing += result.missing.length;
      if (result.modified) modifiedCount++;
      
      const status = result.modified
        ? `${colors.yellow}⚠ Modified${colors.reset}`
        : `${colors.green}✓ Valid${colors.reset}`;
      
      console.log(
        `${result.component}`.padEnd(35) +
        `${result.original.length}`.padEnd(10) +
        `${result.kept.length}`.padEnd(10) +
        `${result.missing.length}`.padEnd(10) +
        status
      );
      
      // Show missing IDs if verbose
      if (options.verbose && result.missing.length > 0) {
        console.log(`  ${colors.red}Missing: ${result.missing.join(', ')}${colors.reset}`);
      }
    }
    
    console.log('─'.repeat(80));
    
    // Print summary
    console.log(`\n${colors.bold}Summary:${colors.reset}`);
    console.log(`  Total components checked: ${colors.cyan}${this.results.length}${colors.reset}`);
    console.log(`  Total references: ${colors.cyan}${totalOriginal}${colors.reset}`);
    console.log(`  Valid references kept: ${colors.green}${totalKept}${colors.reset}`);
    console.log(`  Invalid references removed: ${colors.red}${totalMissing}${colors.reset}`);
    console.log(`  Components modified: ${colors.yellow}${modifiedCount}${colors.reset}`);
    
    if (options.write) {
      console.log(`\n${colors.green}✅ Files have been updated${colors.reset}`);
    } else {
      console.log(`\n${colors.gray}ℹ️  Run with --write to apply changes${colors.reset}`);
    }
    
    // Print missing IDs summary
    if (totalMissing > 0) {
      const allMissing = new Set<string>();
      for (const result of this.results) {
        result.missing.forEach(id => allMissing.add(id));
      }
      
      console.log(`\n${colors.bold}Unique missing IDs (${allMissing.size}):${colors.reset}`);
      allMissing.forEach(id => {
        console.log(`  ${colors.red}• ${id}${colors.reset}`);
      });
    }
  }

  /**
   * Get summary statistics
   */
  getStats() {
    let totalOriginal = 0;
    let totalKept = 0;
    let totalMissing = 0;
    
    for (const result of this.results) {
      totalOriginal += result.original.length;
      totalKept += result.kept.length;
      totalMissing += result.missing.length;
    }
    
    return {
      componentsChecked: this.results.length,
      totalOriginal,
      totalKept,
      totalMissing,
      cleanPercentage: totalOriginal > 0 ? ((totalKept / totalOriginal) * 100).toFixed(1) : '100'
    };
  }
}

// Main execution
async function main() {
  const args = process.argv.slice(2);
  const options: SanitizeOptions = {
    write: args.includes('--write') || args.includes('-w'),
    verbose: args.includes('--verbose') || args.includes('-v')
  };
  
  console.log(`${colors.magenta}${colors.bold}🧹 Related Component Reference Sanitizer${colors.reset}\n`);
  
  if (options.write) {
    console.log(`${colors.yellow}⚠️  WRITE MODE: Files will be modified${colors.reset}\n`);
  } else {
    console.log(`${colors.gray}DRY RUN: No files will be modified${colors.reset}\n`);
  }
  
  const sanitizer = new RelatedSanitizer();
  await sanitizer.processAll(options);
  
  const stats = sanitizer.getStats();
  console.log(`\n${colors.bold}✨ Sanitization complete!${colors.reset}`);
  console.log(`   Registry health: ${colors.green}${stats.cleanPercentage}%${colors.reset}`);
  
  // Exit with error code if there are missing references and not in write mode
  if (stats.totalMissing > 0 && !options.write) {
    process.exit(1);
  }
}

// Run if executed directly
main().catch(error => {
  console.error(`${colors.red}Fatal error:${colors.reset}`, error);
  process.exit(1);
});

export { RelatedSanitizer, SanitizeResult, SanitizeOptions };