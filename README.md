# Grant Authentication & Biodata Management System

Full-stack app: React frontend + Flask backend, JWT auth, JSON file storage.

## Folder structure

```
grant-auth-system/
├── backend/
│   ├── app.py            # Flask entry point
│   ├── auth.py            # /register, /login, /profile + JWT logic
│   ├── biodata.py         # /biodata CRUD routes
│   ├── utils.py            # JSON file read/write + password hashing
│   ├── users.json
│   ├── biodata.json
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── pages/          # Landing, Register, Login, Dashboard, BiodataForm, Profile
    │   ├── components/     # Toast, ProtectedRoute
    │   ├── services/api.js # All fetch calls to the backend
    │   ├── styles.js
    │   └── App.jsx          # Routes
    └── package.json
```

## 1. Run the backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs at **http://localhost:5000**.

### API endpoints

| Method | Endpoint    | Auth | Description           |
|--------|-------------|------|------------------------|
| POST   | /register   | No   | Create account         |
| POST   | /login      | No   | Login, returns JWT     |
| GET    | /profile    | Yes  | Get logged-in user     |
| POST   | /biodata    | Yes  | Create/update biodata  |
| GET    | /biodata    | Yes  | View biodata           |
| PUT    | /biodata    | Yes  | Update biodata         |
| DELETE | /biodata    | Yes  | Delete biodata         |

Protected routes require a header: `Authorization: Bearer <token>`

## 2. Run the frontend

In a separate terminal:

```bash
cd frontend
npm install
npm start
```

Frontend runs at **http://localhost:3000** and talks to the backend at `http://localhost:5000` (set in `src/services/api.js`).

## Notes

- Passwords are hashed with `bcrypt` before being stored in `users.json`.
- JWTs expire after 24 hours (`auth.py`, `TOKEN_EXP_HOURS`).
- `SECRET_KEY` in `auth.py` is a placeholder — replace it with an environment variable before deploying anywhere real.
- Storage is flat JSON files for simplicity; swap `utils.py` for a real database (SQLite/Postgres) later without touching the route logic.
