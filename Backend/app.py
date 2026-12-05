
from flask import Flask
from flask_cors import CORS

from routes.predict import predict_bp

app = Flask(__name__)

# Explicit CORS configuration for the React frontend
CORS(
    app,
    resources={
        r"/*": {
            "origins": ["http://localhost:5173"],
            "methods": ["GET", "POST", "OPTIONS"],
            "allow_headers": ["Content-Type"]
        }
    }
)

app.register_blueprint(predict_bp)

@app.route("/")
def home():
    return {
        "message": "Fake Image Detector Backend Running"
    }

if __name__ == "__main__":
    app.run(debug=True)
