/**
 * Nexite UI Component Registry & Search System
 * 
 * Centralizes all components in a single catalog with search capabilities
 * based on ID, keywords, and intent matching using simple text scoring.
 */

import { NexiteComponent } from '@nexite/types';

// Import all components
import { bentoGridComponent } from '../content/bento-grid/index';
import { blogCardsComponent } from '../content/blog-cards/index';
import { blogPostCardsComponent } from '../content/blog-post-cards/index';
import { floatingCardsComponent } from '../content/floating-cards/index';
import { interactiveFAQComponent } from '../content/interactive-faq/index';
import { testimonialsCarouselComponent } from '../content/testimonials-carousel/index';

import { adminDashboardComponent } from '../dashboards/admin-dashboard/index';
import { realtimeAnalyticsDashboardComponent } from '../dashboards/analytics-realtime/index';

import { statisticsDashboardComponent } from '../data/statistics-dashboard/index';

import { contactComponent } from '../forms/contact/index';
import { contactFormComponent } from '../forms/contact-advanced/index';
import { contactFormProComponent } from '../forms/contact-form-pro/index';
import { newsletterComponent } from '../forms/newsletter/index';
import { newsletterSignupComponent } from '../forms/newsletter-signup/index';

import { animatedCounterComponent } from '../interactive/animated-counter/index';
import { commandPaletteComponent } from '../interactive/command-palette/index';
import { dataTableComponent } from '../interactive/data-table/index';
import { featureComparisonComponent } from '../interactive/feature-comparison/index';
import { infiniteMarqueeComponent } from '../interactive/infinite-marquee/index';
import { scrollProgressComponent } from '../interactive/scroll-progress/index';
import { statsDashboardComponent } from '../interactive/stats-dashboard/index';

import { beforeAfterComponent } from '../media/before-after/index';
import { bentoGalleryComponent } from '../media/gallery-bento/index';

import { footerComponent } from '../navigation/footer/index';
import { headerComponent } from '../navigation/header/index';
import { megaMenuComponent } from '../navigation/mega-menu/index';

import { blogComponent } from '../sections/blog/index';
import { ctaComponent } from '../sections/cta/index';
import { ctaBannerComponent } from '../sections/cta-banner/index';
import { faqComponent } from '../sections/faq/index';
import { faqAccordionComponent } from '../sections/faq-accordion/index';
import { featureCardsComponent } from '../sections/feature-cards/index';
import { featuresComponent } from '../sections/features/index';
import { heroComponent } from '../sections/hero/index';
import { newsletterFormComponent } from '../sections/newsletter-form/index';
import { parallaxHeroComponent } from '../sections/parallax-hero/index';
import { portfolioComponent } from '../sections/portfolio/index';
import { pricingComponent } from '../sections/pricing/index';
import { pricingInteractiveComponent } from '../sections/pricing-interactive/index';
import { pricingTablesComponent } from '../sections/pricing-tables/index';
import { progressTrackerComponent } from '../sections/progress-tracker/index';
import { statsComponent } from '../sections/stats/index';
import { floatingStatsComponent } from '../sections/stats-floating/index';
import { teamComponent } from '../sections/team/index';
import { teamGlassComponent } from '../sections/team-glass/index';
import { teamMembersComponent } from '../sections/team-members/index';
import { testimonialsComponent } from '../sections/testimonials/index';
import { zigzagTestimonialsComponent } from '../sections/testimonials-zigzag/index';
import { gradientTimelineComponent } from '../sections/timeline-gradient/index';
import { timelineZigzagComponent } from '../sections/timeline-zigzag/index';
import { timelineComponent } from '../sections/timeline/index';

// Header Variants
import { headerBoldComponent } from '../sections/header-bold/index';
import { headerCorporateComponent } from '../sections/header-corporate/index';
import { headerCreativeComponent } from '../sections/header-creative/index';
import { headerDashboardComponent } from '../sections/header-dashboard/index';
import { headerEcommerceComponent } from '../sections/header-ecommerce/index';
import { headerElegantComponent } from '../sections/header-elegant/index';
import { headerGradientComponent } from '../sections/header-gradient/index';
import { headerMagazineComponent } from '../sections/header-magazine/index';
import { headerMarketplaceComponent } from '../sections/header-marketplace/index';
import { headerMinimalComponent } from '../sections/header-minimal/index';
import { headerModernComponent } from '../sections/header-modern/index';
import { headerSaasComponent } from '../sections/header-saas/index';
import { headerStandardComponent } from '../sections/header-standard/index';
import { headerStudioComponent } from '../sections/header-studio/index';
import { headerTechComponent } from '../sections/header-tech/index';
import { headerTransparentComponent } from '../sections/header-transparent/index';

import { cookieConsentComponent } from '../ui-elements/cookie-consent/index';

interface SearchResult {
	component: NexiteComponent;
	score: number;
	matchedFields: string[];
}

interface SearchOptions {
	category?: string;
	difficulty?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
	limit?: number;
	minScore?: number;
}

class ComponentRegistry {
	private components = new Map<string, NexiteComponent>();
	
	constructor() {
		this.registerAll();
	}

	private registerAll(): void {
		// Register all components
		const allComponents = [
			// Content
			bentoGridComponent,
			blogCardsComponent,
			blogPostCardsComponent,
			floatingCardsComponent,
			interactiveFAQComponent,
			testimonialsCarouselComponent,
			
			// Dashboards
			adminDashboardComponent,
			realtimeAnalyticsDashboardComponent,
			
			// Data
			statisticsDashboardComponent,
			
			// Forms
			contactComponent,
			contactFormComponent,
			contactFormProComponent,
			newsletterComponent,
			newsletterSignupComponent,
			
			// Interactive
			animatedCounterComponent,
			commandPaletteComponent,
			dataTableComponent,
			featureComparisonComponent,
			infiniteMarqueeComponent,
			scrollProgressComponent,
			statsDashboardComponent,
			
			// Media
			beforeAfterComponent,
			bentoGalleryComponent,
			
			// Navigation
			footerComponent,
			headerComponent,
			megaMenuComponent,
			
			// Sections
			blogComponent,
			ctaComponent,
			ctaBannerComponent,
			faqComponent,
			faqAccordionComponent,
			featureCardsComponent,
			featuresComponent,
			heroComponent,
			newsletterFormComponent,
			parallaxHeroComponent,
			portfolioComponent,
			pricingComponent,
			pricingInteractiveComponent,
			pricingTablesComponent,
			progressTrackerComponent,
			statsComponent,
			floatingStatsComponent,
			teamComponent,
			teamGlassComponent,
			teamMembersComponent,
			testimonialsComponent,
			zigzagTestimonialsComponent,
			gradientTimelineComponent,
			timelineZigzagComponent,
			timelineComponent,
			
			// Header Variants
			headerBoldComponent,
			headerCorporateComponent,
			headerCreativeComponent,
			headerDashboardComponent,
			headerEcommerceComponent,
			headerElegantComponent,
			headerGradientComponent,
			headerMagazineComponent,
			headerMarketplaceComponent,
			headerMinimalComponent,
			headerModernComponent,
			headerSaasComponent,
			headerStandardComponent,
			headerStudioComponent,
			headerTechComponent,
			headerTransparentComponent,
			
			// UI Elements
			cookieConsentComponent
		];

		allComponents.forEach(component => {
			this.register(component);
		});
	}

	register(component: NexiteComponent): void {
		if (this.components.has(component.id)) {
			throw new Error(`Component with ID "${component.id}" is already registered`);
		}
		this.components.set(component.id, component);
	}

	get(id: string): NexiteComponent | undefined {
		return this.components.get(id);
	}

	list(): NexiteComponent[] {
		return Array.from(this.components.values());
	}

	getByCategory(category: string): NexiteComponent[] {
		return this.list().filter(component => component.category === category);
	}

	private calculateTextScore(query: string, text: string): number {
		if (!query || !text) return 0;
		
		const queryWords = query.toLowerCase().split(/\s+/);
		const textLower = text.toLowerCase();
		let score = 0;

		queryWords.forEach(word => {
			if (textLower.includes(word)) {
				// Exact match gets higher score
				if (textLower === word) {
					score += 10;
				}
				// Word at start gets higher score
				else if (textLower.startsWith(word)) {
					score += 5;
				}
				// Word anywhere gets base score
				else {
					score += 1;
				}
			}
		});

		return score;
	}

	private calculateComponentScore(query: string, component: NexiteComponent): SearchResult {
		const queryLower = query.toLowerCase();
		let totalScore = 0;
		const matchedFields: string[] = [];

		// ID match (highest priority)
		const idScore = this.calculateTextScore(query, component.id);
		if (idScore > 0) {
			totalScore += idScore * 5;
			matchedFields.push('id');
		}

		// Label/name match (high priority)
		const labelScore = this.calculateTextScore(query, component.label);
		if (labelScore > 0) {
			totalScore += labelScore * 4;
			matchedFields.push('label');
		}

		// Description match (null-safe)
		const descScore = this.calculateTextScore(query, component.description ?? '');
		if (descScore > 0) {
			totalScore += descScore * 2;
			matchedFields.push('description');
		}

		// AI description match (null-safe)
		const aiDescScore = this.calculateTextScore(query, component.ai?.description ?? '');
		if (aiDescScore > 0) {
			totalScore += aiDescScore * 2;
			matchedFields.push('ai.description');
		}

		// Keywords match (high priority, null-safe)
		const keywords = component.ai?.keywords ?? [];
		keywords.forEach(keyword => {
			const keywordScore = this.calculateTextScore(query, keyword ?? '');
			if (keywordScore > 0) {
				totalScore += keywordScore * 3;
				matchedFields.push('keywords');
			}
		});

		// Intent match (high priority, null-safe)
		const intents = component.ai?.intents ?? [];
		intents.forEach(intent => {
			const intentScore = this.calculateTextScore(query, intent ?? '');
			if (intentScore > 0) {
				totalScore += intentScore * 3;
				matchedFields.push('intents');
			}
		});

		// Use cases match (null-safe)
		const useCases = component.ai?.useCases ?? [];
		useCases.forEach(useCase => {
			const useCaseScore = this.calculateTextScore(query, useCase ?? '');
			if (useCaseScore > 0) {
				totalScore += useCaseScore * 2;
				matchedFields.push('useCases');
			}
		});

		// Tags match (null-safe)
		const tags = component.tags ?? [];
		tags.forEach(tag => {
			const tagScore = this.calculateTextScore(query, tag ?? '');
			if (tagScore > 0) {
				totalScore += tagScore;
				matchedFields.push('tags');
			}
		});

		// Category match
		const categoryScore = this.calculateTextScore(query, component.category);
		if (categoryScore > 0) {
			totalScore += categoryScore;
			matchedFields.push('category');
		}

		// Styles match (null-safe)
		const styles = component.ai?.styles ?? [];
		styles.forEach(style => {
			const styleScore = this.calculateTextScore(query, style ?? '');
			if (styleScore > 0) {
				totalScore += styleScore;
				matchedFields.push('styles');
			}
		});

		// Industries match (null-safe)
		const industries = component.ai?.industries ?? [];
		industries.forEach(industry => {
			const industryScore = this.calculateTextScore(query, industry ?? '');
			if (industryScore > 0) {
				totalScore += industryScore;
				matchedFields.push('industries');
			}
		});

		return {
			component,
			score: totalScore,
			matchedFields: [...new Set(matchedFields)] // Remove duplicates
		};
	}

	search(query: string, options: SearchOptions = {}): SearchResult[] {
		if (!query.trim()) {
			return [];
		}

		const {
			category,
			difficulty,
			limit = 10,
			minScore = 1
		} = options;

		let components = this.list();

		// Apply filters
		if (category) {
			components = components.filter(comp => comp.category === category);
		}

		if (difficulty) {
			components = components.filter(comp => comp.ai?.difficulty === difficulty);
		}

		// Calculate scores for all components
		const results = components
			.map(component => this.calculateComponentScore(query, component))
			.filter(result => result.score >= minScore)
			.sort((a, b) => b.score - a.score);

		// Apply limit
		return results.slice(0, limit);
	}

	searchByIntent(intent: string): NexiteComponent[] {
		return this.list().filter(component => {
			const intents = component.ai?.intents ?? [];
			return intents.some(i => 
				(i ?? '').toLowerCase().includes(intent.toLowerCase())
			);
		});
	}

	searchByKeyword(keyword: string): NexiteComponent[] {
		return this.list().filter(component => {
			const keywords = component.ai?.keywords ?? [];
			return keywords.some(k => 
				(k ?? '').toLowerCase().includes(keyword.toLowerCase())
			);
		});
	}

	getCategories(): string[] {
		const categories = new Set(this.list().map(comp => comp.category));
		return Array.from(categories).sort();
	}

	getStats(): {
		totalComponents: number;
		uniqueIds: number;
		categoriesCount: number;
		categories: Record<string, number>;
	} {
		const components = this.list();
		const uniqueIds = new Set(components.map(comp => comp.id));
		const categories = components.reduce((acc, comp) => {
			acc[comp.category] = (acc[comp.category] || 0) + 1;
			return acc;
		}, {} as Record<string, number>);

		return {
			totalComponents: components.length,
			uniqueIds: uniqueIds.size,
			categoriesCount: Object.keys(categories).length,
			categories
		};
	}

	// Validation method with enhanced checks
	validate(): {
		isValid: boolean;
		issues: string[];
		warnings: string[];
	} {
		const components = this.list();
		const stats = this.getStats();
		const issues: string[] = [];
		const warnings: string[] = [];

		// Check if we have components
		if (stats.totalComponents === 0) {
			issues.push('No components found in registry');
		}

		// Check for unique IDs
		if (stats.totalComponents !== stats.uniqueIds) {
			issues.push(`Duplicate IDs found: ${stats.totalComponents} components but only ${stats.uniqueIds} unique IDs`);
		}

		// Check for missing required fields
		components.forEach(comp => {
			// Required fields
			if (!comp.id?.trim()) {
				issues.push(`Component missing ID: ${comp.label || 'Unknown'}`);
			}
			if (!comp.label?.trim()) {
				issues.push(`Component missing label: ${comp.id || 'Unknown'}`);
			}
			if (!comp.category?.trim()) {
				issues.push(`Component missing category: ${comp.id || 'Unknown'}`);
			}
			// NEW: Required icon and version
			if (!comp.icon?.trim()) {
				issues.push(`Component missing icon: ${comp.id || 'Unknown'}`);
			}
			if (!comp.version?.trim()) {
				issues.push(`Component missing version: ${comp.id || 'Unknown'}`);
			}
			if (!comp.template || typeof comp.template !== 'function') {
				issues.push(`Component missing or invalid template: ${comp.id || 'Unknown'}`);
			}
			if (!comp.ai) {
				issues.push(`Component missing AI metadata: ${comp.id || 'Unknown'}`);
			}
			
			// Warnings for recommended fields
			if (!comp.preview) {
				warnings.push(`Component missing preview: ${comp.id || 'Unknown'}`);
			}
		});

		return {
			isValid: issues.length === 0,
			issues,
			warnings
		};
	}

	// Enhanced coverage report for QA
	report(): {
		total: number;
		byCategory: Record<string, number>;
		missingFields: Record<string, string[]>;
		missingPreview: string[];
		missingIcon: string[];
		missingVersion: string[];
		invalidVersion: string[];
		validationSummary: {
			passed: number;
			failed: number;
			warnings: number;
		};
	} {
		const components = this.list();
		const byCategory = components.reduce((acc, comp) => {
			if (comp?.category) {
				acc[comp.category] = (acc[comp.category] || 0) + 1;
			}
			return acc;
		}, {} as Record<string, number>);

		const missingFields: Record<string, string[]> = {};
		const missingPreview: string[] = [];
		const missingIcon: string[] = [];
		const missingVersion: string[] = [];
		const invalidVersion: string[] = [];
		
		let passed = 0;
		let failed = 0;
		let warnings = 0;
		
		const isValidVersion = (version: string): boolean => {
			if (!version) return false;
			const semverPattern = /^v?\d+\.\d+\.\d+(-[\w\.\-]+)?$/;
			return semverPattern.test(version);
		};
		
		components.forEach(comp => {
			const missing: string[] = [];
			let hasError = false;
			let hasWarning = false;
			
			// Check required fields
			if (!comp.ai?.description?.trim()) missing.push('ai.description');
			if (!comp.ai?.keywords?.length) missing.push('ai.keywords');
			if (!comp.ai?.intents?.length) missing.push('ai.intents');
			if (!comp.ai?.useCases?.length) missing.push('ai.useCases');
			if (!comp.ai?.related?.length) missing.push('ai.related');
			if (!comp.tags?.length) missing.push('tags');
			if (!comp.description?.trim()) missing.push('description');
			
			// Check icon
			if (!comp.icon?.trim()) {
				missing.push('icon');
				missingIcon.push(comp.id || 'UNKNOWN');
				hasError = true;
			}
			
			// Check version
			if (!comp.version?.trim()) {
				missing.push('version');
				missingVersion.push(comp.id || 'UNKNOWN');
				hasError = true;
			} else if (!isValidVersion(comp.version)) {
				invalidVersion.push(comp.id || 'UNKNOWN');
				hasError = true;
			}
			
			// Check preview (warning only)
			if (!comp.preview) {
				missing.push('preview');
				missingPreview.push(comp.id || 'UNKNOWN');
				hasWarning = true;
			}
			
			if (missing.length > 0 && comp?.id) {
				missingFields[comp.id] = missing;
			}
			
			// Update counters
			if (hasError) {
				failed++;
			} else {
				passed++;
			}
			if (hasWarning) {
				warnings++;
			}
		});

		return {
			total: components.length,
			byCategory,
			missingFields,
			missingPreview,
			missingIcon,
			missingVersion,
			invalidVersion,
			validationSummary: {
				passed,
				failed,
				warnings
			}
		};
	}
}

// Create singleton instance
export const registry = new ComponentRegistry();

// Export convenience functions
export const searchComponents = (query: string, options?: SearchOptions) => 
	registry.search(query, options);

// Safe wrapper for search with additional null checks
export const safeSearch = (query: string, options?: SearchOptions): SearchResult[] => {
	try {
		return searchComponents(query ?? '', options);
	} catch (error) {
		console.error('Search error:', error);
		return [];
	}
};

export const getComponent = (id: string) => registry.get(id);
export const listComponents = () => registry.list();
export const getComponentsByCategory = (category: string) => registry.getByCategory(category);
export const searchByIntent = (intent: string) => registry.searchByIntent(intent);
export const searchByKeyword = (keyword: string) => registry.searchByKeyword(keyword);
export const getCategories = () => registry.getCategories();
export const getRegistryStats = () => registry.getStats();
export const validateRegistry = () => registry.validate();
export const report = () => registry.report();

// Safe validate to prevent crashes
export const safeValidate = (): { isValid: boolean; issues: string[]; warnings: string[] } => {
	try {
		return validateRegistry();
	} catch (error) {
		return { 
			isValid: false, 
			issues: [`Validation error: ${error instanceof Error ? error.message : 'Unknown error'}`],
			warnings: []
		};
	}
};

// Export types
export type { SearchResult, SearchOptions };