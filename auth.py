# from flask import Blueprint, request, jsonify
# from werkzeug.security import generate_password_hash, check_password_hash
# from .db import db
# from .models import User
# from datetime import datetime

# auth_bp = Blueprint('auth', __name__, url_prefix='/auth')

# @auth_bp.route('/RegisterPage', methods=['POST'])
# def register():
#     data = request.get_json() or {}
#     required = ["firstName", "lastName", "email", "dob", "gender", "age", "pw"]
#     missing = [f for f in required if not data.get(f)]
#     if missing:
#         return jsonify(msg=f"Missing: {', '.join(missing)}"), 400

#     email = data["email"].strip().lower()
#     if User.query.filter_by(email=email).first():
#         return jsonify(msg="User already exists"), 409

#     try:
#         dob = datetime.strptime(data["dob"], "%Y-%m-%d").date()
#         age = int(data["age"])
#         if age < 0:
#             raise ValueError()
#     except ValueError:
#         return jsonify(msg="Invalid dob or age"), 400

#     user = User(
#         first_name=data["firstName"].strip(),
#         last_name=data["lastName"].strip(),
#         email=email,
#         dob=dob,
#         gender=data["gender"],
#         age=age,
#         password_hash=generate_password_hash(data["pw"])
#     )
#     db.session.add(user)
#     db.session.commit()
#     return jsonify(msg="Registered successfully"), 201

# @auth_bp.route('/LoginPage', methods=['POST'])
# def login():
#     data = request.get_json() or {}
#     email = data.get("email", "").strip().lower()
#     pw = data.get("pw") or ""
#     if not email or not pw:
#         return jsonify(msg="Email & password required"), 400

#     user = User.query.filter_by(email=email).first()
#     if user and check_password_hash(user.password_hash, pw):
#         return jsonify(
#             msg="Login successful",
#             firstName=user.first_name,
#             lastName=user.last_name,
#             email=user.email,
#             age=user.age,
#             gender=user.gender
#         ), 200

#     return jsonify(msg="Invalid credentials"), 401


from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from .db import db
from .models import User
from datetime import datetime

auth_bp = Blueprint('auth', __name__, url_prefix='/auth')

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    required = ["firstName", "lastName", "email", "dob", "gender", "age", "pw"]
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify(msg=f"Missing: {', '.join(missing)}"), 400

    email = data["email"].strip().lower()
    if User.query.filter_by(email=email).first():
        return jsonify(msg="User already exists"), 409

    try:
        dob_dt = datetime.strptime(data["dob"], "%Y-%m-%d").date()
        age = int(data["age"])
        if age < 0:
            raise ValueError()
    except ValueError:
        return jsonify(msg="Invalid dob or age"), 400

    user = User(
        first_name=data["firstName"].strip(),
        last_name=data["lastName"].strip(),
        email=email,
        dob=dob_dt,
        gender=data["gender"],
        age=age,
        password_hash=generate_password_hash(data["pw"])
    )
    db.session.add(user)
    db.session.commit()
    return jsonify(msg="Registered successfully"), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get("email", "").strip().lower()
    pw = data.get("pw") or ""
    if not email or not pw:
        return jsonify(msg="Email & password required"), 400

    user = User.query.filter_by(email=email).first()
    if user and check_password_hash(user.password_hash, pw):
        return jsonify(
            msg="Login successful",
            firstName=user.first_name,
            lastName=user.last_name,
            email=user.email,
            age=user.age,
            gender=user.gender
        ), 200

    return jsonify(msg="Invalid credentials"), 401
