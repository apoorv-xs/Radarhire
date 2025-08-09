# RadarHire AI

Full‑stack AI‑powered resume screening platform combining a Flask backend with a React + Vite + Tailwind frontend. The backend uses Google Gemini to analyze resumes against job descriptions for both job seekers and recruiters.

## Features

- AI resume analysis with Google Gemini
- Modes for Job Seekers (single resume) and Recruiters (multiple resumes)
- PDF/DOCX upload (up to 10MB)
- Clear feedback: match score, matched/missing skills, and suggestions
- Modern, responsive UI built with React, Vite, Tailwind, and shadcn/ui

## Repository Structure

```
.
├─ backend/          # Flask API server, Gemini integration, file handling
│  ├─ app.py
│  ├─ run.py
│  ├─ requirements.txt
│  ├─ env_example.txt
│  ├─ start_backend.bat / start_backend.sh
│  ├─ uploads/       # Saved uploads
│  └─ logs/          # Application logs
└─ Frontend/         # React + Vite + Tailwind app
   ├─ src/
   ├─ public/
   ├─ package.json
   └─ vite.config.ts
```

## Prerequisites

- Windows, macOS, or Linux
- Python 3.10+ (tested with 3.13)
- Node.js 18+ and npm 9+

## Quick Start (two terminals)

1) Backend (API at http://localhost:5000)

```powershell
# Terminal 1
cd "backend"
python -m pip install -r requirements.txt
# Copy env and set your Gemini API key
copy env_example.txt .env
# Edit .env and set GEMINI_API_KEY
python run.py
```

2) Frontend (web at http://localhost:8080)

```powershell
# Terminal 2
cd "Frontend"
npm install
npm run dev
```

- Backend logs write to `backend/logs/app.log`.
- File uploads are saved in `backend/uploads/`.

## Environment Variables (backend/.env)

- `GEMINI_API_KEY` — Your Google Gemini API key

If no key is provided, the backend runs in a fallback (simulated) analysis mode.

## Key API Endpoints

- `GET /health` — Server status and Gemini API availability
- `POST /analyze-jobseeker` — Analyze a single resume
  - Form fields: `resume` (PDF/DOCX), `job_description` (text)
- `POST /analyze-recruiter` — Analyze multiple resumes
  - Form fields: `resumes` (PDF/DOCX, multiple), `job_description` (text)

Example (job seeker) response:

```json
{
  "name": "Aditi Verma",
  "match_score": 92,
  "skills_matched": ["React", "Flask", "PostgreSQL"],
  "skills_missing": ["Docker"],
  "feedback": "Great fit for the role. Upskill in Docker to improve further."
}
```

## Development Tips

- CORS: Backend is configured for a frontend on http://localhost:8080
- Restart behavior: Flask runs in debug mode with auto‑reload in development
- Browserslist warning (optional):
  ```powershell
  npx update-browserslist-db@latest
  ```

## Troubleshooting

- Missing Gemini key: Set `GEMINI_API_KEY` in `backend/.env`. Without it, fallback mode is used.
- File errors: Ensure PDFs are not password protected and DOCX files are valid.
- CORS issues: Confirm frontend runs on http://localhost:8080 and backend allows it.
- Port conflicts: Change Vite port in `Frontend/vite.config.ts` or Flask port in `backend/app.py` if needed.

## Scripts (optional)

- Windows: `backend/start_backend.bat`
- Linux/macOS: `backend/start_backend.sh`

## License

MIT

---

- Backend details: see `backend/README.md`
- Frontend details: see `Frontend/README.md`
