from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Backend Running"

@app.route("/predict/covid", methods=["POST"])
def covid():
    return jsonify({
        "prediction": "COVID Positive",
        "confidence": 94.6
    })

@app.route("/predict/pneumonia", methods=["POST"])
def pneumonia():
    return jsonify({
        "prediction": "Pneumonia",
        "confidence": 91.2
    })

app.run(debug=True, port=5000)