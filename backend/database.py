import sqlite3

conn = sqlite3.connect(
    "interviewiq.db",
    check_same_thread=False
)

cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS interviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    interview_type TEXT,
    overall_score REAL,
    technical_score REAL,
    communication_score REAL,
    project_score REAL,
    confidence_score REAL,
    strengths TEXT,
    improvements TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
""")

conn.commit()