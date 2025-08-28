/**
 * Test script for registry validation
 * Tests the requirements: registry.list() > 0 and unique ID count == list length
 */

// Import functions from the registry
import { 
  registry, 
  listComponents, 
  getRegistryStats, 
  validateRegistry,
  searchComponents,
  getComponent,
  getComponentsByCategory
} from './index.js';

console.log('🧪 Testing Nexite UI Registry System\n');

// Test 1: Verify registry.list() > 0
console.log('📋 Test 1: Registry has components');
const componentsList = listComponents();
const hasComponents = componentsList.length > 0;
console.log(`Components count: ${componentsList.length}`);
console.log(`✅ registry.list() > 0: ${hasComponents ? 'PASS' : 'FAIL'}\n`);

// Test 2: Verify unique ID count == list length
console.log('🔢 Test 2: Unique ID validation');
const stats = getRegistryStats();
const uniqueIdCount = stats.uniqueIds;
const totalComponents = stats.totalComponents;
const uniqueIdsMatch = uniqueIdCount === totalComponents;
console.log(`Total components: ${totalComponents}`);
console.log(`Unique IDs: ${uniqueIdCount}`);
console.log(`✅ Unique ID count == list length: ${uniqueIdsMatch ? 'PASS' : 'FAIL'}\n`);

// Test 3: Registry validation
console.log('✅ Test 3: Full registry validation');
const validation = validateRegistry();
console.log(`Registry is valid: ${validation.isValid ? 'PASS' : 'FAIL'}`);
if (!validation.isValid) {
  console.log('Issues found:');
  validation.issues.forEach(issue => console.log(`  - ${issue}`));
}
console.log();

// Test 4: Category distribution
console.log('📊 Test 4: Category distribution');
console.log('Categories:', Object.keys(stats.categories).join(', '));
console.log('Category breakdown:');
Object.entries(stats.categories)
  .sort(([,a], [,b]) => b - a)
  .forEach(([category, count]) => {
    console.log(`  ${category}: ${count} components`);
  });
console.log();

// Test 5: Search functionality
console.log('🔍 Test 5: Search functionality');

// Test basic search
const heroResults = searchComponents('hero', { limit: 3 });
console.log(`Search "hero" found ${heroResults.length} results`);
heroResults.forEach(result => {
  console.log(`  - ${result.component.label} (score: ${result.score})`);
});

// Test intent-based search
const contactResults = searchComponents('contact form', { limit: 2 });
console.log(`Search "contact form" found ${contactResults.length} results`);
contactResults.forEach(result => {
  console.log(`  - ${result.component.label} (score: ${result.score})`);
});
console.log();

// Test 6: Component retrieval
console.log('📦 Test 6: Component retrieval');
const bentoComponent = getComponent('nx-content-bento-grid');
if (bentoComponent) {
  console.log(`✅ Retrieved component: ${bentoComponent.label}`);
  console.log(`   Category: ${bentoComponent.category}`);
  console.log(`   Keywords: ${bentoComponent.ai.keywords.slice(0, 5).join(', ')}...`);
} else {
  console.log('❌ Failed to retrieve bento grid component');
}
console.log();

// Test 7: Category filtering
console.log('🏷️ Test 7: Category filtering');
const sectionComponents = getComponentsByCategory('sections');
console.log(`Section components: ${sectionComponents.length}`);
const formComponents = getComponentsByCategory('forms');
console.log(`Form components: ${formComponents.length}`);
const interactiveComponents = getComponentsByCategory('interactive');
console.log(`Interactive components: ${interactiveComponents.length}`);
console.log();

// Final summary
console.log('📈 Summary');
console.log('=' .repeat(50));
console.log(`Total Components: ${totalComponents}`);
console.log(`Categories: ${stats.categoriesCount}`);
console.log(`Registry Valid: ${validation.isValid ? 'YES' : 'NO'}`);
console.log(`Requirements Met:`);
console.log(`  ✅ registry.list() > 0: ${hasComponents ? 'PASS' : 'FAIL'}`);
console.log(`  ✅ Unique ID validation: ${uniqueIdsMatch ? 'PASS' : 'FAIL'}`);

// Check if all core requirements are met
const allRequirementsMet = hasComponents && uniqueIdsMatch && validation.isValid;
console.log(`\n🎯 All Requirements Met: ${allRequirementsMet ? '✅ YES' : '❌ NO'}`);

if (!allRequirementsMet) {
  process.exit(1);
}