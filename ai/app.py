# ai/app.py
from jobRecommender import extract_resume_text, extract_skills, recommend_jobs

from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from jobRecommender import extract_resume_text, extract_skills
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import os
import traceback


# 🔹 Machine learning imports
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

# 🔹 Optional: semantic matching using sentence-transformers
try:
    from sentence_transformers import SentenceTransformer, util
    EMBEDDING_AVAILABLE = True
except ImportError:
    EMBEDDING_AVAILABLE = False

# 🔹 Optional MongoDB connection
try:
    from pymongo import MongoClient
    MONGO_AVAILABLE = True
except ImportError:
    MONGO_AVAILABLE = False

# ============================================================
# 🔹 FastAPI App Setup
# ============================================================

app = FastAPI(title="AI Job Recommender Service (Enhanced TF-IDF + Embeddings)")

# ✅ Enable CORS (so your React app can call this API)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or ["http://localhost:3000"] for more security
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================
# 🔹 MongoDB Configuration (optional)
# ============================================================

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/dahdb")
mongo_client = None
db = None
if MONGO_AVAILABLE:
    try:
        mongo_client = MongoClient(MONGO_URI)
        db = mongo_client.get_default_database()
        print(f"✅ Connected to MongoDB: {db.name}")
    except Exception as e:
        print(f"⚠️ MongoDB connection failed: {e}")

# ============================================================
# 🔹 Models
# ============================================================

class RecommendRequest(BaseModel):
    skills: List[str]
    method: Optional[str] = "tfidf"  # 'tfidf' or 'embeddings'
    top_k: Optional[int] = 10


# ============================================================
# 🔹 Resume Skill Extraction Endpoint
# ============================================================

@app.post("/analyze-resume/")
async def analyze_resume(resume: UploadFile = File(...)):
    """Extract skills from an uploaded resume file."""
    try:
        text = extract_resume_text(await resume.read(), resume.filename)
        skills = extract_skills(text)
        return JSONResponse({"skills": skills})
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)


# ============================================================
# 🔹 Smart Job Recommendation Endpoint (TF-IDF / Embeddings)
# ============================================================
@app.post("/recommend-jobs/")
async def recommend_jobs_api(skills: str = Form(...), method: str = Form("embedding")):
    """Recommend jobs based on extracted skills."""
    try:
        skill_list = [s.strip() for s in skills.split(",") if s.strip()]
        print("🧠 Received skills:", skill_list)
        recommendations = recommend_jobs(skill_list, method)
        print("✅ Recommendations generated successfully")
        return JSONResponse({"recommendations": recommendations})
    except Exception as e:
        print("❌ ERROR in /recommend-jobs/:", e)
        traceback.print_exc()
        return JSONResponse({"error": f"Internal Server Error: {str(e)}"})
