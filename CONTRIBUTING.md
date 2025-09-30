# Contributing to FullTrading

Thank you for your interest in contributing to FullTrading! This document provides guidelines and instructions for contributing.

## 🎯 Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Follow the project's coding standards

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+
- Git
- Zerodha Kite Connect account (for testing)

### Setup Development Environment

```bash
# Fork and clone the repository
git clone git@github.com:YOUR_USERNAME/fulltrading.git
cd fulltrading

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Add your Zerodha API credentials

# Start development server
npm run dev
```

## 📝 Development Workflow

### 1. Create a Branch

```bash
# Create a new branch for your feature/fix
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### Branch Naming Convention
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Adding tests
- `chore/` - Maintenance tasks

### 2. Make Your Changes

- Follow the existing code style
- Write clean, readable code
- Add comments for complex logic
- Update documentation if needed

### 3. Test Your Changes

```bash
# Run linter
npm run lint

# Run tests
npm test

# Test the build
npm run build
```

### 4. Commit Your Changes

We follow conventional commits:

```bash
git commit -m "feat: add new feature"
git commit -m "fix: resolve bug in component"
git commit -m "docs: update README"
git commit -m "refactor: improve code structure"
```

**Commit Message Format:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

### 5. Push and Create Pull Request

```bash
# Push your branch
git push origin feature/your-feature-name

# Create a Pull Request on GitHub
```

## 🎨 Coding Standards

### TypeScript
- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` type when possible
- Use meaningful variable names

### React Components
- Use functional components with hooks
- Follow React best practices
- Keep components small and focused
- Use proper prop types

### File Structure
```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── dashboard/      # Dashboard components
│   ├── market/         # Market data components
│   └── common/         # Shared components
├── services/           # API services
├── store/              # Redux store
├── types/              # TypeScript types
├── utils/              # Utility functions
└── hooks/              # Custom React hooks
```

### Naming Conventions
- **Components**: PascalCase (e.g., `LoginPage.tsx`)
- **Files**: camelCase (e.g., `authService.ts`)
- **Functions**: camelCase (e.g., `fetchMarketData`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- **Interfaces/Types**: PascalCase with `I` prefix for interfaces (e.g., `IUser`)

### Code Style
- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Add trailing commas in objects/arrays
- Maximum line length: 100 characters

## 🧪 Testing Guidelines

- Write tests for new features
- Ensure existing tests pass
- Test edge cases
- Test with real Zerodha API when possible

## 📚 Documentation

- Update README.md if needed
- Add JSDoc comments for functions
- Update relevant documentation in `docs/`
- Include code examples for new features

## 🐛 Reporting Bugs

### Before Submitting
- Check if the bug has already been reported
- Verify it's reproducible
- Collect relevant information

### Bug Report Template
```markdown
**Description:**
Clear description of the bug

**Steps to Reproduce:**
1. Step 1
2. Step 2
3. Step 3

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happens

**Environment:**
- OS: [e.g., macOS 14.0]
- Node.js version: [e.g., 20.11.0]
- Browser: [e.g., Chrome 120]

**Screenshots:**
If applicable

**Additional Context:**
Any other relevant information
```

## 💡 Feature Requests

### Feature Request Template
```markdown
**Feature Description:**
Clear description of the feature

**Use Case:**
Why is this feature needed?

**Proposed Solution:**
How should it work?

**Alternatives Considered:**
Other approaches you've thought about

**Additional Context:**
Any other relevant information
```

## 🔍 Code Review Process

1. **Automated Checks**: All PRs must pass automated checks
2. **Code Review**: At least one maintainer review required
3. **Testing**: Verify changes work as expected
4. **Documentation**: Ensure documentation is updated
5. **Merge**: Maintainer will merge approved PRs

## ⚠️ Important Guidelines

### Critical Requirements
1. **No Mock Data**: All data must come from Zerodha API
   - If data unavailable, display "N/A"
   - Never use hardcoded/dummy data

2. **OAuth URL Monitoring**: Follow the documented approach
   - Monitor URL navigation changes
   - Extract request token from URL
   - Handle redirect URI mismatch

3. **Frontend-Only (Phase 1)**: No backend dependencies
   - Direct Zerodha API integration
   - Use localStorage for tokens
   - Backend comes in Phase 2+

### Security
- Never commit API keys or secrets
- Use environment variables
- Follow security best practices
- Report security issues privately

## 📞 Getting Help

- 📖 Check the [documentation](./docs/)
- 🐛 Open an [issue](https://github.com/mrgauravgupt/fulltrading/issues)
- 💬 Ask questions in discussions

## 🙏 Thank You!

Your contributions make this project better for everyone. We appreciate your time and effort!

---

**Happy Coding! 🚀**