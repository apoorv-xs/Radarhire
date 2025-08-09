#!/bin/bash

echo "Starting RadarHire AI Backend..."
echo

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "Error: Python 3 is not installed or not in PATH"
    echo "Please install Python 3.8 or higher"
    exit 1
fi

# Make the script executable
chmod +x run.py

# Run the startup script
python3 run.py 