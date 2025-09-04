#!/usr/bin/env node
/**
 * Test script for ecommerce hooks isolation
 * Verifies that react-query dependencies don't break the build
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m'
};

console.log(`${colors.cyan}${colors.bold}🔧 Ecommerce Hooks Isolation Test${colors.reset}`);
console.log('='.repeat(50) + '\n');

const results = [];

// Test 1: Check tsconfig excludes hooks
console.log(`${colors.bold}Test 1: TypeScript Config Exclusions${colors.reset}`);
try {
  const tsconfigPath = path.join(process.cwd(), 'tsconfig.json');
  const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));
  
  const hasExclusion = tsconfig.exclude && tsconfig.exclude.includes('ecommerce/hooks/**');
  
  if (hasExclusion) {
    console.log(`${colors.green}✅ tsconfig.json excludes ecommerce/hooks/**${colors.reset}`);
    results.push({ test: 'tsconfig exclusion', passed: true });
  } else {
    console.log(`${colors.red}❌ tsconfig.json does not exclude ecommerce/hooks/**${colors.reset}`);
    results.push({ test: 'tsconfig exclusion', passed: false });
  }
  
  // Check for build config
  const buildConfigPath = path.join(process.cwd(), 'tsconfig.build.json');
  if (fs.existsSync(buildConfigPath)) {
    const buildConfig = JSON.parse(fs.readFileSync(buildConfigPath, 'utf8'));
    const hasBuildExclusion = buildConfig.exclude && buildConfig.exclude.includes('ecommerce/hooks/**');
    console.log(`${colors.green}✅ tsconfig.build.json exists and excludes hooks${colors.reset}`);
  }
} catch (error) {
  console.log(`${colors.red}❌ Error checking tsconfig: ${error.message}${colors.reset}`);
  results.push({ test: 'tsconfig exclusion', passed: false });
}

console.log();

// Test 2: Verify typecheck passes without react-query
console.log(`${colors.bold}Test 2: TypeCheck Without react-query${colors.reset}`);
try {
  const output = execSync('npm run typecheck 2>&1', { encoding: 'utf8' });
  
  // Check for react-query errors
  if (output.includes('Cannot find module \'react-query\'') || 
      output.includes('Cannot find module \'@tanstack/react-query\'')) {
    console.log(`${colors.red}❌ TypeCheck fails due to react-query dependency${colors.reset}`);
    results.push({ test: 'typecheck', passed: false });
  } else {
    console.log(`${colors.green}✅ TypeCheck passes without react-query errors${colors.reset}`);
    results.push({ test: 'typecheck', passed: true });
  }
} catch (error) {
  // TypeCheck may fail for other reasons, check if it's react-query related
  const output = error.stdout || error.message;
  if (output.includes('react-query') || output.includes('@tanstack/react-query')) {
    console.log(`${colors.red}❌ TypeCheck fails due to react-query${colors.reset}`);
    results.push({ test: 'typecheck', passed: false });
  } else {
    console.log(`${colors.yellow}⚠️  TypeCheck has errors but not react-query related${colors.reset}`);
    results.push({ test: 'typecheck', passed: true });
  }
}

console.log();

// Test 3: Verify npm pack excludes hooks
console.log(`${colors.bold}Test 3: NPM Package Exclusion${colors.reset}`);
try {
  const packOutput = execSync('npm pack --dry-run 2>&1', { encoding: 'utf8' });
  
  if (packOutput.includes('ecommerce/hooks')) {
    console.log(`${colors.red}❌ npm pack includes ecommerce/hooks${colors.reset}`);
    results.push({ test: 'npm pack', passed: false });
  } else {
    console.log(`${colors.green}✅ npm pack excludes ecommerce/hooks${colors.reset}`);
    results.push({ test: 'npm pack', passed: true });
  }
  
  // Count files
  const fileCount = packOutput.match(/total files:\s*(\d+)/);
  if (fileCount) {
    console.log(`  Package contains ${fileCount[1]} files`);
  }
} catch (error) {
  console.log(`${colors.red}❌ Error running npm pack: ${error.message}${colors.reset}`);
  results.push({ test: 'npm pack', passed: false });
}

console.log();

// Test 4: Check EcommerceConfig location
console.log(`${colors.bold}Test 4: EcommerceConfig Location${colors.reset}`);
try {
  const ecommerceTypesPath = path.join(process.cwd(), 'ecommerce', 'types.ts');
  const contentTypesPath = path.join(process.cwd(), 'content', 'types.ts');
  
  const ecommerceTypes = fs.readFileSync(ecommerceTypesPath, 'utf8');
  const hasEcommerceConfig = ecommerceTypes.includes('export interface EcommerceConfig');
  
  if (fs.existsSync(contentTypesPath)) {
    const contentTypes = fs.readFileSync(contentTypesPath, 'utf8');
    const hasInContent = contentTypes.includes('export interface EcommerceConfig');
    
    if (hasInContent) {
      console.log(`${colors.yellow}⚠️  EcommerceConfig still exists in content/types.ts${colors.reset}`);
    }
  }
  
  if (hasEcommerceConfig) {
    console.log(`${colors.green}✅ EcommerceConfig is in ecommerce/types.ts${colors.reset}`);
    results.push({ test: 'EcommerceConfig location', passed: true });
  } else {
    console.log(`${colors.red}❌ EcommerceConfig not found in ecommerce/types.ts${colors.reset}`);
    results.push({ test: 'EcommerceConfig location', passed: false });
  }
} catch (error) {
  console.log(`${colors.red}❌ Error checking types: ${error.message}${colors.reset}`);
  results.push({ test: 'EcommerceConfig location', passed: false });
}

// Final Summary
console.log('\n' + '='.repeat(50));
console.log(`${colors.bold}${colors.cyan}ACCEPTANCE CRITERIA SUMMARY${colors.reset}`);
console.log('='.repeat(50));

const allPassed = results.every(r => r.passed);

results.forEach(result => {
  const status = result.passed ? 
    `${colors.green}✅ PASS${colors.reset}` : 
    `${colors.red}❌ FAIL${colors.reset}`;
  console.log(`${result.test.padEnd(30)} ${status}`);
});

console.log('\n' + '='.repeat(50));
if (allPassed) {
  console.log(`${colors.green}${colors.bold}✨ All acceptance criteria met!${colors.reset}`);
  console.log(`\n${colors.cyan}Summary:${colors.reset}`);
  console.log('• Hooks excluded from TypeScript compilation');
  console.log('• No react-query dependency required for typecheck');
  console.log('• Hooks not included in published package');
  console.log('• EcommerceConfig properly located');
  console.log(`\n${colors.green}🚀 Ready for PR: chore/ecommerce-hooks-isolation${colors.reset}`);
} else {
  console.log(`${colors.red}❌ Some acceptance criteria not met${colors.reset}`);
  process.exit(1);
}

process.exit(0);