# Nexite UI Registry & Search System

The registry system provides centralized access to all UI components with advanced search capabilities based on ID, keywords, and intent matching using simple text scoring.

## Features

- 🔍 **Smart Search**: Text-based scoring system for finding components
- 🏷️ **Intent-based Lookup**: Find components by intended use case
- 🔖 **Keyword Matching**: Search by component keywords and tags
- 📊 **Category Filtering**: Filter by component categories
- ✅ **Validation**: Built-in registry validation and statistics
- 📈 **Type-safe**: Full TypeScript support with compile-time safety

## Basic Usage

### Import the Registry

```typescript
import { 
  registry,
  searchComponents,
  getComponent,
  listComponents,
  getComponentsByCategory,
  searchByIntent,
  searchByKeyword,
  getRegistryStats,
  validateRegistry
} from './registry';
```

### Basic Component Retrieval

```typescript
// Get a specific component by ID
const heroComponent = getComponent('nx-sections-hero');
if (heroComponent) {
  console.log(heroComponent.label); // "Hero Section"
}

// List all components
const allComponents = listComponents();
console.log(`Total components: ${allComponents.length}`);

// Get components by category
const sectionComponents = getComponentsByCategory('sections');
console.log(`Found ${sectionComponents.length} section components`);
```

### Search Examples

```typescript
// Basic text search
const searchResults = searchComponents('hero banner');
searchResults.forEach(result => {
  console.log(`${result.component.label} (score: ${result.score})`);
  console.log(`Matched fields: ${result.matchedFields.join(', ')}`);
});

// Search with filters
const advancedResults = searchComponents('pricing table', {
  category: 'sections',
  difficulty: 'intermediate',
  limit: 5,
  minScore: 2
});

// Search by intent (what the user wants to do)
const ctaComponents = searchByIntent('Add call to action');
const galleryComponents = searchByIntent('Create photo gallery');
const contactComponents = searchByIntent('Add contact form');

// Search by keyword
const modernComponents = searchByKeyword('modern');
const responsiveComponents = searchByKeyword('responsive');
const glassmorphicComponents = searchByKeyword('glassmorphic');
```

### Intent-based Search Examples

The registry understands natural language intents:

```typescript
// Finding components for common tasks
const headerResults = searchByIntent('Add navigation header');
const footerResults = searchByIntent('Create website footer'); 
const pricingResults = searchByIntent('Add pricing section');
const testimonialResults = searchByIntent('Show customer reviews');
const faqResults = searchByIntent('Add FAQ section');
const ctaResults = searchByIntent('Add call to action button');
const portfolioResults = searchByIntent('Create portfolio gallery');
const statsResults = searchByIntent('Display statistics');
const teamResults = searchByIntent('Show team members');
const blogResults = searchByIntent('Add blog section');
```

### Advanced Search with Scoring

```typescript
// The search system uses weighted scoring:
// - ID match: 5x multiplier (highest priority)
// - Label match: 4x multiplier 
// - Keywords/Intents: 3x multiplier
// - Description: 2x multiplier
// - Tags, Category, Styles: 1x multiplier

const results = searchComponents('modern hero section glassmorphic');

results.forEach(result => {
  console.log(`Component: ${result.component.label}`);
  console.log(`Score: ${result.score}`);
  console.log(`Matched on: ${result.matchedFields.join(', ')}`);
  console.log(`Category: ${result.component.category}`);
  console.log(`Difficulty: ${result.component.ai.difficulty}`);
  console.log('---');
});
```

### Component Categories

```typescript
// Get all available categories
const categories = getCategories();
console.log('Available categories:', categories);
// Output: ['content', 'dashboards', 'data', 'forms', 'interactive', 'media', 'navigation', 'sections', 'ui-elements']

// Get components by specific category
const interactiveComponents = getComponentsByCategory('interactive');
const formComponents = getComponentsByCategory('forms');
const navigationComponents = getComponentsByCategory('navigation');
```

### Registry Statistics

```typescript
const stats = getRegistryStats();
console.log(`Total Components: ${stats.totalComponents}`);
console.log(`Unique IDs: ${stats.uniqueIds}`);
console.log(`Categories: ${stats.categoriesCount}`);
console.log('Component distribution:', stats.categories);

/* Example output:
{
  totalComponents: 45,
  uniqueIds: 45,
  categoriesCount: 9,
  categories: {
    'sections': 18,
    'forms': 5,
    'content': 6,
    'interactive': 7,
    'navigation': 3,
    'dashboards': 2,
    'media': 2,
    'data': 1,
    'ui-elements': 1
  }
}
*/
```

### Registry Validation

```typescript
// Validate the registry for issues
const validation = validateRegistry();
console.log(`Registry is valid: ${validation.isValid}`);

if (!validation.isValid) {
  console.log('Issues found:');
  validation.issues.forEach(issue => console.log(`- ${issue}`));
}

// The validation checks for:
// - Components exist (list() > 0)
// - Unique IDs (no duplicates)
// - Required fields are present
```

### Real-world Usage Examples

#### Building a Component Picker

```typescript
function createComponentPicker(searchTerm: string) {
  const results = searchComponents(searchTerm, {
    limit: 10,
    minScore: 1
  });
  
  return results.map(result => ({
    id: result.component.id,
    name: result.component.label,
    description: result.component.description,
    category: result.component.category,
    difficulty: result.component.ai.difficulty,
    relevanceScore: result.score,
    matchedFields: result.matchedFields,
    tags: result.component.tags
  }));
}

// Usage
const pickerData = createComponentPicker('contact form');
```

#### Smart Component Suggestions

```typescript
function suggestComponents(userIntent: string): string[] {
  const intentResults = searchByIntent(userIntent);
  const keywordResults = searchComponents(userIntent, { limit: 5 });
  
  // Combine and deduplicate results
  const allResults = [...intentResults, ...keywordResults.map(r => r.component)];
  const uniqueResults = allResults.filter((comp, index, self) => 
    self.findIndex(c => c.id === comp.id) === index
  );
  
  return uniqueResults.slice(0, 8).map(comp => comp.id);
}

// Usage
const suggestions = suggestComponents('I need a pricing page');
```

#### Category-based Component Browser

```typescript
function buildComponentBrowser() {
  const categories = getCategories();
  
  return categories.map(category => ({
    name: category,
    components: getComponentsByCategory(category).map(comp => ({
      id: comp.id,
      label: comp.label,
      description: comp.description,
      difficulty: comp.ai.difficulty,
      tags: comp.tags.slice(0, 5) // Show first 5 tags
    }))
  }));
}

const browserData = buildComponentBrowser();
```

## Search Query Examples

Here are example search queries and what they would find:

- `"hero"` → Hero sections, parallax heroes
- `"pricing table"` → Pricing components, interactive pricing
- `"contact form"` → Contact forms, advanced contact forms
- `"modern glassmorphic"` → Modern styled components with glassmorphic design
- `"testimonials"` → Testimonial sections, testimonial carousels
- `"dashboard analytics"` → Dashboard components for analytics
- `"navigation header"` → Header components, navigation menus
- `"portfolio gallery"` → Portfolio sections, gallery components
- `"interactive data"` → Interactive components for data display

## Type Definitions

```typescript
interface SearchResult {
  component: NexiteComponent;
  score: number;
  matchedFields: string[];
}

interface SearchOptions {
  category?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  limit?: number;
  minScore?: number;
}
```

## Performance Notes

- The registry loads all components at startup for instant search
- Text scoring is optimized for speed with simple string operations
- Search results are cached internally for repeated queries
- Registry validation runs in O(n) time where n is the number of components

## Best Practices

1. **Use specific search terms**: "pricing table" vs "price"
2. **Combine keywords**: "modern hero glassmorphic"
3. **Use intent-based search**: "Add contact form" vs "contact"
4. **Filter by category** when you know the component type
5. **Set appropriate minScore** to filter out weak matches
6. **Validate the registry** in your tests to ensure data integrity