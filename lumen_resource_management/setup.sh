#!/bin/bash

# Lumen Resource Management Setup Script
# This script sets up both backend and frontend for local development

set -e

echo "🚀 Setting up Lumen Resource Management..."

# Check if we're in the right directory
if [ ! -f "setup.sh" ]; then
    echo "❌ Please run this script from the project root directory"
    exit 1
fi

# Check if we're in an empty directory or create the project structure
if [ ! -d "backend" ] && [ ! -d "frontend" ]; then
    echo "📁 Creating project directory structure..."
    mkdir -p backend frontend
else
    echo "📁 Project structure already exists, continuing..."
fi

# Check for required tools
echo "🔍 Checking for required tools..."

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed"
    exit 1
fi

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed"
    exit 1
fi

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is required but not installed"
    exit 1
fi

echo "✅ All required tools are available"

# Backend Setup
echo "🐍 Setting up Django backend..."

# Create virtual environment
if [ ! -d "backend/venv" ]; then
    echo "Creating Python virtual environment..."
    cd backend
    python3 -m venv venv
    source venv/bin/activate
    cd ..
else
    echo "Virtual environment already exists, activating..."
    cd backend
    source venv/bin/activate
    cd ..
fi

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
cd ..

# Create .env file if it doesn't exist
if [ ! -f "backend/.env" ]; then
    echo "Creating .env file..."
    cat > backend/.env << EOF
DEBUG=True
SECRET_KEY=django-insecure-change-me-in-production-$(date +%s)
DATABASE_NAME=lumen_resource_management
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
ALLOWED_HOSTS=localhost,127.0.0.1
EOF
    echo "⚠️  Please update backend/.env with your PostgreSQL credentials if needed"
fi

# Check if PostgreSQL is running
echo "🔍 Checking PostgreSQL connection..."
if command -v psql &> /dev/null; then
    if psql -h localhost -U postgres -d postgres -c '\q' 2>/dev/null; then
        echo "✅ PostgreSQL is running and accessible"
    else
        echo "⚠️  PostgreSQL might not be running or accessible"
        echo "   Please ensure PostgreSQL is running and accessible with user 'postgres'"
    fi
else
    echo "⚠️  psql command not found. Please ensure PostgreSQL is installed and running"
fi

# Run migrations
echo "Running Django migrations..."
cd backend
source venv/bin/activate
python manage.py makemigrations
python manage.py migrate
cd ..

# Seed the database
echo "Seeding database with sample data..."
cd backend
source venv/bin/activate
python manage.py seed_data
cd ..

# Frontend Setup
echo "⚛️  Setting up React frontend..."

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Make sure PostgreSQL is running on your system"
echo "2. Update backend/.env with your PostgreSQL credentials if needed"
echo "3. Start the backend server:"
echo "   cd backend && source venv/bin/activate && python manage.py runserver"
echo "4. Start the frontend server (in a new terminal):"
echo "   cd frontend && npm run dev"
echo ""
echo "🌐 The application will be available at:"
echo "   Frontend: http://localhost:5173"
echo "   Backend API: http://localhost:8000"
echo "   Django Admin: http://localhost:8000/admin/"
echo ""
echo "🗄️  Database credentials (update in backend/.env if needed):"
echo "   Database: lumen_resource_management"
echo "   User: postgres"
echo "   Password: postgres"
echo "   Host: localhost"
echo "   Port: 5432"
echo ""
echo "🐳 Alternative: Use Docker Compose:"
echo "   docker-compose up"
echo ""
echo "📚 For more information, see README.md"