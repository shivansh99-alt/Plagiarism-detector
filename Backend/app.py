from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os

sys.path.append(os.path.dirname(__file__))

from algorithms.lcs import similarity_score

app = Flask(__name__)
CORS(app)

@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "Plagiarism Detector API is running!"})

@app.route('/compare', methods=['POST'])
def compare():
    files = request.files.getlist('files')

    if len(files) < 2:
        return jsonify({"error": "Please upload at least 2 files"}), 400

    file_data = []
    for f in files:
        content = f.read().decode('utf-8')
        file_data.append({
            "name": f.filename,
            "code": content
        })

    results = []
    for i in range(len(file_data)):
        for j in range(i + 1, len(file_data)):
            score = similarity_score(
                file_data[i]["code"],
                file_data[j]["code"]
            )
            if score >= 0.8:
                level = "HIGH"
            elif score >= 0.5:
                level = "MEDIUM"
            else:
                level = "LOW"

            results.append({
                "file1": file_data[i]["name"],
                "file2": file_data[j]["name"],
                "similarity": round(score * 100, 2),
                "level": level
            })

    return jsonify(results)

if __name__ == '__main__':
    app.run(debug=True, port=5000)