# Nexite UI

Modern, TypeScript-first UI component library with AI-ready metadata and comprehensive search capabilities.

## Features

- **70+ Professional Components** - Production-ready UI components for modern web applications
- **TypeScript First** - Full type safety and IntelliSense support
- **AI-Ready Metadata** - Rich metadata for AI tools and search engines
- **Modular Architecture** - Import only what you need
- **Responsive Design** - Mobile-first approach with adaptive layouts
- **Accessibility** - WCAG AA/AAA compliant components
- **Performance Optimized** - Tree-shaking, lazy loading, and optimized bundles

## Installation

```bash
npm install @nexite/ui
```

## Quick Start

```typescript
import { heroComponent } from '@nexite/ui/sections';
import { blogCardsComponent } from '@nexite/ui/content';
import { newsletterComponent } from '@nexite/ui/forms';

// Use the components in your application
const hero = heroComponent.template(heroComponent.variants.centered);
```

## Component Categories

- **Content** - Blog cards, FAQ, testimonials, carousels
- **Sections** - Hero, features, pricing, team, CTAs
- **Forms** - Contact forms, newsletter signups
- **Navigation** - Headers, footers, mega menus
- **Interactive** - Counters, data tables, marquees
- **Dashboards** - Admin panels, analytics dashboards
- **Media** - Galleries, before/after comparisons
- **Layout** - Grid systems, containers
- **E-commerce** - Product cards, shopping components
- **UI Elements** - Buttons, modals, alerts
- **Data** - Charts, statistics, visualizations

## Development

```bash
# Install dependencies
npm install

# Start development server with watch mode
npm run dev

# Build for production
npm run build

# Run type checking
npm run typecheck

# Lint code
npm run lint

# Validate components
npm run validate
```

## Project Structure

```
nexite_ui/
├── content/          # Content-focused components
├── sections/         # Page sections
├── forms/           # Form components
├── navigation/      # Navigation elements
├── interactive/     # Interactive components
├── dashboards/      # Dashboard templates
├── media/          # Media components
├── layout/         # Layout utilities
├── ecommerce/      # E-commerce components
├── ui-elements/    # Basic UI elements
├── data/           # Data visualization
├── registry/       # Component registry & search
└── utils/          # Helper utilities
```

## Component Structure

Each component follows a standardized structure:

```typescript
interface NexiteComponent<T> {
  id: string;           // Unique identifier
  label: string;        // Human-readable name
  category: string;     // Component category
  icon: string;         // SVG icon
  description: string;  // Brief description
  version: string;      // Component version
  ai: AiMetadata;      // AI-ready metadata
  template: Function;   // Render function
  variants: Object;     // Style variants
  examples: Array;      // Usage examples
}
```

## AI Metadata System

Every component includes comprehensive AI metadata for enhanced discoverability:

```typescript
interface AiMetadata {
  description: string;        // Detailed description
  keywords: string[];        // Search keywords
  useCases: string[];        // Use case scenarios
  styles: string[];          // Style variants
  variants: string[];        // Functional variants
  difficulty: string;        // Implementation difficulty
  performance: string;       // Performance characteristics
  accessibility: string;     // WCAG compliance level
  browserSupport: string;    // Browser compatibility
  related: string[];         // Related components
  intents: string[];         // Natural language intents
  industries: string[];      // Target industries
}
```

## Registry & Search

Use the built-in registry system to search and discover components:

```typescript
import { searchComponents, getComponentsByCategory, searchByIntent } from '@nexite/ui/registry';

// Search by keywords
const results = searchComponents('blog cards');

// Get components by category
const sections = getComponentsByCategory('sections');

// Search by natural language intent
const components = searchByIntent('I need a hero section');
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

- [Documentation](https://nexite.dev/docs)
- [GitHub Issues](https://github.com/bluesonix21/nexite_ui/issues)
- [Discord Community](https://discord.gg/nexite)

## Credits

Built with ❤️ by the Nexite Team

---

**Note:** This is an open-source project. Feel free to use it in your projects, contribute, or fork it to create your own version.