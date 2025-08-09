#!/usr/bin/env python3
"""
Startup script for RadarHire AI Backend
Handles environment setup and server startup
"""

import os
import sys
import subprocess
from pathlib import Path

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        print(f"   Current version: {sys.version}")
        return False
    print(f"✅ Python version: {sys.version.split()[0]}")
    return True

def check_dependencies():
    """Check if required packages are installed"""
    required_packages = [
        'flask',
        'flask_cors',
        'google.generativeai',
        'python-dotenv',
        'pdfplumber',
        'docx'
    ]
    
    missing_packages = []
    
    for package in required_packages:
        try:
            __import__(package.replace('-', '_'))
            print(f"✅ {package}")
        except ImportError:
            missing_packages.append(package)
            print(f"❌ {package} - Missing")
    
    if missing_packages:
        print(f"\n📦 Installing missing packages: {', '.join(missing_packages)}")
        try:
            subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-r', 'requirements.txt'])
            print("✅ Dependencies installed successfully")
            return True
        except subprocess.CalledProcessError:
            print("❌ Failed to install dependencies")
            return False
    
    return True

def check_environment():
    """Check environment setup"""
    print("\n🔧 Checking environment setup...")
    
    # Check if .env file exists
    env_file = Path('.env')
    if not env_file.exists():
        print("⚠️  .env file not found")
        print("   Creating .env file from template...")
        try:
            with open('env_example.txt', 'r') as src, open('.env', 'w') as dst:
                dst.write(src.read())
            print("✅ .env file created from template")
            print("   Please edit .env and add your GEMINI_API_KEY")
        except FileNotFoundError:
            print("❌ env_example.txt not found")
            return False
    else:
        print("✅ .env file exists")
    
    # Check for API key
    from dotenv import load_dotenv
    load_dotenv()
    
    api_key = os.getenv('GEMINI_API_KEY')
    if api_key and api_key != 'your_gemini_api_key_here':
        print("✅ GEMINI_API_KEY is configured")
    else:
        print("⚠️  GEMINI_API_KEY not configured")
        print("   The backend will use fallback mode")
    
    return True

def create_directories():
    """Create necessary directories"""
    directories = ['uploads', 'logs']
    
    for directory in directories:
        Path(directory).mkdir(exist_ok=True)
        print(f"✅ {directory}/ directory ready")

def start_server():
    """Start the Flask server"""
    print("\n🚀 Starting RadarHire AI Backend Server...")
    print("   Server will be available at: http://localhost:5000")
    print("   Press Ctrl+C to stop the server")
    print("-" * 50)
    
    try:
        # Import and run the app
        from app import app
        app.run(debug=True, host='0.0.0.0', port=5000)
    except KeyboardInterrupt:
        print("\n👋 Server stopped by user")
    except Exception as e:
        print(f"\n❌ Error starting server: {e}")
        return False
    
    return True

def main():
    """Main startup function"""
    print("🎯 RadarHire AI Backend Startup")
    print("=" * 40)
    
    # Check Python version
    if not check_python_version():
        return False
    
    # Check dependencies
    print("\n📦 Checking dependencies...")
    if not check_dependencies():
        return False
    
    # Check environment
    if not check_environment():
        return False
    
    # Create directories
    print("\n📁 Setting up directories...")
    create_directories()
    
    # Start server
    return start_server()

if __name__ == "__main__":
    success = main()
    if not success:
        sys.exit(1) 