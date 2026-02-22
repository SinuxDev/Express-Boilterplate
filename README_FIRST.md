# 🎉 Welcome to Sinux Boilerplate!

## 🚀 The Ultimate Express.js + TypeScript + MongoDB Boilerplate

**Sinux Boilerplate** is a production-ready, enterprise-grade backend boilerplate that saves you **5-6 days** of setup time on every new project.

## ⚡ Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI
```

### 3. Start Development
```bash
npm run dev
```

### 4. Test API
```bash
curl http://localhost:5000/health
```

**That's it! Your server is running!** 🎉

## 🎯 What You Get

### Architecture
- ✅ **Clean Architecture** with Repository Pattern
- ✅ **SOLID Principles** throughout
- ✅ **Senior Engineer** code quality

### Features
- ✅ **TypeScript** with strict mode
- ✅ **MongoDB + Mongoose** with ODM
- ✅ **File Uploads** (S3/Local auto-switching)
- ✅ **Validation System** (schema-based)
- ✅ **Error Handling** (centralized)
- ✅ **Security** (Helmet, CORS, Rate Limiting)
- ✅ **PM2** deployment ready
- ✅ **Husky** git hooks
- ✅ **ESLint + Prettier** configured

### Documentation (5,000+ lines)
- ✅ **AGENTS.md** - AI development guide
- ✅ **ARCHITECTURE.md** - Architecture details
- ✅ **DEPLOYMENT.md** - AWS deployment guide
- ✅ **VALIDATION_GUIDE.md** - Validation patterns
- ✅ **UPLOAD_USAGE.md** - File upload guide
- ✅ **BOILERPLATE_GUIDE.md** - How to reuse this

## 📖 Essential Reading

### Start Here (5 minutes)
1. **[README.md](README.md)** - Project overview
2. **[AGENTS.md](AGENTS.md)** - Development guidelines (READ THIS!)

### When You Need It
3. **[VALIDATION_GUIDE.md](VALIDATION_GUIDE.md)** - How to validate requests
4. **[UPLOAD_USAGE.md](UPLOAD_USAGE.md)** - How to upload files
5. **[DEPLOYMENT.md](DEPLOYMENT.md)** - How to deploy
6. **[BOILERPLATE_GUIDE.md](BOILERPLATE_GUIDE.md)** - How to use for new projects

## 🏗️ Architecture

```
Routes → Controllers → Services → Repositories → Models → Database
```

**Each layer has ONE responsibility** (Single Responsibility Principle)

## 🎨 Code Example

### Adding a New Feature (10 minutes)

```typescript
// 1. Model (src/models/user.model.ts)
export interface IUser extends Document {
  name: string;
  email: string;
}

// 2. Repository (src/repositories/user.repository.ts)
export class UserRepository extends BaseRepository<IUser> {
  async findByEmail(email: string) { ... }
}

// 3. Service (src/services/user.service.ts)
class UserService {
  async create(data: Partial<IUser>) {
    // Business logic here
    return await userRepository.create(data);
  }
}

// 4. Controller (src/controllers/user.controller.ts)
export const createUser = asyncHandler(async (req, res) => {
  const user = await userService.create(req.body);
  ApiResponse.created(res, user);
});

// 5. Validation (src/validations/user.validation.ts)
export const userValidation = {
  create: [
    body('name').notEmpty().trim(),
    body('email').isEmail().normalizeEmail(),
  ],
};

// 6. Routes (src/routes/user.routes.ts)
router.post('/', validateRequest(userValidation.create), userController.create);
```

**Test:**
```bash
npm run build && npm run dev
curl -X POST http://localhost:5000/api/v1/users -H "Content-Type: application/json" -d '{"name":"John","email":"john@example.com"}'
```

## 🚀 Using as Boilerplate

### Automated Setup (2 minutes)
```bash
chmod +x setup-new-project.sh
./setup-new-project.sh my-awesome-api
cd my-awesome-api
npm run dev
```

### Manual Setup (5 minutes)
```bash
cp -r Sinux-Boilerplate My-New-Project
cd My-New-Project
npm install
cp .env.example .env
npm run dev
```

## 📊 Time Savings

| Task | From Scratch | With Sinux |
|------|-------------|------------|
| Setup | 2-3 days | **5 min** |
| First Feature | 4 hours | **10 min** |
| Documentation | 2 days | ✅ Done |
| **Total** | **5-6 days** | **15 min** |

## 🎓 Key Principles

1. **SOLID Principles** - Single Responsibility, Open/Closed, etc.
2. **DRY** - Don't Repeat Yourself
3. **KISS** - Keep It Simple
4. **YAGNI** - You Aren't Gonna Need It
5. **Separation of Concerns** - Each layer has one job
6. **Fail Fast** - Validate early
7. **Consistency** - Follow patterns

## 🛠️ Available Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build TypeScript
npm start                # Run production

# Code Quality
npm run lint             # Check linting
npm run lint:fix         # Fix linting
npm run format           # Format code

# PM2 (Production)
npm run start:pm2        # Start with PM2
npm run logs:pm2         # View logs
npm run restart:pm2      # Restart

# Testing
npm test                 # Run tests
```

## 🎯 Next Steps

### For This Project
1. Read [AGENTS.md](AGENTS.md) - **Most important!**
2. Start building your features
3. Follow the patterns in example code

### For New Projects
1. Read [BOILERPLATE_GUIDE.md](BOILERPLATE_GUIDE.md)
2. Run `./setup-new-project.sh your-project-name`
3. Start building immediately

## 🌟 Why Sinux Boilerplate?

- ✅ **Production-Ready** - Not a toy project
- ✅ **Best Practices** - SOLID, Clean Code, Design Patterns
- ✅ **Well-Documented** - 5,000+ lines of docs
- ✅ **AI-Optimized** - Works great with AI tools
- ✅ **Time-Saving** - 5-6 days → 5 minutes
- ✅ **Scalable** - Grows with your project
- ✅ **Maintainable** - Easy to understand and modify

## 📞 Need Help?

1. Check [AGENTS.md](AGENTS.md) for development guidelines
2. Check [ARCHITECTURE.md](ARCHITECTURE.md) for architecture details
3. Check specific guides for validation, uploads, deployment
4. Review example code for patterns

---

**Happy Coding with Sinux Boilerplate!** 🚀

*Built with ❤️ following Senior Software Engineering principles*
