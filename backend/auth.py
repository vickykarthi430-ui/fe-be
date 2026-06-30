import jwt
import datetime
from functools import wraps
from flask import Blueprint, request, jsonify
from utils import get_users, save_users, hash_password, check_password

auth_bp = Blueprint("auth", __name__)

# In a real project, store this in an environment variable, not in source code.
SECRET_KEY = "dev-secret-key-change-me"
TOKEN_EXP_HOURS = 24


def generate_token(user_id, email):
    payload = {
        "user_id": user_id,
        "email": email,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=TOKEN_EXP_HOURS),
        "iat": datetime.datetime.utcnow(),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")


def decode_token(token):
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None


def token_required(f):
    """Decorator that protects a route and injects current_user into the view."""
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get("Authorization", "")
        if not auth_header.startswith("Bearer "):
            return jsonify({"error": "Missing or invalid Authorization header"}), 401

        token = auth_header.split(" ", 1)[1]
        payload = decode_token(token)
        if not payload:
            return jsonify({"error": "Token is invalid or expired"}), 401

        users = get_users()
        current_user = next((u for u in users if u["id"] == payload["user_id"]), None)
        if not current_user:
            return jsonify({"error": "User no longer exists"}), 401

        return f(current_user, *args, **kwargs)
    return decorated


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not name or not email or not password:
        return jsonify({"error": "Name, email, and password are required"}), 400
    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters"}), 400

    users = get_users()
    if any(u["email"] == email for u in users):
        return jsonify({"error": "An account with this email already exists"}), 409

    new_user = {
        "id": (max([u["id"] for u in users], default=0) + 1),
        "name": name,
        "email": email,
        "password": hash_password(password),
    }
    users.append(new_user)
    save_users(users)

    token = generate_token(new_user["id"], new_user["email"])
    return jsonify({
        "message": "Account created successfully",
        "token": token,
        "user": {"id": new_user["id"], "name": new_user["name"], "email": new_user["email"]},
    }), 201


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    users = get_users()
    user = next((u for u in users if u["email"] == email), None)

    if not user or not check_password(password, user["password"]):
        return jsonify({"error": "Incorrect email or password"}), 401

    token = generate_token(user["id"], user["email"])
    return jsonify({
        "message": "Login successful",
        "token": token,
        "user": {"id": user["id"], "name": user["name"], "email": user["email"]},
    }), 200


@auth_bp.route("/profile", methods=["GET"])
@token_required
def profile(current_user):
    return jsonify({
        "id": current_user["id"],
        "name": current_user["name"],
        "email": current_user["email"],
    }), 200
