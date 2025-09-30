# 🛠️ FullTrading Scripts

This directory contains interactive shell scripts for managing the FullTrading development environment.

## 📜 Available Scripts

### 🚀 start.sh - Interactive Startup Script

Starts the development server with interactive options.

**Usage:**
```bash
./scripts/start.sh
# or
npm start
```

**Features:**
- ✅ System requirements check (Node.js version)
- ✅ Automatic dependency installation if needed
- ✅ .env file creation wizard
- ✅ TypeScript type checking before start
- ✅ Multiple startup modes:
  1. Standard development server
  2. Network access mode (accessible from other devices)
  3. Auto-open browser mode
  4. Type check only mode
  5. Project information display

**Interactive Menu:**
```
🎯 Startup Options:

  1) Start development server (default)
  2) Start with network access (accessible from other devices)
  3) Start and open browser automatically
  4) Run type check only (no server)
  5) View project information
  6) Exit
```

---

### 🛑 stop.sh - Interactive Stop Script

Stops all running development servers.

**Usage:**
```bash
./scripts/stop.sh
# or
npm stop
```

**Features:**
- ✅ Finds all running Vite and Node dev processes
- ✅ Displays process information before stopping
- ✅ Asks for confirmation before killing processes
- ✅ Graceful shutdown with fallback to force kill
- ✅ Checks and frees port 5173 if needed

**What it does:**
1. Searches for running Vite and npm dev processes
2. Shows you what's running
3. Asks for confirmation
4. Stops processes gracefully
5. Force kills if necessary
6. Frees up port 5173

---

### 🏥 check.sh - Health Check Script

Performs a comprehensive health check of the project.

**Usage:**
```bash
./scripts/check.sh
# or
npm run check
```

**What it checks:**
1. ✅ **Node.js Version** - Verifies Node.js is installed and version is adequate
2. ✅ **npm Version** - Checks npm installation
3. ✅ **Git Status** - Repository status and uncommitted changes
4. ✅ **Dependencies** - node_modules existence and package count
5. ✅ **Environment Configuration** - .env file and API key setup
6. ✅ **TypeScript Compilation** - Runs type check
7. ✅ **Project Structure** - Verifies all required directories exist
8. ✅ **Documentation** - Checks for required documentation files
9. ✅ **Running Processes** - Shows if dev server is running

**Output Example:**
```
╔═══════════════════════════════════════════════════════════╗
║           🏥 FullTrading Health Check 🏥                 ║
╚═══════════════════════════════════════════════════════════╝

1. Node.js Version
   ✅ Node.js installed: v20.11.0
   ✅ Version is compatible

2. npm Version
   ✅ npm installed: v10.2.4

...

Summary:
✅ Project is healthy and ready for development!
```

---

## 🎨 Script Features

### Color-Coded Output
All scripts use color-coded output for better readability:
- 🔵 **Blue** - Information and section headers
- 🟢 **Green** - Success messages
- 🟡 **Yellow** - Warnings
- 🔴 **Red** - Errors
- 🟣 **Cyan** - Interactive prompts

### Interactive Prompts
Scripts ask for confirmation before:
- Continuing with incompatible Node.js version
- Creating .env file
- Stopping running processes
- Force killing processes

### Error Handling
- Graceful error handling with helpful messages
- Fallback options when things go wrong
- Clear instructions on how to fix issues

---

## 📋 Quick Reference

### Common Commands

```bash
# Start development server
npm start
# or
./scripts/start.sh

# Stop all servers
npm stop
# or
./scripts/stop.sh

# Check project health
npm run check
# or
./scripts/check.sh

# Type check only
npm run typecheck

# Type check with watch mode
npm run typecheck:watch
```

---

## 🔧 Troubleshooting

### Script Permission Denied

If you get a "Permission denied" error:

```bash
chmod +x scripts/*.sh
```

### Node.js Version Warning

If you see a Node.js version warning:

1. **Recommended**: Upgrade Node.js to 20.19+ or 22.12+
   ```bash
   # Using nvm (recommended)
   nvm install 20
   nvm use 20
   
   # Or download from nodejs.org
   ```

2. **Alternative**: Continue with current version (may have issues)
   - The scripts will ask for confirmation
   - Development may work but with warnings

### Port Already in Use

If port 5173 is already in use:

1. Run the stop script:
   ```bash
   npm stop
   ```

2. If that doesn't work, manually kill the process:
   ```bash
   lsof -ti:5173 | xargs kill -9
   ```

### .env File Missing

If you see ".env file not found":

1. Run the start script - it will offer to create one:
   ```bash
   npm start
   ```

2. Or manually create it:
   ```bash
   cp .env.example .env
   ```

3. Edit .env and add your Zerodha API credentials:
   ```bash
   nano .env
   # or use your preferred editor
   ```

---

## 🎯 Best Practices

1. **Always use the start script** instead of `npm run dev` directly
   - It performs health checks
   - Ensures .env is configured
   - Runs type checking

2. **Use the stop script** to cleanly shut down servers
   - Prevents orphaned processes
   - Frees up ports properly

3. **Run health check regularly**
   - Before starting work
   - After pulling changes
   - When encountering issues

4. **Keep Node.js updated**
   - Use Node.js 20.19+ or 22.12+
   - Update regularly for security and performance

---

## 📝 Script Maintenance

### Adding New Scripts

1. Create the script in `scripts/` directory
2. Make it executable: `chmod +x scripts/your-script.sh`
3. Add npm script in `package.json`:
   ```json
   "scripts": {
     "your-command": "./scripts/your-script.sh"
   }
   ```
4. Document it in this README

### Script Template

```bash
#!/bin/bash
set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'
BOLD='\033[1m'

# Project root
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Your script logic here
```

---

## 🤝 Contributing

When modifying scripts:
1. Test thoroughly on macOS (primary platform)
2. Ensure error handling is robust
3. Add helpful error messages
4. Update this README
5. Follow the existing color scheme and formatting

---

## 📚 Related Documentation

- [Main README](../README.md) - Project overview
- [CONTRIBUTING.md](../CONTRIBUTING.md) - Contribution guidelines
- [PROGRESS.md](../PROGRESS.md) - Implementation progress
- [.env.example](../.env.example) - Environment configuration template

---

**Last Updated**: January 30, 2025  
**Maintained by**: FullTrading Development Team