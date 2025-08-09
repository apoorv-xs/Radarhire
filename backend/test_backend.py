#!/usr/bin/env python3
"""
Test script for RadarHire AI Backend
Tests all endpoints with sample data
"""

import requests
import json
import os
from datetime import datetime

# Backend URL
BASE_URL = "http://localhost:5000"

def test_health_check():
    """Test health check endpoint"""
    print("🔍 Testing Health Check...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Health check passed")
            print(f"   Status: {data.get('status')}")
            print(f"   Gemini Available: {data.get('gemini_available')}")
            return True
        else:
            print(f"❌ Health check failed: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Could not connect to backend. Is the server running?")
        return False

def create_sample_resume_text():
    """Create sample resume text for testing"""
    return """
    ADITI VERMA
    Software Engineer
    aditi.verma@email.com | +1-555-0123 | linkedin.com/in/aditiverma
    
    SUMMARY
    Experienced software engineer with 3+ years developing web applications using React, Python, and cloud technologies.
    
    SKILLS
    • Programming Languages: Python, JavaScript, TypeScript
    • Frontend: React, HTML5, CSS3, Bootstrap
    • Backend: Flask, Django, Node.js, Express
    • Databases: PostgreSQL, MongoDB, MySQL
    • Cloud: AWS, Docker, Git, CI/CD
    
    EXPERIENCE
    Software Engineer | TechCorp Inc. | 2022-Present
    • Developed and maintained React-based web applications
    • Built RESTful APIs using Flask and PostgreSQL
    • Implemented CI/CD pipelines using GitHub Actions
    • Collaborated with cross-functional teams using Agile methodology
    
    EDUCATION
    Bachelor of Science in Computer Science
    University of Technology | 2018-2022
    """

def create_sample_job_description():
    """Create sample job description for testing"""
    return """
    Senior Software Engineer
    
    We are looking for a talented Software Engineer to join our team. The ideal candidate will have:
    
    Requirements:
    • 3+ years of experience in software development
    • Proficiency in Python and JavaScript
    • Experience with React and modern frontend frameworks
    • Knowledge of Flask or Django for backend development
    • Experience with PostgreSQL or similar databases
    • Familiarity with Docker and cloud deployment
    • Strong problem-solving skills and attention to detail
    
    Nice to have:
    • Experience with AWS or other cloud platforms
    • Knowledge of CI/CD pipelines
    • Experience with Agile development methodologies
    """

def test_jobseeker_analysis():
    """Test job seeker analysis endpoint"""
    print("\n🔍 Testing Job Seeker Analysis...")
    
    # Create sample data
    resume_text = create_sample_resume_text()
    job_description = create_sample_job_description()
    
    # Create a temporary text file to simulate file upload
    with open("test_resume.txt", "w", encoding="utf-8") as f:
        f.write(resume_text)
    
    try:
        with open("test_resume.txt", "rb") as f:
            files = {'resume': ('test_resume.txt', f, 'text/plain')}
            data = {'job_description': job_description}
            
            response = requests.post(f"{BASE_URL}/analyze-jobseeker", files=files, data=data)
            
            if response.status_code == 200:
                result = response.json()
                print("✅ Job seeker analysis successful")
                print(f"   Candidate: {result.get('name', 'Unknown')}")
                print(f"   Match Score: {result.get('match_score', 0)}%")
                print(f"   Matched Skills: {', '.join(result.get('skills_matched', []))}")
                print(f"   Missing Skills: {', '.join(result.get('skills_missing', []))}")
                print(f"   Feedback: {result.get('feedback', 'No feedback')}")
                return True
            else:
                print(f"❌ Job seeker analysis failed: {response.status_code}")
                print(f"   Response: {response.text}")
                return False
                
    except Exception as e:
        print(f"❌ Error testing job seeker analysis: {e}")
        return False
    finally:
        # Clean up temporary file
        if os.path.exists("test_resume.txt"):
            os.remove("test_resume.txt")

def test_recruiter_analysis():
    """Test recruiter analysis endpoint"""
    print("\n🔍 Testing Recruiter Analysis...")
    
    # Create multiple sample resumes
    resumes = [
        create_sample_resume_text(),  # Good candidate
        """
        JOHN DOE
        Java Developer
        john.doe@email.com
        
        SKILLS
        • Java, Spring Boot, Maven
        • MySQL, Hibernate
        • Basic HTML/CSS
        
        EXPERIENCE
        Java Developer | OldTech Corp | 2021-Present
        • Developed Java applications using Spring Boot
        • Worked with MySQL databases
        • Basic web development experience
        """,  # Less suitable candidate
        """
        SARAH WILSON
        Full Stack Developer
        sarah.wilson@email.com
        
        SKILLS
        • Python, JavaScript, TypeScript
        • React, Vue.js, Angular
        • Flask, Django, FastAPI
        • PostgreSQL, MongoDB
        • Docker, Kubernetes, AWS
        • CI/CD, Git, Agile
        
        EXPERIENCE
        Senior Developer | ModernTech | 2020-Present
        • Led development of React-based applications
        • Built scalable APIs using Flask and FastAPI
        • Implemented microservices architecture
        • Managed cloud infrastructure on AWS
        """  # Excellent candidate
    ]
    
    job_description = create_sample_job_description()
    
    try:
        files = []
        data = {'job_description': job_description}
        
        # Create temporary files for each resume
        for i, resume_text in enumerate(resumes):
            filename = f"test_resume_{i+1}.txt"
            with open(filename, "w", encoding="utf-8") as f:
                f.write(resume_text)
            
            with open(filename, "rb") as f:
                files.append(('resumes', (filename, f, 'text/plain')))
        
        response = requests.post(f"{BASE_URL}/analyze-recruiter", files=files, data=data)
        
        if response.status_code == 200:
            result = response.json()
            print("✅ Recruiter analysis successful")
            print(f"   Total Candidates: {result.get('total_candidates', 0)}")
            print(f"   Shortlisted: {result.get('shortlisted_count', 0)}")
            print(f"   Eliminated: {result.get('eliminated_count', 0)}")
            
            print("\n   Shortlisted Candidates:")
            for candidate in result.get('shortlisted', []):
                print(f"     • {candidate['name']} - {candidate['match_score']}%")
            
            print("\n   Eliminated Candidates:")
            for candidate in result.get('eliminated', []):
                print(f"     • {candidate['name']} - {candidate['match_score']}%")
                print(f"       Reason: {candidate.get('rejection_reason', 'No reason')}")
            
            return True
        else:
            print(f"❌ Recruiter analysis failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Error testing recruiter analysis: {e}")
        return False
    finally:
        # Clean up temporary files
        for i in range(len(resumes)):
            filename = f"test_resume_{i+1}.txt"
            if os.path.exists(filename):
                os.remove(filename)

def test_error_handling():
    """Test error handling"""
    print("\n🔍 Testing Error Handling...")
    
    # Test missing file
    try:
        response = requests.post(f"{BASE_URL}/analyze-jobseeker", data={'job_description': 'test'})
        if response.status_code == 400:
            print("✅ Missing file error handled correctly")
        else:
            print(f"❌ Unexpected response for missing file: {response.status_code}")
    except Exception as e:
        print(f"❌ Error testing missing file: {e}")
    
    # Test missing job description
    try:
        with open("test_empty.txt", "w") as f:
            f.write("test")
        
        with open("test_empty.txt", "rb") as f:
            files = {'resume': ('test_empty.txt', f, 'text/plain')}
            response = requests.post(f"{BASE_URL}/analyze-jobseeker", files=files)
            
            if response.status_code == 400:
                print("✅ Missing job description error handled correctly")
            else:
                print(f"❌ Unexpected response for missing job description: {response.status_code}")
    except Exception as e:
        print(f"❌ Error testing missing job description: {e}")
    finally:
        if os.path.exists("test_empty.txt"):
            os.remove("test_empty.txt")

def main():
    """Run all tests"""
    print("🚀 Starting RadarHire AI Backend Tests")
    print("=" * 50)
    
    tests = [
        ("Health Check", test_health_check),
        ("Job Seeker Analysis", test_jobseeker_analysis),
        ("Recruiter Analysis", test_recruiter_analysis),
        ("Error Handling", test_error_handling)
    ]
    
    passed = 0
    total = len(tests)
    
    for test_name, test_func in tests:
        try:
            if test_func():
                passed += 1
        except Exception as e:
            print(f"❌ {test_name} failed with exception: {e}")
    
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! Backend is working correctly.")
    else:
        print("⚠️  Some tests failed. Check the logs above for details.")
    
    print("\n💡 To test with real files, use:")
    print("   curl -X POST http://localhost:5000/analyze-jobseeker \\")
    print("     -F \"resume=@path/to/your/resume.pdf\" \\")
    print("     -F \"job_description=Your job description here\"")

if __name__ == "__main__":
    main() 