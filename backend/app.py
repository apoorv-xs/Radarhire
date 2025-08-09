import os
import json
import logging
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
import google.generativeai as genai
from dotenv import load_dotenv
import pdfplumber
from docx import Document
import re

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('logs/app.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app, origins=["http://localhost:8080"])

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'pdf', 'docx', 'doc'}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB
MAX_RECRUITER_FILES = 6

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE

# Ensure upload directory exists
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Initialize Google Gemini
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-pro')
    logger.info("Google Gemini API configured successfully")
else:
    logger.warning("GEMINI_API_KEY not found. Using fallback responses.")
    model = None

def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def extract_text_from_pdf(file_path):
    """Extract text from PDF file using pdfplumber"""
    try:
        text = ""
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                text += page.extract_text() or ""
        return text.strip()
    except Exception as e:
        logger.error(f"Error extracting text from PDF: {e}")
        return ""

def extract_text_from_docx(file_path):
    """Extract text from DOCX file"""
    try:
        doc = Document(file_path)
        text = ""
        for paragraph in doc.paragraphs:
            text += paragraph.text + "\n"
        return text.strip()
    except Exception as e:
        logger.error(f"Error extracting text from DOCX: {e}")
        return ""

def extract_resume_text(file_path):
    """Extract text from resume file based on extension"""
    file_extension = file_path.rsplit('.', 1)[1].lower()
    
    if file_extension == 'pdf':
        return extract_text_from_pdf(file_path)
    elif file_extension in ['docx', 'doc']:
        return extract_text_from_docx(file_path)
    else:
        return ""

def clean_text(text):
    """Clean and normalize extracted text"""
    if not text:
        return ""
    
    # Remove extra whitespace and normalize
    text = re.sub(r'\s+', ' ', text)
    text = text.strip()
    
    # Remove common PDF artifacts
    text = re.sub(r'[^\w\s\.\,\!\?\:\;\-\(\)]', '', text)
    
    return text

def generate_fallback_response(resume_text, job_description):
    """Generate fallback response when Gemini API is not available"""
    # Simple keyword matching for fallback
    resume_lower = resume_text.lower()
    jd_lower = job_description.lower()
    
    # Common skills to look for
    common_skills = [
        'python', 'javascript', 'react', 'node.js', 'java', 'c++', 'html', 'css',
        'sql', 'mongodb', 'postgresql', 'mysql', 'docker', 'kubernetes', 'aws',
        'azure', 'git', 'agile', 'scrum', 'api', 'rest', 'graphql', 'flask',
        'django', 'express', 'spring', 'angular', 'vue', 'typescript', 'php',
        'ruby', 'go', 'rust', 'swift', 'kotlin', 'scala', 'r', 'matlab'
    ]
    
    # Find matched and missing skills
    matched_skills = []
    missing_skills = []
    
    for skill in common_skills:
        if skill in resume_lower:
            matched_skills.append(skill.title())
        elif skill in jd_lower:
            missing_skills.append(skill.title())
    
    # Calculate match score based on skill overlap
    total_skills_in_jd = len([s for s in common_skills if s in jd_lower])
    if total_skills_in_jd > 0:
        match_score = min(95, max(30, int((len(matched_skills) / total_skills_in_jd) * 100)))
    else:
        match_score = 70
    
    # Generate feedback
    if match_score >= 80:
        feedback = "Strong candidate with relevant skills. Consider for interview."
    elif match_score >= 60:
        feedback = "Moderate match. Some key skills missing but has potential."
    else:
        feedback = "Limited match. Missing several required skills."
    
    return {
        'match_score': match_score,
        'skills_matched': matched_skills[:5],  # Limit to top 5
        'skills_missing': missing_skills[:3],  # Limit to top 3
        'feedback': feedback
    }

def analyze_resume_with_gemini(resume_text, job_description):
    """Analyze resume using Google Gemini AI"""
    if not model:
        logger.info("Using fallback analysis (no Gemini API key)")
        return generate_fallback_response(resume_text, job_description)
    
    try:
        prompt = f"""Analyze this resume for the job description below. Provide match score (out of 100), matched skills, missing skills, and one-line feedback.

Resume Text: {resume_text[:2000]}  # Limit to first 2000 chars

Job Description: {job_description[:1000]}  # Limit to first 1000 chars

Please respond with a JSON object in this exact format:
{{
    "match_score": <number 0-100>,
    "skills_matched": ["skill1", "skill2", "skill3"],
    "skills_missing": ["skill1", "skill2"],
    "feedback": "One line feedback about the candidate's fit for the role"
}}"""

        logger.info(f"Sending prompt to Gemini API")
        response = model.generate_content(prompt)
        
        # Log the response for debugging
        logger.info(f"Gemini response: {response.text}")
        
        # Try to parse JSON response
        try:
            result = json.loads(response.text)
            return result
        except json.JSONDecodeError:
            logger.error("Failed to parse Gemini response as JSON")
            return generate_fallback_response(resume_text, job_description)
            
    except Exception as e:
        logger.error(f"Error calling Gemini API: {e}")
        return generate_fallback_response(resume_text, job_description)

def extract_name_from_resume(text):
    """Extract candidate name from resume text (simple heuristic)"""
    lines = text.split('\n')
    for line in lines[:10]:  # Check first 10 lines
        line = line.strip()
        if len(line) > 2 and len(line) < 50:
            # Simple name pattern: First Last or First M. Last
            if re.match(r'^[A-Z][a-z]+ [A-Z][a-z]+', line):
                return line
            elif re.match(r'^[A-Z][a-z]+ [A-Z]\. [A-Z][a-z]+', line):
                return line
    
    return "Unknown Candidate"

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'gemini_available': model is not None
    })

@app.route('/analyze-jobseeker', methods=['POST'])
def analyze_jobseeker():
    """Analyze single resume for job seeker"""
    try:
        # Check if files are present
        if 'resume' not in request.files:
            return jsonify({'error': 'No resume file provided'}), 400
        
        resume_file = request.files['resume']
        job_description = request.form.get('job_description', '')
        
        if not job_description.strip():
            return jsonify({'error': 'Job description is required'}), 400
        
        if resume_file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if not allowed_file(resume_file.filename):
            return jsonify({'error': 'Invalid file type. Only PDF and DOCX files are allowed'}), 400
        
        # Save file
        filename = secure_filename(resume_file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        resume_file.save(file_path)
        
        logger.info(f"Processing resume: {filename}")
        
        # Extract text from resume
        resume_text = extract_resume_text(file_path)
        if not resume_text:
            return jsonify({'error': 'Could not extract text from resume file'}), 400
        
        resume_text = clean_text(resume_text)
        
        # Extract candidate name
        candidate_name = extract_name_from_resume(resume_text)
        
        # Analyze with AI
        analysis_result = analyze_resume_with_gemini(resume_text, job_description)
        
        # Prepare response
        response = {
            'name': candidate_name,
            'match_score': analysis_result.get('match_score', 0),
            'skills_matched': analysis_result.get('skills_matched', []),
            'skills_missing': analysis_result.get('skills_missing', []),
            'feedback': analysis_result.get('feedback', 'Analysis completed')
        }
        
        logger.info(f"Analysis completed for {candidate_name}: {response['match_score']}% match")
        
        return jsonify(response)
        
    except Exception as e:
        logger.error(f"Error in jobseeker analysis: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/analyze-recruiter', methods=['POST'])
def analyze_recruiter():
    """Analyze multiple resumes for recruiter"""
    try:
        # Check if files are present
        if 'resumes' not in request.files:
            return jsonify({'error': 'No resume files provided'}), 400
        
        resume_files = request.files.getlist('resumes')
        job_description = request.form.get('job_description', '')
        
        if not job_description.strip():
            return jsonify({'error': 'Job description is required'}), 400
        
        if len(resume_files) > MAX_RECRUITER_FILES:
            return jsonify({'error': f'Maximum {MAX_RECRUITER_FILES} files allowed'}), 400
        
        if not resume_files or resume_files[0].filename == '':
            return jsonify({'error': 'No files selected'}), 400
        
        # Validate all files
        for file in resume_files:
            if not allowed_file(file.filename):
                return jsonify({'error': 'Invalid file type. Only PDF and DOCX files are allowed'}), 400
        
        candidates = []
        
        # Process each resume
        for resume_file in resume_files:
            try:
                # Save file
                filename = secure_filename(resume_file.filename)
                file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                resume_file.save(file_path)
                
                logger.info(f"Processing resume: {filename}")
                
                # Extract text from resume
                resume_text = extract_resume_text(file_path)
                if not resume_text:
                    logger.warning(f"Could not extract text from {filename}")
                    continue
                
                resume_text = clean_text(resume_text)
                
                # Extract candidate name
                candidate_name = extract_name_from_resume(resume_text)
                
                # Analyze with AI
                analysis_result = analyze_resume_with_gemini(resume_text, job_description)
                
                # Determine status and rejection reason
                match_score = analysis_result.get('match_score', 0)
                missing_skills = analysis_result.get('skills_missing', [])
                
                if match_score >= 80:
                    status = 'shortlisted'
                    rejection_reason = None
                else:
                    status = 'eliminated'
                    if missing_skills:
                        rejection_reason = f"Missing key skills: {', '.join(missing_skills[:3])}"
                    else:
                        rejection_reason = "Low match score"
                
                candidate = {
                    'id': str(len(candidates) + 1),
                    'name': candidate_name,
                    'match_score': match_score,
                    'skills': analysis_result.get('skills_matched', []),
                    'status': status,
                    'rejection_reason': rejection_reason
                }
                
                candidates.append(candidate)
                logger.info(f"Analysis completed for {candidate_name}: {match_score}% match - {status}")
                
            except Exception as e:
                logger.error(f"Error processing resume {resume_file.filename}: {e}")
                continue
        
        # Separate candidates by status
        shortlisted = [c for c in candidates if c['status'] == 'shortlisted']
        eliminated = [c for c in candidates if c['status'] == 'eliminated']
        
        response = {
            'shortlisted': shortlisted,
            'eliminated': eliminated,
            'total_candidates': len(candidates),
            'shortlisted_count': len(shortlisted),
            'eliminated_count': len(eliminated)
        }
        
        logger.info(f"Recruiter analysis completed: {len(shortlisted)} shortlisted, {len(eliminated)} eliminated")
        
        return jsonify(response)
        
    except Exception as e:
        logger.error(f"Error in recruiter analysis: {e}")
        return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    logger.info("Starting RadarHire AI Backend Server")
    logger.info(f"Gemini API available: {model is not None}")
    app.run(debug=True, host='0.0.0.0', port=5000) 