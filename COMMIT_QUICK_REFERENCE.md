# Commit Message Quick Reference 📝

## Format
```
<type>(<scope>): <subject>
```

## Types

| Type | Use Case | Example |
|------|----------|---------|
| `feat` | New feature | `feat(auth): add login` |
| `fix` | Bug fix | `fix(api): resolve timeout` |
| `docs` | Documentation | `docs: update readme` |
| `style` | Formatting | `style: format code` |
| `refactor` | Code restructure | `refactor: extract logic` |
| `perf` | Performance | `perf: optimize query` |
| `test` | Tests | `test: add unit tests` |
| `build` | Build/deps | `build: update deps` |
| `ci` | CI/CD | `ci: add workflow` |
| `chore` | Maintenance | `chore: update config` |

## Rules

✅ **DO**
- Use lowercase
- Use imperative mood ("add" not "added")
- Keep under 72 characters
- Be specific

❌ **DON'T**
- End with period
- Use past tense
- Use uppercase
- Be vague

## Examples

### Good ✅
```bash
feat(user): add profile endpoint
fix(auth): resolve token expiration
docs: update API guide
refactor(service): extract validation
perf(db): add user index
test(user): add service tests
```

### Bad ❌
```bash
Added new feature          # No type, past tense
fix: Fixed bug.           # Past tense, period
FEAT: Add feature         # Uppercase
update stuff              # No type, vague
```

## Scopes (Optional)

Common scopes:
- `auth` - Authentication
- `user` - User management
- `api` - API endpoints
- `db` - Database
- `config` - Configuration
- `validation` - Validation

## Breaking Changes

```bash
feat(api)!: redesign endpoints

BREAKING CHANGE: API endpoints moved to /v2
```

## Git Hooks

### Pre-commit
- Lints & formats code
- Auto-fixes issues

### Commit-msg
- Validates format
- Rejects invalid messages

### Pre-push
- Runs ESLint
- Runs TypeScript build
- Prevents broken code

## Workflow

```bash
# 1. Make changes
git add .

# 2. Commit (hooks run automatically)
git commit -m "feat(user): add profile"

# 3. Push (hook runs build)
git push
```

## If Hook Fails

### Invalid Message
```bash
# Error: Invalid format
# Fix:
git commit -m "feat: add feature"
```

### Build Failed
```bash
# Error: Build failed
# Fix:
npm run build  # Fix errors
git push       # Try again
```

## Skip Hooks (Emergency Only)

```bash
git commit --no-verify
git push --no-verify
```

⚠️ **Only use in emergencies!**

## More Info

📖 See [COMMIT_GUIDE.md](./COMMIT_GUIDE.md) for detailed guide

---

**Remember:**
- Test before commit: `npm run build && npm run dev`
- Use conventional format
- Be specific and clear
- Hooks help maintain quality
