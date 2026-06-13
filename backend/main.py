from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
from dotenv import load_dotenv
import fitz
import os
import json
import re
from database import conn, cursor
from rag import build_index, retrieve_context
from fastapi.responses import FileResponse
from report_generator import generate_report
# ===========================
# Global Variables
# ===========================

resume_text = ""
mixed_question_type = "technical"

# ===========================
# Environment Variables
# ===========================

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

# ===========================
# FastAPI App
# ===========================

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===========================
# Home
# ===========================

@app.get("/")
def home():
    return {
        "message": "InterviewIQ AI Backend Running"
    }

# ===========================
# Question Generation
# ===========================

@app.get("/question/{interview_type}")
def get_question(interview_type: str):

    global resume_text
    global mixed_question_type

    print("===== QUESTION API =====")
    print("Interview Type:", interview_type)
    print("Resume Length:", len(resume_text))
    print("========================")

    # -------------------------
    # Technical Interview
    # -------------------------

    if interview_type == "technical":

        context = retrieve_context(
            "technical projects internships skills technologies"
        )

        prompt = f"""
You are an experienced technical interviewer.

Resume Context:
{context}

Generate ONLY ONE technical interview question.

Rules:
- Focus on retrieved context.
- Cover different projects.
- Ask realistic fresher questions.
- Focus on projects, skills, internships and technologies.
- Return ONLY the question.
"""

    # -------------------------
    # HR Interview
    # -------------------------

    elif interview_type == "hr":

        context = retrieve_context(
            "leadership teamwork achievements communication internships"
        )

        prompt = f"""
You are an HR interviewer.

Resume Context:
{context}

Generate ONLY ONE HR interview question suitable for a fresher.

Focus on:
- Leadership
- Teamwork
- Communication
- Achievements
- Career goals

Return ONLY the question.
"""

    # -------------------------
    # Mixed Interview
    # -------------------------

    else:

        if mixed_question_type == "technical":

            context = retrieve_context(
                "technical projects internships skills technologies"
            )

            prompt = f"""
You are an experienced technical interviewer.

Resume Context:
{context}

Generate ONLY ONE technical interview question.

Focus on:
- Projects
- Skills
- Internships
- Technologies

Return ONLY the question.
"""

            mixed_question_type = "hr"

        else:

            context = retrieve_context(
                "leadership teamwork achievements communication"
            )

            prompt = f"""
You are an HR interviewer.

Resume Context:
{context}

Generate ONLY ONE HR interview question suitable for a fresher.

Focus on:
- Leadership
- Teamwork
- Communication
- Achievements

Return ONLY the question.
"""

            mixed_question_type = "technical"

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {
                "role": "system",
                "content": "You are a professional interviewer."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.7,
        max_tokens=100
    )

    question = response.choices[0].message.content.strip()

    return {
        "question": question
    }

# ===========================
# Evaluation
# ===========================

class AnswerRequest(BaseModel):
    question: str
    answer: str


@app.post("/evaluate")
def evaluate_answer(data: AnswerRequest):

    prompt = f"""
You are an expert interviewer.

Interview Question:
{data.question}

Candidate Answer:
{data.answer}

Evaluate the answer and return ONLY valid JSON in EXACTLY this format:

{{
    "overall_score": 8,
    "technical_knowledge": 8,
    "communication": 7,
    "project_understanding": 9,
    "confidence": 7,
    "strengths": [
        "Strength 1",
        "Strength 2"
    ],
    "improvements": [
        "Improvement 1",
        "Improvement 2"
    ]
}}

Rules:
- Scores must be integers from 1 to 10.
- Return ONLY JSON.
- No markdown.
- No explanations.
- No extra text.
"""

    try:

        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.2
        )

        feedback = response.choices[0].message.content.strip()

        feedback = re.sub(
            r"```json|```",
            "",
            feedback
        ).strip()

        feedback_json = json.loads(feedback)

        return feedback_json

    except Exception as e:

        print("Evaluation Error:", e)

        return {
            "overall_score": 5,
            "technical_knowledge": 5,
            "communication": 5,
            "project_understanding": 5,
            "confidence": 5,
            "strengths": [
                "Attempted to answer the question."
            ],
            "improvements": [
                "Unable to generate detailed feedback. Please try again."
            ]
        }
@app.post("/save-interview")
def save_interview(data: dict):

    cursor.execute("""
    INSERT INTO interviews (
        interview_type,
        overall_score,
        technical_score,
        communication_score,
        project_score,
        confidence_score,
        strengths,
        improvements
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        data["interview_type"],
        data["overall_score"],
        data["technical_knowledge"],
        data["communication"],
        data["project_understanding"],
        data["confidence"],
        json.dumps(data["strengths"]),
        json.dumps(data["improvements"])
    ))

    conn.commit()

    return {
        "message": "Interview saved successfully"
    }
@app.get("/interview-history")
def interview_history():

    cursor.execute("""
    SELECT *
    FROM interviews
    ORDER BY created_at DESC
    """)

    rows = cursor.fetchall()

    history = []

    for row in rows:

        history.append({
            "id": row[0],
            "interview_type": row[1],
            "overall_score": row[2],
            "technical_score": row[3],
            "communication_score": row[4],
            "project_score": row[5],
            "confidence_score": row[6],
            "strengths": json.loads(row[7]),
            "improvements": json.loads(row[8]),
            "created_at": row[9]
        })

    return history
@app.post("/download-report")
def download_report(data: dict):

    filename = "Interview_Report.pdf"

    generate_report(
        filename,
        data
    )

    return FileResponse(
        filename,
        media_type="application/pdf",
        filename=filename
    )
# ===========================
# Resume Upload
# ===========================

@app.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):

    global resume_text
    global mixed_question_type

    contents = await file.read()

    pdf = fitz.open(
        stream=contents,
        filetype="pdf"
    )

    text = ""

    for page in pdf:
        text += page.get_text()

    resume_text = text

    # Build FAISS Index
    build_index(resume_text)

    # Reset Mixed Interview
    mixed_question_type = "technical"

    print("===== RESUME UPLOADED =====")
    print("Resume Length:", len(resume_text))
    print("===========================")

    return {
        "message": f"{file.filename} uploaded successfully",
        "preview": resume_text[:500]
    }