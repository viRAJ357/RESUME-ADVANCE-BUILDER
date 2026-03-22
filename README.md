---
title: AI Resume Architect
emoji: 📑
colorFrom: blue
colorTo: indigo
sdk: docker
pinned: false
---

<div align="center">

# 🏗️ AI Resume Architect

### *Intelligent Resume Optimization Powered by AI — Design, Analyze, and Deploy*

[![Live on Hugging Face](https://img.shields.io/badge/🤗%20Hugging%20Face-Spaces-blue?style=for-the-badge)](https://huggingface.co/spaces)
[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Docker](https://img.shields.io/badge/Docker-2CA5E0?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vite.dev/)

</div>

---

## 📌 Project Overview

**AI Resume Architect** is a full-stack, AI-powered resume optimization platform. It accepts a user's existing resume (PDF or plain text) and a target job description, then intelligently parses, restructures, and tailors the resume for maximum ATS (Applicant Tracking System) compatibility. The project features a stunning **14-node visual workflow canvas** built with ReactFlow — letting users see the entire AI pipeline come to life as nodes animate and execute in real time.

> 🚀 Deployed as a **unified Docker container** on [Hugging Face Spaces](https://huggingface.co/spaces), serving both the frontend and backend from a single image.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🗺️ **Visual Workflow Canvas** | 14-node interactive ReactFlow diagram visualizing the full AI pipeline |
| 📄 **PDF & Text Upload** | Accepts resume uploads as PDF or pasted plain text |
| 🤖 **Smart AI Optimizer** | Rule-based NLP engine extracts name, contact, experience, skills, and generates a tailored summary |
| 🎯 **Job Description Matching** | Identifies target role from JD keywords and tailors resume accordingly |
| 📊 **ATS Score Simulation** | Animates an ATS scoring node to show resume quality in real-time |
| 🧠 **Model Fine-Tuning Simulation** | Visualizes an AI training process inside the workflow graph |
| 📥 **PDF Generation** | Generates a structured, professional HTML/PDF resume via API |
| ⚡ **High-Performance Stack** | React 19 + FastAPI + Uvicorn for blazing fast responses |

---

## 🗂️ Project Structure

```
ai-resume-architect/
│
├── 📄 Dockerfile                  # Multi-stage Docker build (Node → Python)
├── 📄 docker-compose.yml          # Local dev orchestration
├── 📄 README.md                   # This file
│
├── 🖥️ frontend/                   # React 19 + Vite Frontend
│   ├── package.json               # NPM dependencies & scripts
│   ├── vite.config.js             # Vite configuration
│   ├── index.html                 # HTML entry point
│   └── src/
│       ├── main.jsx               # React app entry
│       ├── App.jsx                # Root application component
│       ├── WorkflowCanvas.jsx     # 🌟 Core: 14-node interactive ReactFlow canvas
│       ├── App.css                # Global app styles
│       └── index.css              # Base CSS variables & typography
│
└── ⚙️ backend/                    # FastAPI Python Backend
    ├── main.py                    # 🌟 Core: API server + static file serving
    ├── optimizer.py               # 🌟 Core: Resume parsing & optimization engine
    ├── pdf_generator.py           # HTML/PDF resume generation
    ├── requirements.txt           # Python dependencies
    ├── Dockerfile                 # Backend-only Dockerfile
    ├── deploy_hf.py               # Hugging Face deployment helper script
    └── templates/                 # Jinja2 HTML templates for PDF output
```

---

## 🧠 Architecture & Workflow

The application follows a clean, decoupled **3-tier architecture**:

```
[ User Browser ]
      │ (React 19 + ReactFlow Visual Canvas)
      │
      ▼
[ FastAPI Backend  ← PORT 7860 ]
      │
      ├── POST /api/optimize    →  optimizer.py (NLP Parsing + JD Matching)
      ├── POST /api/generate-pdf →  pdf_generator.py (Jinja2 HTML → PDF)
      ├── POST /api/train-model  →  Simulation endpoint
      │
      └── GET  /               →  Serves React frontend (dist/)
```

### 🔁 The 14-Node AI Workflow Pipeline

The visual canvas in `WorkflowCanvas.jsx` simulates an n8n-style pipeline:

```
[Input: Resume PDF] ──► [Text Extractor] ──► [NLP Parser]
                                                    │
                        [Job Description Input]     │
                              │                     ▼
                              └────────► [JD Keyword Matcher]
                                                    │
                                                    ▼
                                         [Experience Optimizer]
                                                    │
                                                    ▼
                                         [Skills Gap Analyzer]
                                                    │
                                                    ▼
                                         [ATS Score Calculator]
                                                    │
                                                    ▼
                                        [Model Fine-Tuning Node]
                                                    │
                                                    ▼
                                         [Summary Generator]
                                                    │
                                                    ▼
                                        [PDF Layout Engine]
                                                    │
                                                    ▼
                                        [Output: PDF Resume] ✅
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.2.x | UI Framework |
| **Vite** | 8.0.x | Build Tool & Dev Server |
| **ReactFlow** | 11.11.x | Visual Workflow Canvas |
| **Lucide React** | 0.577.x | Icon Library |

### Backend
| Technology | Purpose |
|---|---|
| **FastAPI** | High-performance async REST API |
| **Uvicorn** | ASGI server |
| **PyPDF** | PDF text extraction |
| **Jinja2** | HTML resume templating |
| **Pydantic** | Data validation & schema |
| **python-docx** | Word document support |
| **python-multipart** | File upload handling |
| **aiocache / aiosqlite** | Async caching & storage |
| **pyppeteer** | Headless browser for PDF generation |
| **python-dotenv** | Environment variable management |

### DevOps & Deployment
| Technology | Purpose |
|---|---|
| **Docker** | Multi-stage containerization |
| **Docker Compose** | Local development orchestration |
| **Hugging Face Spaces** | Cloud deployment platform |

---

## 🚀 Getting Started

### Prerequisites
- [Docker](https://www.docker.com/get-started) installed
- [Node.js](https://nodejs.org/) v20+ (for local dev only)
- [Python](https://python.org/) 3.11+ (for local dev only)

### ▶️ Run with Docker (Recommended)

```bash
# Clone the repository
git clone <your-repo-url>
cd ai-resume-architect

# Build and run
docker build -t ai-resume-architect .
docker run -p 7860:7860 ai-resume-architect
```

Open `http://localhost:7860` in your browser.

### ▶️ Run Locally (Development Mode)

**Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`, API on `http://localhost:8000`.

---

## 📡 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/optimize` | Upload resume + JD, returns optimized resume JSON |
| `POST` | `/api/generate-pdf` | Generate downloadable PDF from resume data |
| `POST` | `/api/train-model` | Simulates model fine-tuning (returns status) |
| `GET` | `/output/*` | Static file server for generated resumes |

### Example: Optimize Resume
```bash
curl -X POST "http://localhost:7860/api/optimize" \
  -F "job_description=We are looking for a Senior Backend Engineer..." \
  -F "resume_file=@my_resume.pdf"
```

---

## 🏆 How It Works — Resume Optimization Engine

The `ResumeOptimizer` class in `optimizer.py` uses intelligent heuristics:

1. **Name Extraction** — Reads the first non-empty line of the resume
2. **Contact Parsing** — Regex patterns extract email and phone number
3. **Role Detection** — Scans JD for keywords (`frontend`, `backend`, `full stack`)
4. **Summary Generation** — Creates a tailored professional summary for the detected role
5. **Experience Mining** — Identifies date patterns to find experience blocks; extracts bullet points
6. **Skills Detection** — Cross-references resume against a curated list of 11 top technologies
7. **Structured Output** — Returns a validated `ResumeData` Pydantic model

---

## 🌍 Deployment on Hugging Face Spaces

This project uses a **multi-stage Dockerfile**:
- **Stage 1 (Node 20):** Builds the React frontend (`npm run build`)
- **Stage 2 (Python 3.11):** Installs backend dependencies, copies built frontend, serves everything from FastAPI on port **7860**

```
Hugging Face Spaces
└── Docker Runtime (port 7860)
    └── FastAPI (Uvicorn)
        ├── Serves /api/* endpoints
        └── Serves React SPA (frontend/dist)
```

---

## 📁 Output

Generated resumes are saved to the `/output` directory inside the container and served at `/output/resume.html` via the static files mount.

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

<div align="center">

Built with ❤️ | React + FastAPI + Docker | Deployed on 🤗 Hugging Face Spaces

</div>
