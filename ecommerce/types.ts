/**
 * E-commerce component types
 */

export interface EcommerceConfig {
  products?: Array<{
    id: string;
    name: string;
    price: number;
    image: string;
    description?: string;
  }>;
  categories?: Array<{
    id: string;
    name: string;
  }>;
  currency?: string;
}