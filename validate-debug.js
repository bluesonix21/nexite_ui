#!/usr/bin/env node

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Debug: Starting validation...');

// Test with just one component
async function debugValidation() {
  const heroPath = path.join(__dirname, 'sections', 'hero', 'index.ts');
  console.log('📁 Debug: Reading hero component from:', heroPath);
  
  try {
    const content = await fs.readFile(heroPath, 'utf8');
    console.log('✅ Debug: File read successfully, length:', content.length);
    
    // Look for the component export
    const componentMatch = content.match(/export\s+const\s+(\w+):\s*NexiteComponent<[^>]*>\s*=\s*\{([\s\S]*)\}(?:\s*;)?(?:\s*export|$)/);
    
    if (componentMatch) {
      console.log('✅ Debug: Component pattern matched!');
      console.log('✅ Debug: Component name:', componentMatch[1]);
      
      const componentBody = componentMatch[2];
      console.log('✅ Debug: Component body length:', componentBody.length);
      
      // Extract id
      const idMatch = componentBody.match(/id:\s*['"`]([^'"`]+)['"`]/);
      console.log('🔍 Debug: ID match:', idMatch ? idMatch[1] : 'NOT FOUND');
      
      // Extract category
      const categoryMatch = componentBody.match(/category:\s*['"`]([^'"`]+)['"`]/);
      console.log('🔍 Debug: Category match:', categoryMatch ? categoryMatch[1] : 'NOT FOUND');
      
    } else {
      console.log('❌ Debug: Component pattern NOT matched');
      console.log('📝 Debug: First 500 chars of content:');
      console.log(content.substring(0, 500));
    }
    
  } catch (error) {
    console.error('❌ Debug: Error reading file:', error.message);
  }
}

debugValidation();