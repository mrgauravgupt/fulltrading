#!/bin/bash

# FullTrading - Interactive Startup Script
# This script starts the development server with interactive options

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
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
echo "║           🚀 FullTrading Development Server 🚀           ║"
echo "║                                                           ║"
echo "║         AI-Powered Zerodha Trading Application           ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo -e "${NC}"
echo ""

# Check Node.js version
echo -e "${BLUE}📋 Checking system requirements...${NC}"
NODE_VERSION=$(node -v | cut -d'v' -f2)
REQUIRED_VERSION="20.19.0"

echo -e "   Node.js version: ${YELLOW}v${NODE_VERSION}${NC}"

# Compare versions
if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" != "$REQUIRED_VERSION" ]; then
    echo -e "${RED}⚠️  Warning: Node.js version ${NODE_VERSION} is below recommended ${REQUIRED_VERSION}${NC}"
    echo -e "${YELLOW}   The app may not work correctly. Please upgrade Node.js.${NC}"
    echo ""
    echo -e "${CYAN}   Do you want to continue anyway? (y/n)${NC}"
    read -r response
    if [[ ! "$response" =~ ^[Yy]$ ]]; then
        echo -e "${RED}❌ Startup cancelled.${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✅ Node.js version is compatible${NC}"
fi

echo ""

# Check if node_modules exists
if [ ! -d "$PROJECT_ROOT/node_modules" ]; then
    echo -e "${YELLOW}📦 Dependencies not installed. Installing now...${NC}"
    cd "$PROJECT_ROOT"
    npm install
    echo -e "${GREEN}✅ Dependencies installed successfully${NC}"
    echo ""
fi

# Check if .env file exists
if [ ! -f "$PROJECT_ROOT/.env" ]; then
    echo -e "${YELLOW}⚠️  .env file not found!${NC}"
    echo -e "${CYAN}   Would you like to create one from .env.example? (y/n)${NC}"
    read -r response
    if [[ "$response" =~ ^[Yy]$ ]]; then
        cp "$PROJECT_ROOT/.env.example" "$PROJECT_ROOT/.env"
        echo -e "${GREEN}✅ .env file created${NC}"
        echo -e "${YELLOW}   Please edit .env and add your Zerodha API credentials${NC}"
        echo ""
        echo -e "${CYAN}   Do you want to edit it now? (y/n)${NC}"
        read -r edit_response
        if [[ "$edit_response" =~ ^[Yy]$ ]]; then
            ${EDITOR:-nano} "$PROJECT_ROOT/.env"
        fi
    else
        echo -e "${YELLOW}   Continuing without .env file...${NC}"
    fi
    echo ""
fi

# Run TypeScript type check
echo -e "${BLUE}🔍 Running TypeScript type check...${NC}"
cd "$PROJECT_ROOT"
if npx tsc --noEmit; then
    echo -e "${GREEN}✅ TypeScript compilation successful${NC}"
else
    echo -e "${RED}❌ TypeScript compilation failed${NC}"
    echo -e "${YELLOW}   Do you want to continue anyway? (y/n)${NC}"
    read -r response
    if [[ ! "$response" =~ ^[Yy]$ ]]; then
        echo -e "${RED}❌ Startup cancelled.${NC}"
        exit 1
    fi
fi

echo ""

# Display startup options
echo -e "${MAGENTA}${BOLD}🎯 Startup Options:${NC}"
echo ""
echo -e "  ${GREEN}1)${NC} Start development server (default)"
echo -e "  ${GREEN}2)${NC} Start with network access (accessible from other devices)"
echo -e "  ${GREEN}3)${NC} Start and open browser automatically"
echo -e "  ${GREEN}4)${NC} Run type check only (no server)"
echo -e "  ${GREEN}5)${NC} View project information"
echo -e "  ${GREEN}6)${NC} Exit"
echo ""
echo -e "${CYAN}Select an option (1-6) [default: 1]: ${NC}"
read -r option

case $option in
    2)
        echo ""
        echo -e "${GREEN}🚀 Starting development server with network access...${NC}"
        echo -e "${YELLOW}   Server will be accessible from other devices on your network${NC}"
        echo ""
        cd "$PROJECT_ROOT"
        npm run dev -- --host
        ;;
    3)
        echo ""
        echo -e "${GREEN}🚀 Starting development server and opening browser...${NC}"
        echo ""
        cd "$PROJECT_ROOT"
        npm run dev -- --open
        ;;
    4)
        echo ""
        echo -e "${BLUE}🔍 Running type check...${NC}"
        cd "$PROJECT_ROOT"
        npx tsc --noEmit --watch
        ;;
    5)
        echo ""
        echo -e "${CYAN}${BOLD}📊 Project Information:${NC}"
        echo ""
        echo -e "  ${BOLD}Project Name:${NC} FullTrading"
        echo -e "  ${BOLD}Description:${NC} AI-Powered Zerodha Trading Application"
        echo -e "  ${BOLD}Version:${NC} 0.1.0 (Phase 1 - In Development)"
        echo -e "  ${BOLD}Framework:${NC} React 19 + TypeScript + Vite"
        echo -e "  ${BOLD}UI Library:${NC} Material-UI v5"
        echo -e "  ${BOLD}State Management:${NC} Redux Toolkit"
        echo ""
        echo -e "  ${BOLD}Repository:${NC} https://github.com/mrgauravgupt/fulltrading"
        echo -e "  ${BOLD}Documentation:${NC} See docs/ folder"
        echo ""
        echo -e "${CYAN}Press Enter to return to menu...${NC}"
        read -r
        exec "$0"
        ;;
    6)
        echo ""
        echo -e "${YELLOW}👋 Goodbye!${NC}"
        exit 0
        ;;
    *)
        echo ""
        echo -e "${GREEN}🚀 Starting development server...${NC}"
        echo ""
        echo -e "${CYAN}${BOLD}📍 Server Information:${NC}"
        echo -e "   ${BOLD}Local:${NC}   http://localhost:5173"
        echo -e "   ${BOLD}Network:${NC} Use option 2 for network access"
        echo ""
        echo -e "${YELLOW}💡 Tips:${NC}"
        echo -e "   • Press ${BOLD}Ctrl+C${NC} to stop the server"
        echo -e "   • Use ${BOLD}./scripts/stop.sh${NC} to stop all instances"
        echo -e "   • Edit files and see changes instantly (Hot Module Replacement)"
        echo ""
        echo -e "${GREEN}${BOLD}Starting in 3 seconds...${NC}"
        sleep 1
        echo -e "${GREEN}2...${NC}"
        sleep 1
        echo -e "${GREEN}1...${NC}"
        sleep 1
        echo ""
        cd "$PROJECT_ROOT"
        npm run dev
        ;;
esac