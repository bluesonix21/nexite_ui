#!/usr/bin/env tsx

/**
 * @fileoverview Documentation synchronization script
 * Auto-generates README component list from component registry
 * Ensures single source of truth for documentation
 */

import { buildRegistry, type RegistryReport } from './registry-report.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promises as fs } from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Color-coded console logging
 */
const colors = {
  blue: (text: string) => `\x1b[34m${text}\x1b[0m`,
  green: (text: string) => `\x1b[32m${text}\x1b[0m`,
  yellow: (text: string) => `\x1b[33m${text}\x1b[0m`,
  red: (text: string) => `\x1b[31m${text}\x1b[0m`,
  bold: (text: string) => `\x1b[1m${text}\x1b[0m`,
  dim: (text: string) => `\x1b[2m${text}\x1b[0m`
};

/**
 * Generate component list section for README
 */
function generateComponentListMarkdown(report: RegistryReport): string {
  let markdown = `## Component Library (${report.totalComponents})\n\n`;
  markdown += `*Last updated: ${new Date(report.lastUpdated).toLocaleDateString()}*\n\n`;

  // Summary stats
  const activeCategories = Object.entries(report.categories)
    .filter(([_, stats]) => stats.count > 0)
    .length;

  markdown += `### 📊 Overview\n\n`;
  markdown += `- **Total Components**: ${report.totalComponents}\n`;
  markdown += `- **Active Categories**: ${activeCategories}\n`;
  markdown += `- **Most Popular**: ${getMostPopularCategory(report)}\n\n`;

  // Category breakdown
  markdown += `### 📂 By Category\n\n`;

  for (const [categoryName, stats] of Object.entries(report.categories)) {
    if (stats.count === 0) continue;

    const categoryTitle = categoryName.charAt(0).toUpperCase() + categoryName.slice(1).replace('-', ' ');
    markdown += `#### ${categoryTitle} (${stats.count})\n\n`;

    // Group by difficulty
    const byDifficulty = stats.components.reduce((acc, comp) => {
      const difficulty = comp.difficulty || 'unspecified';
      if (!acc[difficulty]) acc[difficulty] = [];
      acc[difficulty].push(comp);
      return acc;
    }, {} as Record<string, typeof stats.components>);

    for (const [difficulty, components] of Object.entries(byDifficulty)) {
      if (difficulty !== 'unspecified') {
        markdown += `**${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}:**\n`;
      }

      for (const component of components) {
        const badge = component.version ? ` ![v${component.version}](https://img.shields.io/badge/v${component.version}-blue)` : '';
        markdown += `- **${component.label}**${badge} - ${component.description || 'No description'}\n`;
        
        if (component.keywords && component.keywords.length > 0) {
          const keywordTags = component.keywords
            .slice(0, 5) // Limit to first 5 keywords
            .map(k => `\`${k}\``)
            .join(' ');
          markdown += `  ${keywordTags}\n`;
        }
      }
      markdown += '\n';
    }
  }

  // Quick reference table
  markdown += `### 🚀 Quick Reference\n\n`;
  markdown += `| Component | Category | Difficulty | Keywords |\n`;
  markdown += `|-----------|----------|------------|----------|\n`;

  for (const component of report.allComponents.slice(0, 20)) { // Limit to first 20
    const keywords = component.keywords?.slice(0, 3).join(', ') || '';
    const difficulty = component.difficulty || '-';
    markdown += `| ${component.label} | ${component.category} | ${difficulty} | ${keywords} |\n`;
  }

  if (report.allComponents.length > 20) {
    markdown += `\n*...and ${report.allComponents.length - 20} more components*\n`;
  }

  markdown += '\n';

  // Usage examples
  markdown += `### 💡 Usage Examples\n\n`;
  markdown += `\`\`\`typescript\n`;
  markdown += `// Import specific category\n`;
  markdown += `import { heroComponent } from '@nexite/ui/sections';\n\n`;
  markdown += `// Import specific component\n`;
  markdown += `import { HeroProps } from '@nexite/ui/sections/hero';\n\n`;
  markdown += `// Use component\n`;
  markdown += `const heroHtml = heroComponent.template({\n`;
  markdown += `  title: "Welcome to our platform",\n`;
  markdown += `  subtitle: "Build amazing experiences"\n`;
  markdown += `});\n`;
  markdown += `\`\`\`\n\n`;

  return markdown;
}

/**
 * Find the category with the most components
 */
function getMostPopularCategory(report: RegistryReport): string {
  let maxCount = 0;
  let popularCategory = 'none';

  for (const [categoryName, stats] of Object.entries(report.categories)) {
    if (stats.count > maxCount) {
      maxCount = stats.count;
      popularCategory = categoryName;
    }
  }

  return `${popularCategory} (${maxCount} components)`;
}

/**
 * Update README file with auto-generated content
 */
async function updateReadme(report: RegistryReport): Promise<void> {
  const rootDir = path.resolve(__dirname, '..');
  const readmePath = path.join(rootDir, 'README.md');

  console.log(colors.blue('📝 Updating README.md...'));

  try {
    // Check if README exists
    let existingContent = '';
    try {
      existingContent = await fs.readFile(readmePath, 'utf8');
    } catch (error) {
      console.log(colors.yellow('   Creating new README.md...'));
    }

    // Generate new component list section
    const newComponentSection = generateComponentListMarkdown(report);

    // Define markers for auto-generated content
    const startMarker = '<!-- AUTO-GENERATED: COMPONENT LIST START -->';
    const endMarker = '<!-- AUTO-GENERATED: COMPONENT LIST END -->';

    let updatedContent: string;

    if (existingContent.includes(startMarker) && existingContent.includes(endMarker)) {
      // Replace existing auto-generated section
      const beforeSection = existingContent.substring(0, existingContent.indexOf(startMarker));
      const afterSection = existingContent.substring(existingContent.indexOf(endMarker) + endMarker.length);
      
      updatedContent = beforeSection + 
        startMarker + '\n\n' + 
        newComponentSection + '\n' + 
        endMarker + 
        afterSection;

      console.log(colors.green('   ✅ Replaced existing component section'));
    } else {
      // Create new README with template
      const template = createReadmeTemplate(newComponentSection);
      updatedContent = template;
      console.log(colors.green('   ✅ Created new README with component list'));
    }

    await fs.writeFile(readmePath, updatedContent, 'utf8');
    console.log(colors.green(`   📄 README updated: ${path.relative(process.cwd(), readmePath)}`));

  } catch (error) {
    console.error(colors.red('   ❌ Failed to update README:'), error);
    throw error;
  }
}

/**
 * Create a new README template
 */
function createReadmeTemplate(componentSection: string): string {
  return `# Nexite UI

Modern UI components library with TypeScript support.

## Features

- 🎨 **Modern Design**: Clean, professional components
- 🔧 **TypeScript**: Full type safety and IntelliSense
- 📱 **Responsive**: Mobile-first responsive design
- ♿ **Accessible**: WCAG compliant components
- 🎯 **Customizable**: Extensive customization options
- 🚀 **Performance**: Optimized for speed and SEO

## Installation

\`\`\`bash
npm install @nexite/ui
\`\`\`

<!-- AUTO-GENERATED: COMPONENT LIST START -->

${componentSection}

<!-- AUTO-GENERATED: COMPONENT LIST END -->

## Development

\`\`\`bash
# Install dependencies
npm install

# Run type checking
npm run typecheck

# Lint code
npm run lint

# Validate components
npm run validate:components

# Build library
npm run build
\`\`\`

## Quality Assurance

This library uses automated quality gates to ensure component consistency:

- ✅ **Schema Validation**: All components follow strict TypeScript interfaces
- ✅ **ID Uniqueness**: Prevents duplicate component identifiers
- ✅ **Required Fields**: Enforces presence of essential component metadata
- ✅ **AI Metadata**: Ensures components have proper keywords and descriptions
- ✅ **Category Validation**: Components must belong to valid categories

Run \`npm run ci\` to execute all quality checks.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run quality checks: \`npm run ci\`
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
`;
}

/**
 * Main documentation sync function
 */
async function main(): Promise<void> {
  console.log(colors.bold('📚 Nexite UI Documentation Sync\n'));

  try {
    console.log(colors.blue('🔄 Building registry...'));
    const report = await buildRegistry();

    console.log(colors.blue('📝 Syncing documentation...'));
    await updateReadme(report);

    console.log(colors.green('\n✅ Documentation sync completed successfully!'));
    console.log(colors.dim(`   Components: ${report.totalComponents}`));
    console.log(colors.dim(`   Categories: ${Object.values(report.categories).filter(s => s.count > 0).length}`));

  } catch (error) {
    console.error(colors.red('💥 Error syncing documentation:'), error);
    process.exit(1);
  }
}

// Run documentation sync if this script is executed directly
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}

export { updateReadme, generateComponentListMarkdown };