# Git Commit & Push Guidelines

This project uses **Conventional Commits** specification with automated validation via **commitlint** and **Husky**.

## 📋 Commit Message Format

### Structure

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Example

```
feat(auth): add JWT token refresh functionality

Implement token refresh endpoint to allow users to obtain
new access tokens without re-authenticating.

Closes #123
```

## 🎯 Commit Types

| Type | Description | When to Use | Example |
|------|-------------|-------------|---------|
| **feat** | New feature | Adding new functionality | `feat(user): add user registration` |
| **fix** | Bug fix | Fixing a bug | `fix(auth): resolve token expiration issue` |
| **docs** | Documentation | Updating docs only | `docs: update API documentation` |
| **style** | Code style | Formatting, whitespace | `style: format code with prettier` |
| **refactor** | Code refactoring | Restructuring code | `refactor(service): improve user service logic` |
| **perf** | Performance | Performance improvements | `perf(db): add database indexes` |
| **test** | Tests | Adding/updating tests | `test(user): add user service tests` |
| **build** | Build system | Build config changes | `build: update dependencies` |
| **ci** | CI/CD | CI configuration | `ci: add GitHub Actions workflow` |
| **chore** | Maintenance | Other changes | `chore: update gitignore` |
| **revert** | Revert | Reverting changes | `revert: revert feat(auth) commit` |

## 📝 Writing Good Commit Messages

### Subject Line Rules

1. **Use imperative mood** - "add" not "added" or "adds"
2. **Lowercase** - Start with lowercase letter
3. **No period** - Don't end with a period
4. **Max 72 characters** - Keep it concise
5. **Be specific** - Describe WHAT changed

```bash
# ✅ Good
feat(auth): add password reset functionality
fix(user): resolve email validation bug
docs: update installation instructions

# ❌ Bad
feat: stuff
fixed bug
Updated files
Added new feature.
FEAT: Add Feature
```

### Scope (Optional)

Scope identifies the part of the codebase affected:

```bash
feat(auth): add login endpoint
fix(user): resolve profile update bug
refactor(db): improve connection handling
perf(api): optimize query performance
```

**Common scopes:**
- `auth` - Authentication/Authorization
- `user` - User management
- `api` - API endpoints
- `db` - Database
- `config` - Configuration
- `middleware` - Middleware
- `validation` - Validation
- `upload` - File uploads
- `deploy` - Deployment

### Body (Optional)

Provide more context about the change:

```
feat(auth): add JWT token refresh

Implement token refresh endpoint to allow users to obtain
new access tokens without re-authenticating. This improves
UX by reducing login frequency.

The refresh token is stored securely and has a 30-day expiration.
```

### Footer (Optional)

Reference issues, breaking changes, or co-authors:

```
feat(api): redesign user endpoints

BREAKING CHANGE: User API endpoints now use /api/v2/users
instead of /api/users. Update client applications accordingly.

Closes #123
Refs #456
Co-authored-by: John Doe <john@example.com>
```

## 🚨 Breaking Changes

Mark breaking changes with `!` or `BREAKING CHANGE:` footer:

```bash
# Method 1: Using !
feat(api)!: redesign user endpoints

# Method 2: Using footer
feat(api): redesign user endpoints

BREAKING CHANGE: User API endpoints now use /api/v2/users
```

## 🎨 Examples

### Feature Addition
```bash
git commit -m "feat(upload): add image compression"
git commit -m "feat(auth): implement OAuth2 login"
git commit -m "feat(user): add profile picture upload"
```

### Bug Fixes
```bash
git commit -m "fix(auth): resolve token expiration bug"
git commit -m "fix(validation): correct email regex pattern"
git commit -m "fix(db): handle connection timeout properly"
```

### Documentation
```bash
git commit -m "docs: add API endpoint documentation"
git commit -m "docs(readme): update installation steps"
git commit -m "docs: add deployment guide"
```

### Refactoring
```bash
git commit -m "refactor(service): extract common logic to base service"
git commit -m "refactor(validation): move schemas to separate files"
git commit -m "refactor: improve error handling structure"
```

### Performance
```bash
git commit -m "perf(db): add indexes for frequently queried fields"
git commit -m "perf(api): implement response caching"
git commit -m "perf: optimize image processing"
```

### Tests
```bash
git commit -m "test(user): add user service unit tests"
git commit -m "test: add integration tests for auth endpoints"
git commit -m "test(validation): add validation schema tests"
```

### Build & Dependencies
```bash
git commit -m "build: upgrade to Node.js 20"
git commit -m "build: add sharp dependency for image processing"
git commit -m "build: update TypeScript to 5.3"
```

### Chores
```bash
git commit -m "chore: update gitignore"
git commit -m "chore: configure prettier"
git commit -m "chore: add husky git hooks"
```

## 🔍 Commit Message Validation

This project uses **commitlint** to automatically validate commit messages.

### What Gets Validated

- ✅ Type is required and valid
- ✅ Subject is required
- ✅ Subject is lowercase
- ✅ Subject has no trailing period
- ✅ Header max 72 characters
- ✅ Body/footer line length max 100 characters

### If Validation Fails

```bash
git commit -m "Added new feature"

# Output:
⧗   input: Added new feature
✖   subject may not be empty [subject-empty]
✖   type may not be empty [type-empty]

# Fix:
git commit -m "feat: add new feature"
```

## 🔒 Git Hooks

### Pre-commit Hook
**Runs before commit is created**

Automatically:
1. ✅ Lints staged files with ESLint
2. ✅ Formats code with Prettier
3. ✅ Fixes auto-fixable issues

```bash
git add .
git commit -m "feat: add user service"

# Output:
🔍 Running pre-commit checks...
📝 Linting and formatting staged files...
✅ Pre-commit checks passed!
```

### Commit-msg Hook
**Runs after commit message is entered**

Automatically:
1. ✅ Validates commit message format
2. ✅ Checks against Conventional Commits spec
3. ✅ Rejects invalid messages

```bash
git commit -m "invalid message"

# Output:
🔍 Validating commit message...
✖   subject may not be empty [subject-empty]
✖   type may not be empty [type-empty]
```

### Pre-push Hook
**Runs before pushing to remote**

Automatically:
1. ✅ Runs full ESLint check
2. ✅ Runs TypeScript build
3. ✅ Prevents pushing broken code

```bash
git push origin main

# Output:
🔍 Running pre-push checks...
📝 Running ESLint...
✅ Linting passed
🔨 Building TypeScript...
✅ Build passed
✅ All pre-push checks passed! Pushing to remote...
```

## 🛠️ Workflow

### Standard Commit Workflow

```bash
# 1. Make your changes
# ... edit files ...

# 2. Stage changes
git add .

# 3. Commit with conventional format
git commit -m "feat(user): add user profile endpoint"

# Hooks run automatically:
# → Pre-commit: Lint & format
# → Commit-msg: Validate message

# 4. Push to remote
git push origin feature/user-profile

# Hook runs automatically:
# → Pre-push: Lint & build
```

### If Hooks Fail

#### Pre-commit Failed (Linting/Formatting)
```bash
# Hooks auto-fix most issues
# If manual fix needed:
npm run lint:fix
npm run format
git add .
git commit -m "feat: add feature"
```

#### Commit-msg Failed (Invalid Format)
```bash
# Fix the commit message format
git commit -m "feat: add user authentication"
# Not: "Added authentication" or "add authentication"
```

#### Pre-push Failed (Build Error)
```bash
# Fix TypeScript errors
npm run build  # See errors
# Fix errors
npm run build  # Verify
git push       # Try again
```

## 📖 Commit Message Templates

### Feature with Body
```bash
git commit -m "feat(auth): add JWT authentication

Implement JWT-based authentication with access and refresh tokens.
Includes login, logout, and token refresh endpoints.

Closes #45"
```

### Bug Fix with Details
```bash
git commit -m "fix(validation): correct email regex pattern

The previous regex didn't handle plus signs in email addresses.
Updated to support RFC 5322 compliant email addresses.

Fixes #78"
```

### Breaking Change
```bash
git commit -m "feat(api)!: redesign user endpoints

BREAKING CHANGE: User API endpoints moved from /users to /api/v2/users.
All client applications must update their API calls.

Migration guide: docs/MIGRATION.md"
```

### Multiple Issues
```bash
git commit -m "fix(auth): resolve multiple authentication issues

- Fix token expiration check
- Resolve refresh token validation
- Update error messages

Closes #12, #34, #56"
```

## 🎓 Best Practices

### DO ✅

- Use imperative mood: "add" not "added"
- Be specific: "add user login" not "add stuff"
- Keep subject under 72 characters
- Use lowercase for type and subject
- Reference issues: "Closes #123"
- Explain WHY in body, not WHAT (code shows what)
- One commit per logical change
- Test before committing

### DON'T ❌

- Don't use past tense: "added", "fixed"
- Don't be vague: "update files", "fix bug"
- Don't exceed character limits
- Don't use uppercase in subject
- Don't end subject with period
- Don't commit broken code
- Don't mix unrelated changes
- Don't commit without testing

## 🔧 Configuration

### commitlint.config.js

```javascript
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', ['feat', 'fix', 'docs', ...]],
    'header-max-length': [2, 'always', 72],
    'subject-case': [2, 'always', 'lower-case'],
    // ... more rules
  },
};
```

### Customize Rules

```javascript
// Allow uppercase subjects
'subject-case': [0],

// Custom types
'type-enum': [2, 'always', ['feat', 'fix', 'custom-type']],

// Longer headers
'header-max-length': [2, 'always', 100],
```

## 🧪 Testing Commit Messages

Test your commit message without committing:

```bash
echo "feat: add user service" | npx commitlint

# Output:
✔   found 0 problems, 0 warnings
```

```bash
echo "Added new feature" | npx commitlint

# Output:
✖   subject may not be empty [subject-empty]
✖   type may not be empty [type-empty]
```

## 🚀 CI/CD Integration

Commit messages enable automation:

### Semantic Versioning
- `fix:` → Patch version (1.0.0 → 1.0.1)
- `feat:` → Minor version (1.0.0 → 1.1.0)
- `BREAKING CHANGE:` → Major version (1.0.0 → 2.0.0)

### Changelog Generation
Automatically generate CHANGELOG.md from commits:
```bash
npx conventional-changelog -p angular -i CHANGELOG.md -s
```

### Release Notes
Generate release notes from commit messages:
```bash
npx conventional-github-releaser -p angular
```

## 📚 Resources

- [Conventional Commits Spec](https://www.conventionalcommits.org/)
- [Commitlint Documentation](https://commitlint.js.org/)
- [Angular Commit Guidelines](https://github.com/angular/angular/blob/main/CONTRIBUTING.md#commit)

## 🎯 Quick Reference

```bash
# Feature
git commit -m "feat(scope): add new feature"

# Bug fix
git commit -m "fix(scope): resolve bug"

# Documentation
git commit -m "docs: update readme"

# Refactoring
git commit -m "refactor(scope): improve code structure"

# Performance
git commit -m "perf(scope): optimize query"

# Tests
git commit -m "test(scope): add unit tests"

# Build
git commit -m "build: update dependencies"

# Chore
git commit -m "chore: update config"
```

## ⚠️ Common Mistakes

### Mistake 1: Wrong Tense
```bash
❌ git commit -m "feat: added user login"
✅ git commit -m "feat: add user login"
```

### Mistake 2: Uppercase
```bash
❌ git commit -m "Feat: Add user login"
✅ git commit -m "feat: add user login"
```

### Mistake 3: Period at End
```bash
❌ git commit -m "feat: add user login."
✅ git commit -m "feat: add user login"
```

### Mistake 4: Too Vague
```bash
❌ git commit -m "fix: bug fix"
✅ git commit -m "fix(auth): resolve token validation error"
```

### Mistake 5: Missing Type
```bash
❌ git commit -m "add user service"
✅ git commit -m "feat(user): add user service"
```

## 🎉 Summary

### Git Hooks Active

- ✅ **pre-commit** - Lint & format staged files
- ✅ **commit-msg** - Validate commit message format
- ✅ **pre-push** - Run lint & build before pushing

### Commit Format

```
<type>(<scope>): <subject>
```

### Remember

- Use **imperative mood** ("add" not "added")
- Keep **lowercase**
- Be **specific**
- **No period** at end
- **Max 72 characters** for header
- **Test before committing**
- **Build before pushing** (automatic)

---

**Write meaningful commits that tell a story!** 📖
