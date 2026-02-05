#!/bin/bash

# ============================================================
# Movie Ticket Booking App - Setup & Start Script
# ============================================================
# This script handles everything:
#   1. Checks/switches Node.js version
#   2. Installs/starts MongoDB
#   3. Installs server dependencies + sets up .env
#   4. Installs client dependencies
#   5. Starts backend (Express) and frontend (Vite) servers
#
# Usage:
#   chmod +x start.sh
#   ./start.sh
#
# Press Ctrl+C to stop all services.
# ============================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"

echo -e "${BLUE}============================================================${NC}"
echo -e "${BLUE}   Movie Ticket Booking App - Setup & Start                 ${NC}"
echo -e "${BLUE}============================================================${NC}"
echo ""

# -----------------------------------------------------------
# 1. Check Node.js version
# -----------------------------------------------------------
echo -e "${YELLOW}[1/6] Checking Node.js version...${NC}"
NODE_VERSION=$(node -v 2>/dev/null || echo "none")
if [ "$NODE_VERSION" = "none" ]; then
    echo -e "${RED}Error: Node.js is not installed.${NC}"
    echo "Please install Node.js >= 20 from https://nodejs.org/"
    exit 1
fi

NODE_MAJOR=$(echo "$NODE_VERSION" | sed 's/v//' | cut -d. -f1)
if [ "$NODE_MAJOR" -lt 20 ]; then
    echo -e "${YELLOW}Warning: Node.js $NODE_VERSION detected. Version 20+ is required.${NC}"
    # Try to switch via nvm if available
    if command -v nvm &>/dev/null || [ -s "$HOME/.nvm/nvm.sh" ]; then
        echo -e "${YELLOW}Attempting to switch via nvm...${NC}"
        export NVM_DIR="$HOME/.nvm"
        [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
        if nvm use 22 2>/dev/null; then
            echo -e "${GREEN}Switched to Node $(node -v)${NC}"
        elif nvm use 20 2>/dev/null; then
            echo -e "${GREEN}Switched to Node $(node -v)${NC}"
        else
            echo -e "${RED}Could not switch Node version. Please install Node 20+ manually.${NC}"
            exit 1
        fi
    else
        echo -e "${RED}nvm not found. Please upgrade Node.js to version 20+ manually.${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}Node.js $NODE_VERSION ✓${NC}"
fi
echo ""

# -----------------------------------------------------------
# 2. Check and start MongoDB
# -----------------------------------------------------------
echo -e "${YELLOW}[2/6] Checking MongoDB...${NC}"

# Check if .env uses localhost MongoDB (not Atlas)
USES_LOCAL_MONGO=false
if [ -f "$PROJECT_ROOT/server/.env" ]; then
    if grep -q "localhost:27017\|127.0.0.1:27017" "$PROJECT_ROOT/server/.env" 2>/dev/null; then
        USES_LOCAL_MONGO=true
    fi
elif [ -f "$PROJECT_ROOT/server/.env.example" ]; then
    # No .env yet, will be created from example which defaults to localhost
    USES_LOCAL_MONGO=true
fi

if [ "$USES_LOCAL_MONGO" = true ]; then
    # Check if MongoDB is already running
    if mongosh --eval "db.runCommand({ ping: 1 })" --quiet 2>/dev/null | grep -q '"ok" : 1\|"ok":1\|ok: 1'; then
        echo -e "${GREEN}MongoDB is running ✓${NC}"
    elif mongod --version &>/dev/null; then
        # MongoDB is installed but not running — start it
        echo -e "${YELLOW}MongoDB is installed but not running. Starting...${NC}"
        if brew services start mongodb-community 2>/dev/null; then
            echo -e "${GREEN}MongoDB started via brew services ✓${NC}"
            sleep 2
        elif brew services start mongodb/brew/mongodb-community 2>/dev/null; then
            echo -e "${GREEN}MongoDB started via brew services ✓${NC}"
            sleep 2
        else
            echo -e "${YELLOW}Could not start via brew. Trying mongod directly...${NC}"
            mkdir -p /tmp/mongodb-data
            mongod --dbpath /tmp/mongodb-data --fork --logpath /tmp/mongodb.log 2>/dev/null
            if [ $? -eq 0 ]; then
                echo -e "${GREEN}MongoDB started (data: /tmp/mongodb-data) ✓${NC}"
                sleep 2
            else
                echo -e "${RED}Could not start MongoDB. Please start it manually:${NC}"
                echo -e "   brew services start mongodb-community"
                echo -e "   OR update MONGO_DB_URL in server/.env to use MongoDB Atlas"
                exit 1
            fi
        fi
    else
        # MongoDB is not installed — install it
        echo -e "${YELLOW}MongoDB is not installed. Installing via Homebrew...${NC}"
        if command -v brew &>/dev/null; then
            brew tap mongodb/brew 2>/dev/null
            brew install mongodb-community 2>/dev/null
            if [ $? -eq 0 ]; then
                echo -e "${GREEN}MongoDB installed ✓${NC}"
                brew services start mongodb-community 2>/dev/null
                echo -e "${GREEN}MongoDB started ✓${NC}"
                sleep 2
            else
                echo -e "${RED}Failed to install MongoDB.${NC}"
                echo -e "${YELLOW}Alternative: Use MongoDB Atlas (free cloud database):${NC}"
                echo -e "   1. Sign up at https://www.mongodb.com/atlas"
                echo -e "   2. Create a free cluster"
                echo -e "   3. Update MONGO_DB_URL in server/.env with the connection string"
                exit 1
            fi
        else
            echo -e "${RED}Homebrew not found. Cannot install MongoDB automatically.${NC}"
            echo -e "   Install Homebrew: /bin/bash -c \"\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
            echo -e "   Then run this script again."
            exit 1
        fi
    fi
else
    echo -e "${GREEN}Using remote MongoDB (Atlas) — skipping local check ✓${NC}"
fi
echo ""

# -----------------------------------------------------------
# 3. Install server dependencies + setup .env
# -----------------------------------------------------------
echo -e "${YELLOW}[3/6] Installing server dependencies...${NC}"
cd "$PROJECT_ROOT/server"
npm install --silent
echo -e "${GREEN}Server dependencies installed ✓${NC}"
echo ""

echo -e "${YELLOW}[4/6] Checking server environment configuration...${NC}"
if [ ! -f "$PROJECT_ROOT/server/.env" ]; then
    if [ -f "$PROJECT_ROOT/server/.env.example" ]; then
        cp "$PROJECT_ROOT/server/.env.example" "$PROJECT_ROOT/server/.env"
        echo -e "${YELLOW}Created server/.env from .env.example${NC}"
        echo -e "${YELLOW}⚠  Please edit server/.env with your actual values:${NC}"
        echo -e "   - MONGO_DB_URL        (MongoDB connection string)"
        echo -e "   - JWT_SECRET          (any random string)"
        echo -e "   - RAZORPAY_KEY_ID     (from Razorpay dashboard)"
        echo -e "   - RAZORPAY_KEY_SECRET (from Razorpay dashboard)"
        echo ""
    else
        echo -e "${RED}Warning: No .env or .env.example found in server/${NC}"
    fi
else
    echo -e "${GREEN}server/.env exists ✓${NC}"
fi
echo ""

# -----------------------------------------------------------
# 4. Install client dependencies
# -----------------------------------------------------------
echo -e "${YELLOW}[5/6] Installing client dependencies...${NC}"
cd "$PROJECT_ROOT/client"
npm install --silent
echo -e "${GREEN}Client dependencies installed ✓${NC}"
echo ""

# -----------------------------------------------------------
# 5. Start both servers
# -----------------------------------------------------------
echo -e "${YELLOW}[6/6] Starting servers...${NC}"
echo ""

# Trap to kill background processes on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}Shutting down servers...${NC}"
    kill $SERVER_PID $CLIENT_PID 2>/dev/null
    wait $SERVER_PID $CLIENT_PID 2>/dev/null
    echo -e "${GREEN}Servers stopped.${NC}"
    exit 0
}
trap cleanup SIGINT SIGTERM

# Start backend server
cd "$PROJECT_ROOT/server"
echo -e "${BLUE}Starting backend server (Express on port 8001)...${NC}"
node index.js &
SERVER_PID=$!

# Give the server a moment to start
sleep 2

# Start frontend dev server
cd "$PROJECT_ROOT/client"
echo -e "${BLUE}Starting frontend dev server (Vite on port 5173)...${NC}"
npx vite --host &
CLIENT_PID=$!

# Wait a moment for Vite to start
sleep 3

echo ""
echo -e "${GREEN}============================================================${NC}"
echo -e "${GREEN}   All services are running!                                ${NC}"
echo -e "${GREEN}============================================================${NC}"
echo ""
echo -e "   Frontend:  ${BLUE}http://localhost:5173${NC}"
echo -e "   Backend:   ${BLUE}http://localhost:8001${NC}"
echo -e "   MongoDB:   ${BLUE}localhost:27017${NC}"
echo ""
echo -e "${YELLOW}   Default Login Accounts:${NC}"
echo -e "   ┌──────────┬─────────────────────┬─────────────┐"
echo -e "   │ Role     │ Email               │ Password    │"
echo -e "   ├──────────┼─────────────────────┼─────────────┤"
echo -e "   │ Admin    │ admin@movie.com     │ admin123    │"
echo -e "   │ User     │ user@movie.com      │ user123     │"
echo -e "   │ Partner  │ partner@movie.com   │ partner123  │"
echo -e "   └──────────┴─────────────────────┴─────────────┘"
echo ""
echo -e "   Press ${RED}Ctrl+C${NC} to stop all services."
echo ""

# Wait for either process to exit
wait $SERVER_PID $CLIENT_PID
