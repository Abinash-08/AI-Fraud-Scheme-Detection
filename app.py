from flask import Flask, request, jsonify, send_from_directory
import joblib

app = Flask(__name__, static_folder=".", static_url_path="")

model = joblib.load("model.pkl")
vectorizer = joblib.load("vectorizer.pkl")

@app.route("/")
def home():
    return send_from_directory(".", "index.html")

@app.route("/api/predict", methods=["POST"])
def predict():
    data = request.get_json()
    text = data.get("text", "")

    X = vectorizer.transform([text])
    proba = model.predict_proba(X)[0]
    label = int(proba.argmax())
    confidence = round(float(proba.max()) * 100, 2)

    return jsonify({
        "label": label,
        "confidence": confidence
    })


if __name__ == "__main__":
    app.run(debug=True)
