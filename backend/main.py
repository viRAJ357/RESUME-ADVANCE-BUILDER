from fastapi import FastAPI, UploadFile, File, Form, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from optimizer import ResumeOptimizer
from pdf_generator import PDFGenerator
import uvicorn
import os
import io
import pypdf

app = FastAPI()

# Mount the static files directory to serve generated resumes
if not os.path.exists("output"):
    os.makedirs("output")
app.mount("/output", StaticFiles(directory="output"), name="output")



app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# @app.get("/")
# async def root():
#     return {"message": "AI Resume Architect API is running"}

optimizer = ResumeOptimizer()
generator = PDFGenerator()

@app.post("/api/optimize")
async def optimize_resume(
    resume_text: str = Form(None),
    job_description: str = Form(...),
    resume_file: UploadFile = File(None)
):
    final_text = resume_text
    
    if resume_file and resume_file.filename.endswith(".pdf"):
        pdf_content = await resume_file.read()
        pdf_reader = pypdf.PdfReader(io.BytesIO(pdf_content))
        final_text = ""
        for page in pdf_reader.pages:
            final_text += page.extract_text() + "\n"
            
    optimized_data = await optimizer.optimize(final_text or "General Resume", job_description)
    return {"status": "success", "optimized_data": optimized_data}

@app.post("/api/train-model")
async def train_model():
    # Simulate processing/training logic
    return {"status": "success", "message": "Model fine-tuning complete"}

@app.post("/api/generate-pdf")
async def generate_pdf(data: dict = Body(...)):
    html_content = generator.generate_html(data)
    # Save as HTML for now, as reflected in the generator logic
    generator.save_pdf(html_content, "output/resume.pdf") 
    return {"status": "success", "pdf_path": "output/resume.html"}

# Serve the frontend (built dist folder) - MOVED TO BOTTOM TO AVOID ROUTING CONFLICTS
if os.path.exists("frontend/dist"):
    app.mount("/", StaticFiles(directory="frontend/dist", html=True), name="frontend")
elif os.path.exists("../frontend/dist"):
    app.mount("/", StaticFiles(directory="../frontend/dist", html=True), name="frontend")

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=False)
