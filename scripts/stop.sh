#!/bin/bash

# FullTrading - Interactive Stop Script
# This script stops all running development servers

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color
BOLD='\033[1m'

# Clear screen
clear

# Banner
echo -e "${CYAN}${BOLD}"
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║           🛑 FullTrading Server Stop Script 🛑           ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo -e "${NC}"
echo ""

# Find running Vite processes
echo -e "${BLUE}🔍 Searching for running development servers...${NC}"
echo ""

# Find processes
VITE_PIDS=$(pgrep -f "vite" || true)
NODE_DEV_PIDS=$(pgrep -f "npm run dev" || true)

if [ -z "$VITE_PIDS" ] && [ -z "$NODE_DEV_PIDS" ]; then
    echo -e "${GREEN}✅ No running development servers found${NC}"
    echo ""
    exit 0
fi

# Display found processes
echo -e "${YELLOW}Found running processes:${NC}"
echo ""

if [ -n "$VITE_PIDS" ]; then
    echo -e "${CYAN}Vite processes:${NC}"
    ps -p $VITE_PIDS -o pid,command | grep -v "PID"
    echo ""
fi

if [ -n "$NODE_DEV_PIDS" ]; then
    echo -e "${CYAN}Node dev processes:${NC}"
    ps -p $NODE_DEV_PIDS -o pid,command | grep -v "PID"
    echo ""
fi

# Ask for confirmation
echo -e "${YELLOW}${BOLD}⚠️  Do you want to stop all these processes? (y/n)${NC}"
read -r response

if [[ ! "$response" =~ ^[Yy]$ ]]; then
    echo -e "${BLUE}ℹ️  Operation cancelled${NC}"
    exit 0
fi

echo ""
echo -e "${RED}🛑 Stopping processes...${NC}"

# Stop Vite processes
if [ -n "$VITE_PIDS" ]; then
    for pid in $VITE_PIDS; do
        if kill -0 $pid 2>/dev/null; then
            echo -e "   Stopping Vite process (PID: ${pid})..."
            kill $pid 2>/dev/null || true
            sleep 1
            # Force kill if still running
            if kill -0 $pid 2>/dev/null; then
                echo -e "   Force stopping PID ${pid}..."
                kill -9 $pid 2>/dev/null || true
            fi
        fi
    done
fi

# Stop Node dev processes
if [ -n "$NODE_DEV_PIDS" ]; then
    for pid in $NODE_DEV_PIDS; do
        if kill -0 $pid 2>/dev/null; then
            echo -e "   Stopping Node dev process (PID: ${pid})..."
            kill $pid 2>/dev/null || true
            sleep 1
            # Force kill if still running
            if kill -0 $pid 2>/dev/null; then
                echo -e "   Force stopping PID ${pid}..."
                kill -9 $pid 2>/dev/null || true
            fi
        fi
    done
fi

echo ""
echo -e "${GREEN}✅ All development servers stopped successfully${NC}"
echo ""

# Check if port 5173 is still in use
if lsof -Pi :5173 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo -e "${YELLOW}⚠️  Port 5173 is still in use${NC}"
    echo -e "${CYAN}   Do you want to force kill the process using port 5173? (y/n)${NC}"
    read -r port_response
    if [[ "$port_response" =~ ^[Yy]$ ]]; then
        PORT_PID=$(lsof -Pi :5173 -sTCP:LISTEN -t)
        kill -9 $PORT_PID 2>/dev/null || true
        echo -e "${GREEN}✅ Port 5173 freed${NC}"
    fi
fi

echo ""
echo -e "${CYAN}💡 You can start the server again with: ${BOLD}./scripts/start.sh${NC}"
echo ""