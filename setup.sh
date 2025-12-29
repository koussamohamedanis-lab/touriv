#!/bin/bash

# Travel Booking Application - Quick Start Guide

echo "🚀 Travel Booking Application Setup"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Installation complete!"
echo ""
echo "🎨 Project Structure Created:"
echo "  ├── src/components/UI/          - Reusable UI components"
echo "  ├── src/components/Layout/      - Header & Footer"
echo "  ├── src/components/Travel/      - Flight & Hotel components"
echo "  ├── src/pages/                  - Home, Flights, Checkout pages"
echo "  ├── src/api/                    - API integration"
echo "  ├── src/hooks/                  - Custom React hooks"
echo "  ├── src/contexts/               - Global state management"
echo "  └── src/utils/                  - Utility functions"
echo ""

echo "🚀 Starting Development Server..."
echo "   URL: http://localhost:5173"
echo ""
npm run dev
