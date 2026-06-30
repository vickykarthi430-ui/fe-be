import json
import os
import bcrypt

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
USERS_FILE = os.path.join(BASE_DIR, "users.json")
BIODATA_FILE = os.path.join(BASE_DIR, "biodata.json")


def _read_json(path):
    if not os.path.exists(path):
        return []
    with open(path, "r") as f:
        content = f.read().strip()
        return json.loads(content) if content else []


def _write_json(path, data):
    with open(path, "w") as f:
        json.dump(data, f, indent=2)


def get_users():
    return _read_json(USERS_FILE)


def save_users(users):
    _write_json(USERS_FILE, users)


def get_biodata():
    return _read_json(BIODATA_FILE)


def save_biodata(biodata):
    _write_json(BIODATA_FILE, biodata)


def hash_password(plain_password):
    return bcrypt.hashpw(plain_password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def check_password(plain_password, hashed_password):
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))
