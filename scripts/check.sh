#!/bin/bash

# FullTrading - Health Check Script
# This script checks the project health and dependencies

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color
BOLD='\033[1m'

# Project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Clear screen
clear

# Banner
echo -e "${CYAN}${BOLD}"
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║           🏥 FullTrading Health Check 🏥                 ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo -e "${NC}"
echo ""

# Check Node.js
echo -e "${BLUE}${BOLD}1. Node.js Version${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "   ${GREEN}✅ Node.js installed: ${NODE_VERSION}${NC}"
    
    # Check if version is adequate
    NODE_MAJOR=$(echo $NODE_VERSION | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_MAJOR" -ge 20 ]; then
        echo -e "   ${GREEN}✅ Version is compatible${NC}"
    else
        echo -e "   ${YELLOW}⚠️  Version is below recommended (20.19+)${NC}"
    fi
else
    echo -e "   ${RED}❌ Node.js not found${NC}"
fi
echo ""

# Check npm
echo -e "${BLUE}${BOLD}2. npm Version${NC}"
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "   ${GREEN}✅ npm installed: v${NPM_VERSION}${NC}"
else
    echo -e "   ${RED}❌ npm not found${NC}"
fi
echo ""

# Check Git
echo -e "${BLUE}${BOLD}3. Git Status${NC}"
if command -v git &> /dev/null; then
    GIT_VERSION=$(git --version)
    echo -e "   ${GREEN}✅ Git installed: ${GIT_VERSION}${NC}"
    
    cd "$PROJECT_ROOT"
    if [ -d .git ]; then
        BRANCH=$(git branch --show-current)
        echo -e "   ${GREEN}✅ Git repository initialized${NC}"
        echo -e "   ${CYAN}   Current branch: ${BRANCH}${NC}"
        
        # Check for uncommitted changes
        if [ -n "$(git status --porcelain)" ]; then
            echo -e "   ${YELLOW}⚠️  You have uncommitted changes${NC}"
        else
            echo -e "   ${GREEN}✅ Working directory clean${NC}"
        fi
    else
        echo -e "   ${RED}❌ Not a git repository${NC}"
    fi
else
    echo -e "   ${RED}❌ Git not found${NC}"
fi
echo ""

# Check dependencies
echo -e "${BLUE}${BOLD}4. Dependencies${NC}"
cd "$PROJECT_ROOT"
if [ -d "node_modules" ]; then
    echo -e "   ${GREEN}✅ node_modules exists${NC}"
    
    # Count packages
    PACKAGE_COUNT=$(ls -1 node_modules | wc -l | xargs)
    echo -e "   ${CYAN}   Installed packages: ${PACKAGE_COUNT}${NC}"
else
    echo -e "   ${RED}❌ node_modules not found${NC}"
    echo -e "   ${YELLOW}   Run: npm install${NC}"
fi
echo ""

# Check environment file
echo -e "${BLUE}${BOLD}5. Environment Configuration${NC}"
if [ -f "$PROJECT_ROOT/.env" ]; then
    echo -e "   ${GREEN}✅ .env file exists${NC}"
    
    # Check if API key is set
    if grep -q "VITE_ZERODHA_API_KEY=your_api_key_here" "$PROJECT_ROOT/.env"; then
        echo -e "   ${YELLOW}⚠️  API key not configured (still using placeholder)${NC}"
    else
        echo -e "   ${GREEN}✅ API key appears to be configured${NC}"
    fi
else
    echo -e "   ${YELLOW}⚠️  .env file not found${NC}"
    if [ -f "$PROJECT_ROOT/.env.example" ]; then
        echo -e "   ${CYAN}   Template available: .env.example${NC}"
        echo -e "   ${CYAN}   Run: cp .env.example .env${NC}"
    fi
fi
echo ""

# Check TypeScript
echo -e "${BLUE}${BOLD}6. TypeScript Compilation${NC}"
cd "$PROJECT_ROOT"
if npx tsc --noEmit 2>/dev/null; then
    echo -e "   ${GREEN}✅ TypeScript compilation successful${NC}"
else
    echo -e "   ${RED}❌ TypeScript compilation failed${NC}"
    echo -e "   ${YELLOW}   Run: npx tsc --noEmit for details${NC}"
fi
echo ""

# Check project structure
echo -e "${BLUE}${BOLD}7. Project Structure${NC}"
REQUIRED_DIRS=("src" "src/components" "src/store" "src/types" "src/utils" "docs")
ALL_DIRS_EXIST=true

for dir in "${REQUIRED_DIRS[@]}"; do
    if [ -d "$PROJECT_ROOT/$dir" ]; then
        echo -e "   ${GREEN}✅ $dir/${NC}"
    else
        echo -e "   ${RED}❌ $dir/ missing${NC}"
        ALL_DIRS_EXIST=false
    fi
done
echo ""

# Check documentation
echo -e "${BLUE}${BOLD}8. Documentation${NC}"
DOC_FILES=("README.md" "PROGRESS.md" "CHANGELOG.md" "CONTRIBUTING.md")
for doc in "${DOC_FILES[@]}"; do
    if [ -f "$PROJECT_ROOT/$doc" ]; then
        echo -e "   ${GREEN}✅ $doc${NC}"
    else
        echo -e "   ${YELLOW}⚠️  $doc missing${NC}"
    fi
done
echo ""

# Check running processes
echo -e "${BLUE}${BOLD}9. Running Processes${NC}"
if pgrep -f "vite" > /dev/null; then
    echo -e "   ${GREEN}✅ Development server is running${NC}"
    VITE_PIDS=$(pgrep -f "vite")
    echo -e "   ${CYAN}   PIDs: ${VITE_PIDS}${NC}"
else
    echo -e "   ${YELLOW}⚠️  Development server is not running${NC}"
fi
echo ""

# Summary
echo -e "${CYAN}${BOLD}═══════════════════════════════════════════════════════════${NC}"
echo -e "${CYAN}${BOLD}                        Summary                            ${NC}"
echo -e "${CYAN}${BOLD}═══════════════════════════════════════════════════════════${NC}"
echo ""

if [ "$NODE_MAJOR" -ge 20 ] && [ -d "$PROJECT_ROOT/node_modules" ] && [ -f "$PROJECT_ROOT/.env" ]; then
    echo -e "${GREEN}${BOLD}✅ Project is healthy and ready for development!${NC}"
    echo ""
    echo -e "${CYAN}💡 Quick commands:${NC}"
    echo -e "   ${BOLD}Start server:${NC}  ./scripts/start.sh"
    echo -e "   ${BOLD}Stop server:${NC}   ./scripts/stop.sh"
    echo -e "   ${BOLD}Run tests:${NC}     npm test"
else
    echo -e "${YELLOW}${BOLD}⚠️  Some issues need attention${NC}"
    echo ""
    echo -e "${CYAN}💡 Recommended actions:${NC}"
    
    if [ "$NODE_MAJOR" -lt 20 ]; then
        echo -e "   • Upgrade Node.js to version 20.19+ or 22.12+"
    fi
    
    if [ ! -d "$PROJECT_ROOT/node_modules" ]; then
        echo -e "   • Run: npm install"
    fi
    
    if [ ! -f "$PROJECT_ROOT/.env" ]; then
        echo -e "   • Create .env file: cp .env.example .env"
        echo -e "   • Add your Zerodha API credentials"
    fi
fi

echo ""