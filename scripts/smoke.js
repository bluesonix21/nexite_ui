#!/usr/bin/env node

/**
 * Smoke test for @nexite/ui package
 * Tests that the package can be installed and basic imports work
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const os = require('os');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function cleanup(tempDir) {
  if (fs.existsSync(tempDir)) {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

async function runSmokeTest() {
  log('\n🚬 Starting @nexite/ui Smoke Test...', 'cyan');
  
  // Step 1: Build the package
  log('\n📦 Building package...', 'blue');
  try {
    execSync('npm run build', { 
      stdio: 'inherit',
      cwd: path.resolve(__dirname, '..')
    });
    log('✅ Build successful', 'green');
  } catch (error) {
    log('❌ Build failed', 'red');
    process.exit(1);
  }
  
  // Step 2: Create tarball
  log('\n📦 Creating package tarball...', 'blue');
  let tarballName;
  try {
    const output = execSync('npm pack', {
      cwd: path.resolve(__dirname, '..'),
      encoding: 'utf8'
    });
    tarballName = output.trim();
    log(`✅ Tarball created: ${tarballName}`, 'green');
  } catch (error) {
    log('❌ Failed to create tarball', 'red');
    process.exit(1);
  }
  
  // Step 3: Create temp directory
  const tempDir = path.join(os.tmpdir(), `nexite-ui-smoke-${Date.now()}`);
  log(`\n📁 Creating temp directory: ${tempDir}`, 'blue');
  fs.mkdirSync(tempDir);
  
  try {
    // Step 4: Initialize npm project in temp dir
    log('\n📋 Initializing test project...', 'blue');
    fs.writeFileSync(
      path.join(tempDir, 'package.json'),
      JSON.stringify({
        name: 'nexite-ui-smoke-test',
        version: '1.0.0',
        type: 'module',
        private: true
      }, null, 2)
    );
    
    // Step 5: Install the tarball
    const tarballPath = path.resolve(__dirname, '..', tarballName);
    log(`\n📥 Installing package from tarball...`, 'blue');
    execSync(`npm install ${tarballPath}`, {
      cwd: tempDir,
      stdio: 'inherit'
    });
    log('✅ Package installed', 'green');
    
    // Step 6: Create test script
    log('\n🧪 Running import tests...', 'blue');
    const testScript = `
      import { registry, listComponents, getCategories } from '@nexite/ui';
      import * as sections from '@nexite/ui/sections';
      import * as forms from '@nexite/ui/forms';
      
      console.log('\\n📊 Testing @nexite/ui imports...');
      
      // Test registry
      const components = listComponents();
      console.log('✅ Registry imported successfully');
      console.log(\`   Total components: \${components.length}\`);
      
      if (components.length < 68) {
        console.error(\`❌ Expected at least 68 components, got \${components.length}\`);
        process.exit(1);
      }
      
      // Test categories
      const categories = getCategories();
      console.log('✅ Categories:', categories.join(', '));
      
      // Test section imports
      if (sections) {
        console.log('✅ Sections module imported');
      }
      
      // Test forms imports
      if (forms) {
        console.log('✅ Forms module imported');
      }
      
      console.log('\\n✅ All import tests passed!');
    `;
    
    fs.writeFileSync(path.join(tempDir, 'test.mjs'), testScript);
    
    // Run the test
    execSync('node test.mjs', {
      cwd: tempDir,
      stdio: 'inherit'
    });
    
    log('\n✅ Smoke test completed successfully!', 'green');
    
    // Show component count summary
    const countScript = `
      import { listComponents, getCategories } from '@nexite/ui';
      const components = listComponents();
      const categories = getCategories();
      console.log('\\n📊 Component Summary:');
      console.log('   Total Components:', components.length);
      console.log('   Categories:', categories.length);
      categories.forEach(cat => {
        const catComps = components.filter(c => c.category === cat);
        console.log(\`   - \${cat}: \${catComps.length} components\`);
      });
    `;
    
    fs.writeFileSync(path.join(tempDir, 'summary.mjs'), countScript);
    execSync('node summary.mjs', {
      cwd: tempDir,
      stdio: 'inherit'
    });
    
  } catch (error) {
    log('\n❌ Smoke test failed:', 'red');
    console.error(error.message);
    cleanup(tempDir);
    
    // Clean up tarball
    if (tarballName && fs.existsSync(tarballName)) {
      fs.unlinkSync(path.resolve(__dirname, '..', tarballName));
    }
    
    process.exit(1);
  }
  
  // Step 7: Cleanup
  log('\n🧹 Cleaning up...', 'yellow');
  cleanup(tempDir);
  
  // Remove tarball
  if (tarballName && fs.existsSync(path.resolve(__dirname, '..', tarballName))) {
    fs.unlinkSync(path.resolve(__dirname, '..', tarballName));
  }
  
  log('\n🎉 Smoke test passed! Package is ready for publishing.', 'green');
  log('   ✅ Build works', 'green');
  log('   ✅ Package can be installed', 'green');
  log('   ✅ Exports are accessible', 'green');
  log('   ✅ Component count >= 68', 'green');
}

// Run the smoke test
runSmokeTest().catch(error => {
  log('\n💥 Unexpected error:', 'red');
  console.error(error);
  process.exit(1);
});