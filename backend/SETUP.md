# RadarHire AI Backend Setup Guide

This guide will help you set up the RadarHire AI backend with Google Gemini integration.

## Prerequisites

- **Python 3.8 or higher**
- **pip** (Python package installer)
- **Google Gemini API Key** (optional, but recommended)

## Quick Start (Windows)

1. **Navigate to the backend directory:**
   ```cmd
   cd backend
   ```

2. **Run the startup script:**
   ```cmd
   start_backend.bat
   ```

   This will automatically:
   - Check Python version
   - Install dependencies
   - Create necessary directories
   - Start the server

## Quick Start (Linux/Mac)

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Make the script executable and run:**
   ```bash
   chmod +x start_backend.sh
   ./start_backend.sh
   ```

## Manual Setup

If you prefer to set up manually or the quick start doesn't work:

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Configure Environment Variables

Copy the example environment file:
```bash
cp env_example.txt .env
```

Edit `.env` and add your Google Gemini API key:
```
GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Get Google Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key
5. Add it to your `.env` file

### 4. Start the Server

```bash
python app.py
```

The server will start on `http://localhost:5000`

## Testing the Backend

### Run the Test Suite

```bash
python test_backend.py
```

This will test all endpoints with sample data.

### Manual Testing with curl

**Test Health Check:**
```bash
curl http://localhost:5000/health
```

**Test Job Seeker Analysis:**
```bash
curl -X POST http://localhost:5000/analyze-jobseeker \
  -F "resume=@path/to/your/resume.pdf" \
  -F "job_description=Software Engineer position requiring Python and React"
```

**Test Recruiter Analysis:**
```bash
curl -X POST http://localhost:5000/analyze-recruiter \
  -F "resumes=@resume1.pdf" \
  -F "resumes=@resume2.pdf" \
  -F "job_description=Senior Developer position"
```

## API Endpoints

### Health Check
- **URL:** `GET /health`
- **Response:** Server status and Gemini API availability

### Job Seeker Analysis
- **URL:** `POST /analyze-jobseeker`
- **Form Data:**
  - `resume`: Resume file (PDF/DOCX)
  - `job_description`: Job description text
- **Response:** Match analysis for single candidate

### Recruiter Analysis
- **URL:** `POST /analyze-recruiter`
- **Form Data:**
  - `resumes`: Multiple resume files (PDF/DOCX, max 6)
  - `job_description`: Job description text
- **Response:** List of shortlisted and eliminated candidates

## Configuration Options

### File Upload Limits
- **Max file size:** 10MB
- **Allowed formats:** PDF, DOCX, DOC
- **Max files for recruiter:** 6

### CORS Configuration
- Configured for frontend on `http://localhost:8080`
- Can be modified in `app.py`

### Logging
- Logs saved to `logs/app.log`
- Console output for development
- Includes API calls and error tracking

## Troubleshooting

### Common Issues

**1. "No module named 'google.generativeai'"**
```bash
pip install google-generativeai
```

**2. "Could not extract text from resume"**
- Ensure file is not corrupted
- Check if file is password protected
- Try with a different resume file

**3. "GEMINI_API_KEY not found"**
- Check your `.env` file
- Ensure API key is valid
- System will use fallback mode

**4. CORS errors from frontend**
- Ensure frontend is running on `http://localhost:8080`
- Check CORS configuration in `app.py`

**5. Port already in use**
```bash
# Find process using port 5000
netstat -ano | findstr :5000
# Kill the process
taskkill /PID <process_id> /F
```

### Fallback Mode

If no Google Gemini API key is provided:
- System uses keyword-based analysis
- Matches common skills against resume text
- Provides reasonable fallback responses
- Logs that fallback mode is active

### Logs

Check `logs/app.log` for detailed error information and API call logs.

## Development

### Running in Development Mode
```bash
python app.py
```

### Testing with Real Files
1. Prepare PDF/DOCX resume files
2. Write a job description
3. Use curl or Postman to test endpoints
4. Check logs for debugging information

### Modifying the AI Prompt

Edit the `analyze_resume_with_gemini` function in `app.py` to customize the AI analysis prompt.

## Security Notes

- Files are saved with secure filenames
- No database storage (stateless)
- CORS configured for development
- Input validation on all endpoints
- File type and size restrictions

## Support

If you encounter issues:
1. Check the logs in `logs/app.log`
2. Run the test suite: `python test_backend.py`
3. Verify your API key is correct
4. Ensure all dependencies are installed 