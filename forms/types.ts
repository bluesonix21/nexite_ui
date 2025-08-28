/**
 * Form component types
 */

export interface FormConfig {
  title?: string;
  submitText?: string;
  fields?: Array<{
    name: string;
    type: string;
    label: string;
    required?: boolean;
  }>;
}