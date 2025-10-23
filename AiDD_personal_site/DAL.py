import sqlite3
from contextlib import contextmanager

DATABASE = 'projects.db'

@contextmanager
def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()

def init_db():
    with get_db_connection() as conn:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS projects (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT NOT NULL,
                image_filename TEXT NOT NULL,
                date_added TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        conn.commit()

def get_all_projects():
    with get_db_connection() as conn:
        return conn.execute('SELECT * FROM projects ORDER BY date_added DESC').fetchall()

def add_project(title, description, image_filename):
    with get_db_connection() as conn:
        conn.execute('''
            INSERT INTO projects (title, description, image_filename)
            VALUES (?, ?, ?)
        ''', (title, description, image_filename))
        conn.commit()

# Initialize the database when the module is imported
init_db()