#!/usr/bin/env tsx

/**
 * @fileoverview Component registry reporting system
 * Discovers all components and generates comprehensive reports for documentation
 */

import fg from 'fast-glob';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VALID_CATEGORIES = [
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
] as const;

type ValidCategory = typeof VALID_CATEGORIES[number];

interface ComponentInfo {
  id: string;
  label: string;
  category: ValidCategory;
  description?: string;
  version?: string;
  file: string;
  keywords?: string[];
  difficulty?: string;
  useCases?: string[];
}

interface CategoryStats {
  count: number;
  components: ComponentInfo[];
}

interface RegistryReport {
  totalComponents: number;
  categories: Record<ValidCategory, CategoryStats>;
  allComponents: ComponentInfo[];
  lastUpdated: string;
}

/**
 * Color-coded console logging
 */
const colors = {
  blue: (text: string) => `\x1b[34m${text}\x1b[0m`,
  green: (text: string) => `\x1b[32m${text}\x1b[0m`,
  yellow: (text: string) => `\x1b[33m${text}\x1b[0m`,
  bold: (text: string) => `\x1b[1m${text}\x1b[0m`,
  dim: (text: string) => `\x1b[2m${text}\x1b[0m`
};

/**
 * Extract component information from module export
 */
function extractComponentInfo(component: any, filePath: string): ComponentInfo | null {
  if (!component || typeof component !== 'object') return null;
  if (!('id' in component) || !component.id) return null;

  return {
    id: component.id,
    label: component.label || component.id,
    category: component.category,
    description: component.description,
    version: component.version,
    file: filePath,
    keywords: component.ai?.keywords || [],
    difficulty: component.ai?.difficulty,
    useCases: component.ai?.useCases || []
  };
}

/**
 * Discover all components and build registry
 */
async function buildRegistry(): Promise<RegistryReport> {
  console.log(colors.blue('🔍 Building component registry...'));

  const rootDir = path.resolve(__dirname, '..');
  const pattern = '{content,sections,forms,navigation,interactive,media,dashboards,data,ui-elements,layout,ecommerce}/**/index.ts';
  
  const files = await fg([pattern], { 
    cwd: rootDir,
    ignore: ['**/node_modules/**', 'dist/**', 'scripts/**'],
    absolute: true
  });

  console.log(colors.dim(`   Found ${files.length} component files`));

  const report: RegistryReport = {
    totalComponents: 0,
    categories: {} as Record<ValidCategory, CategoryStats>,
    allComponents: [],
    lastUpdated: new Date().toISOString()
  };

  // Initialize categories
  for (const category of VALID_CATEGORIES) {
    report.categories[category] = {
      count: 0,
      components: []
    };
  }

  for (const file of files) {
    try {
      const relativePath = path.relative(rootDir, file);
      console.log(colors.dim(`   Processing: ${relativePath}`));
      
      const fileUrl = pathToFileURL(file).href;
      const module = await import(fileUrl);

      // Find all component exports
      for (const [exportName, exportValue] of Object.entries(module)) {
        const componentInfo = extractComponentInfo(exportValue, relativePath);
        
        if (componentInfo) {
          report.totalComponents++;
          report.allComponents.push(componentInfo);

          // Add to category
          if (componentInfo.category && VALID_CATEGORIES.includes(componentInfo.category)) {
            report.categories[componentInfo.category].count++;
            report.categories[componentInfo.category].components.push(componentInfo);
          }

          console.log(colors.green(`   ✅ ${componentInfo.id}`));
        }
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.log(colors.yellow(`   ⚠️  Failed to load ${path.relative(rootDir, file)}: ${errorMessage}`));
    }
  }

  // Sort components within each category
  for (const category of VALID_CATEGORIES) {
    report.categories[category].components.sort((a, b) => a.label.localeCompare(b.label));
  }

  report.allComponents.sort((a, b) => a.label.localeCompare(b.label));

  return report;
}

/**
 * Print registry report to console
 */
function printReport(report: RegistryReport): void {
  console.log('\n' + '='.repeat(80));
  console.log(colors.bold('📋 COMPONENT REGISTRY REPORT'));
  console.log('='.repeat(80));

  console.log(colors.blue(`📦 Total Components: ${report.totalComponents}`));
  console.log(colors.dim(`📅 Last Updated: ${new Date(report.lastUpdated).toLocaleString()}`));

  console.log(colors.bold('\n📂 Components by Category:'));

  for (const category of VALID_CATEGORIES) {
    const stats = report.categories[category];
    if (stats.count > 0) {
      console.log(colors.green(`\n  ${category.toUpperCase()} (${stats.count})`));
      for (const component of stats.components) {
        const difficultyBadge = component.difficulty ? ` [${component.difficulty}]` : '';
        const versionBadge = component.version ? ` v${component.version}` : '';
        console.log(colors.dim(`    • ${component.label}${versionBadge}${difficultyBadge}`));
        if (component.description) {
          console.log(colors.dim(`      ${component.description}`));
        }
      }
    } else {
      console.log(colors.dim(`\n  ${category.toUpperCase()} (0) - No components`));
    }
  }

  console.log('\n' + '='.repeat(80));
}

/**
 * Generate markdown documentation
 */
function generateMarkdown(report: RegistryReport): string {
  let markdown = `# Component Registry\n\n`;
  markdown += `**Total Components:** ${report.totalComponents}\n`;
  markdown += `**Last Updated:** ${new Date(report.lastUpdated).toLocaleString()}\n\n`;

  for (const category of VALID_CATEGORIES) {
    const stats = report.categories[category];
    const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ');
    
    markdown += `## ${categoryTitle} (${stats.count})\n\n`;

    if (stats.count === 0) {
      markdown += `*No components available in this category.*\n\n`;
      continue;
    }

    for (const component of stats.components) {
      markdown += `### ${component.label}\n\n`;
      markdown += `- **ID:** \`${component.id}\`\n`;
      
      if (component.version) {
        markdown += `- **Version:** ${component.version}\n`;
      }
      
      if (component.description) {
        markdown += `- **Description:** ${component.description}\n`;
      }
      
      if (component.difficulty) {
        markdown += `- **Difficulty:** ${component.difficulty}\n`;
      }
      
      if (component.keywords && component.keywords.length > 0) {
        markdown += `- **Keywords:** ${component.keywords.join(', ')}\n`;
      }
      
      if (component.useCases && component.useCases.length > 0) {
        markdown += `- **Use Cases:** ${component.useCases.join(', ')}\n`;
      }
      
      markdown += `- **File:** \`${component.file}\`\n\n`;
    }
  }

  return markdown;
}

/**
 * Export registry data as JSON
 */
function exportAsJson(report: RegistryReport): string {
  return JSON.stringify(report, null, 2);
}

/**
 * Main registry report function
 */
async function main(): Promise<void> {
  console.log(colors.bold('📋 Nexite UI Component Registry Report\n'));

  try {
    const report = await buildRegistry();
    
    printReport(report);
    
    // Export formats
    const outputDir = path.resolve(__dirname, '..', 'docs');
    
    // Ensure docs directory exists
    await import('fs').then(fs => fs.promises.mkdir(outputDir, { recursive: true }));
    
    // Write JSON report
    const jsonPath = path.join(outputDir, 'registry.json');
    const jsonContent = exportAsJson(report);
    await import('fs').then(fs => fs.promises.writeFile(jsonPath, jsonContent, 'utf8'));
    console.log(colors.green(`📄 JSON report written to: ${path.relative(process.cwd(), jsonPath)}`));
    
    // Write Markdown report
    const markdownPath = path.join(outputDir, 'registry.md');
    const markdownContent = generateMarkdown(report);
    await import('fs').then(fs => fs.promises.writeFile(markdownPath, markdownContent, 'utf8'));
    console.log(colors.green(`📝 Markdown report written to: ${path.relative(process.cwd(), markdownPath)}`));

  } catch (error) {
    console.error(colors.blue('💥 Error generating registry report:'), error);
    process.exit(1);
  }
}

// Run registry report if this script is executed directly
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}

export { buildRegistry, generateMarkdown, exportAsJson, type RegistryReport, type ComponentInfo };