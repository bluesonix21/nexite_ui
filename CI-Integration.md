# CI Integration Guide for Nexite UI Components

## Overview

This guide provides instructions for integrating the `validate-components` script into your CI/CD pipeline to ensure component quality and consistency.

## Scripts Available

### Component Validation
```bash
npm run validate
```

This script performs comprehensive validation:
- ✅ **Component Schema Validation**: Verifies all required fields are present
- ✅ **ID Uniqueness Check**: Ensures no duplicate component IDs  
- ✅ **File Structure Validation**: Confirms required files exist
- ✅ **Category Consistency**: Validates category matches directory structure
- ✅ **Detailed Error Reporting**: Shows exact file and field causing issues

## CI Integration Examples

### GitHub Actions

Create `.github/workflows/validate-components.yml`:

```yaml
name: Component Validation

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  validate:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Validate components
      run: npm run validate
    
    - name: Type check
      run: npm run typecheck
    
    - name: Lint code
      run: npm run lint
```

### GitLab CI

Add to `.gitlab-ci.yml`:

```yaml
stages:
  - validate
  - build
  - deploy

validate-components:
  stage: validate
  image: node:18-alpine
  script:
    - npm ci
    - npm run validate
    - npm run typecheck
    - npm run lint
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
```

### Jenkins

Add to `Jenkinsfile`:

```groovy
pipeline {
    agent any
    
    stages {
        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }
        
        stage('Validate') {
            parallel {
                stage('Component Validation') {
                    steps {
                        sh 'npm run validate'
                    }
                }
                stage('Type Check') {
                    steps {
                        sh 'npm run typecheck'
                    }
                }
                stage('Lint') {
                    steps {
                        sh 'npm run lint'
                    }
                }
            }
        }
        
        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }
    }
    
    post {
        failure {
            echo 'Component validation failed! Check the logs above.'
        }
    }
}
```

## Pre-commit Hook Integration

### Using Husky

1. Install Husky:
```bash
npm install --save-dev husky
```

2. Add to `package.json`:
```json
{
  "husky": {
    "hooks": {
      "pre-commit": "npm run validate && npm run lint && npm run typecheck"
    }
  }
}
```

### Using pre-commit (Python)

Create `.pre-commit-config.yaml`:

```yaml
repos:
  - repo: local
    hooks:
      - id: validate-components
        name: Validate Nexite Components
        entry: npm run validate
        language: system
        pass_filenames: false
        
      - id: typecheck
        name: TypeScript Check
        entry: npm run typecheck
        language: system
        pass_filenames: false
```

## Integration Best Practices

### 1. Fail Fast Strategy
Configure CI to fail immediately on validation errors:

```bash
# In your CI script
npm run validate || exit 1
npm run typecheck || exit 1 
npm run lint || exit 1
npm run build
```

### 2. Branch Protection Rules

Configure branch protection to require validation checks:

- **GitHub**: Repository Settings → Branches → Add protection rule
- **GitLab**: Repository Settings → Push Rules → Required status checks
- **Bitbucket**: Repository settings → Branch permissions → Add restriction

### 3. Quality Gates

Set up quality gates that must pass:

```yaml
# Example quality gate configuration
quality_gates:
  - name: "Component Validation"
    command: "npm run validate"
    required: true
    
  - name: "Type Safety" 
    command: "npm run typecheck"
    required: true
    
  - name: "Code Style"
    command: "npm run lint"
    required: false  # Warning only
```

## Error Handling & Debugging

### Understanding Exit Codes
- `0`: All validations passed ✅
- `1`: Validation errors found ❌

### Common Validation Errors

#### 1. Duplicate Component ID
```
❌ ERROR: sections/hero/index.ts:id - Duplicate component ID: nx-sections-hero
```
**Solution**: Ensure each component has a unique ID

#### 2. Missing Required Fields
```
❌ ERROR: sections/hero/index.ts:label - Required field missing: label
```
**Solution**: Add the missing required field

#### 3. Invalid ID Format  
```
❌ ERROR: sections/hero/index.ts:id - Invalid ID format: hero-section
   Details: Expected format: nx-{category}-{name}
```
**Solution**: Use correct ID format: `nx-sections-hero`

#### 4. Category Mismatch
```
❌ ERROR: sections/hero/index.ts:id - ID category mismatch: nx-forms-hero
   Details: Expected to start with: nx-sections-
```
**Solution**: Match component category to directory structure

### Debugging Failed CI Builds

1. **Check the logs** for specific error messages
2. **Run validation locally** with `npm run validate`  
3. **Verify file structure** matches expected patterns
4. **Check component exports** follow NexiteComponent interface

## Performance Considerations

- Validation typically completes in 2-5 seconds
- Scales linearly with number of components
- Memory usage: ~50MB for 100+ components  
- No external dependencies required

## Notifications & Alerts

### Slack Integration (GitHub Actions)
```yaml
- name: Notify Slack on Failure
  if: failure()
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    text: 'Component validation failed! Check the build logs.'
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

### Email Notifications (GitLab)
```yaml
validate-components:
  script:
    - npm run validate
  after_script:
    - |
      if [ $CI_JOB_STATUS == "failed" ]; then
        echo "Component validation failed" | mail -s "CI Failure" team@company.com
      fi
```

## Monitoring & Metrics

Track validation metrics:
- Build success/failure rates
- Time to detect component issues  
- Most common validation errors
- Component quality trends over time

## Troubleshooting

### Script Not Found
```bash
Error: npm run validate - command not found
```
**Solution**: Ensure `validate-components.js` exists and package.json has the script

### Permission Issues
```bash
Error: EACCES permission denied
```
**Solution**: Make script executable: `chmod +x validate-components.js`

### Import/Module Errors
```bash
Error: Cannot use import statement outside a module  
```
**Solution**: Ensure `"type": "module"` in package.json

---

## Summary

The validation script acts as a **gatekeeper** for your component library, ensuring:

- ✅ **Consistency**: All components follow the same structure  
- ✅ **Quality**: Required fields and proper schemas
- ✅ **Uniqueness**: No ID conflicts or duplicates
- ✅ **Reliability**: Issues caught before production

**Exit Code**: 0 = Success, 1 = Errors found

Integrate into your CI pipeline to maintain high component quality and catch issues early in the development process.