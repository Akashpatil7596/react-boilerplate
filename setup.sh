#!/bin/bash

# React Auth Project - Quick Start Script

echo "🚀 Setting up React Auth Project..."
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js first."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env file
if [ ! -f .env ]; then
    echo "🔧 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "🎯 Demo Credentials:"
echo "   Email: demo@example.com"
echo "   Password: password123"
echo ""
echo "🏃 To start the development server, run:"
echo "   npm run dev"
echo ""
echo "📚 Check SETUP_GUIDE.md for detailed instructions"
echo ""
