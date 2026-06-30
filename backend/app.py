from flask import Flask
from flask_cors import CORS
from auth import auth_bp
from biodata import biodata_bp

app = Flask(__name__)
CORS(app)  # allow the React dev server to call this API

app.register_blueprint(auth_bp)
app.register_blueprint(biodata_bp)


@app.route("/")
def index():
    return {"message": "Grant Auth & Biodata API is running"}


if __name__ == "__main__":
    app.run(debug=True, port=5000)
