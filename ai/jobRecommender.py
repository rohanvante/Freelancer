# ai/jobRecommender.py
from pymongo import MongoClient
from sentence_transformers import SentenceTransformer, util
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from pdfminer.high_level import extract_text
import docx, io, numpy as np, re

# ✅ MongoDB Connection (Fixed)
def get_mongo_connection():
    """Connect to MongoDB and return the collection."""
    try:
        client = MongoClient("mongodb://127.0.0.1:27017")
        db = client.get_database("dahdb")
        jobs_collection = db.get_collection("jobs")
        print("✅ MongoDB Connected Successfully to 'dahdb.jobs'")
        return jobs_collection
    except Exception as e:
        print("❌ MongoDB connection failed:", e)
        return None


# ✅ Always fetch fresh connection
jobs_collection = get_mongo_connection()



# ==========================
# ✅ Resume Text Extraction
# ==========================
def extract_resume_text(file_bytes, filename):
    """Extract text content from PDF or DOCX resumes."""
    try:
        if filename.lower().endswith(".pdf"):
            with open("temp_resume.pdf", "wb") as f:
                f.write(file_bytes)
            return extract_text("temp_resume.pdf")

        elif filename.lower().endswith(".docx"):
            doc = docx.Document(io.BytesIO(file_bytes))
            return "\n".join([p.text for p in doc.paragraphs])

        else:
            return file_bytes.decode("utf-8", errors="ignore")

    except Exception as e:
        print("❌ Error reading resume:", e)
        return ""


# ==========================
# ✅ Dynamic Skill Extraction
# ==========================
def extract_skills(text, top_n=15):
    """
    Dynamically extract top keywords (skills) from the resume text using TF-IDF.
    """
    try:
        # Split into sentences / paragraphs for TF-IDF
        docs = re.split(r"[.\n]", text)
        docs = [d.strip() for d in docs if d.strip()]
        if not docs:
            return []

        # Create TF-IDF model
        vectorizer = TfidfVectorizer(stop_words="english", max_features=1000)
        X = vectorizer.fit_transform(docs)
        feature_names = np.array(vectorizer.get_feature_names_out())

        # Extract top N words (highest TF-IDF weights)
        tfidf_means = np.asarray(X.mean(axis=0)).ravel()
        top_indices = tfidf_means.argsort()[::-1][:top_n]
        keywords = feature_names[top_indices].tolist()

        # Clean possible numeric tokens or small tokens
        skills = [k for k in keywords if len(k) > 2 and not k.isdigit()]
        return skills

    except Exception as e:
        print("❌ Skill extraction error:", e)
        return []


# ==========================
# ✅ Embedding Model
# ==========================
embed_model = SentenceTransformer("all-MiniLM-L6-v2")


# ==========================
# ✅ Job Recommendation Engine
# ==========================
def recommend_jobs(skills, method="embedding"):
    """Recommend jobs using TF-IDF or embedding-based similarity."""
    # ✅ Fixed: check collection is not None explicitly
    if jobs_collection is None:
        return {"error": "500: MongoDB not connected"}

    try:
        jobs = list(jobs_collection.find({}))
    except Exception as e:
        return {"error": f"Database query failed: {str(e)}"}

    if not jobs:
        return {"error": "No jobs found in database"}

    job_texts = []
    job_ids = []
    for job in jobs:
        combined_text = " ".join(job.get("required_skills", [])) + " " + job.get("title", "")
        job_texts.append(combined_text)
        job_ids.append(str(job["_id"]))

    # ==========================
    # TF-IDF Similarity
    # ==========================
    if method.lower() == "tfidf":
        corpus = [" ".join(skills)] + job_texts
        vectorizer = TfidfVectorizer(stop_words="english").fit_transform(corpus)
        vectors = vectorizer.toarray()
        similarities = cosine_similarity([vectors[0]], vectors[1:])[0]
    else:
        # ==========================
        # Embedding Similarity
        # ==========================
        embed_model = SentenceTransformer("all-MiniLM-L6-v2")
        resume_text = " ".join(skills)
        resume_emb = embed_model.encode(resume_text, convert_to_tensor=True)
        job_embs = embed_model.encode(job_texts, convert_to_tensor=True)
        similarities = util.cos_sim(resume_emb, job_embs)[0].cpu().numpy()

    # ==========================
    # Rank & Return
    # ==========================
    recommendations = []
    for idx, score in enumerate(similarities):
        job = jobs[idx]
        recommendations.append({
            "job_id": job_ids[idx],
            "title": job.get("title"),
            "required_skills": job.get("required_skills", []),
            "match_score": float(score)
        })

    recommendations.sort(key=lambda x: x["match_score"], reverse=True)
    return recommendations[:5]
