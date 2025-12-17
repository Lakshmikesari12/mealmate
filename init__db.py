# init_db.py

from app import app, db

with app.app_context():
    db.create_all()
    print("Database tables created successfully.")
# This script initializes the database by creating all tables defined in the models.
# It should be run after the models are defined and the app context is set up.