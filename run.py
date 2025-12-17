from flask import Flask
from flask_migrate import Migrate
from app.db import db  # Import db from app/db.py
from app.models import *  # Import models so Flask-Migrate can detect them

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///meal_mate.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
migrate = Migrate(app, db)

if __name__ == "__main__":
    app.run()
