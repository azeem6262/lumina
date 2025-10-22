from flask import Flask, request, jsonify
import os
import requests
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
OMDB_API_KEY = os.getenv("OMDB_API_KEY")

@app.route("/movie", methods=["GET"])
def get_movie():
    title = request.args.get("title")
    if not title:
        return jsonify({"error": "Title is required"}), 400
    url = f"http://www.omdbapi.com/?&t={title}&apikey={OMDB_API_KEY}"
    response = requests.get(url)
    data = response.json()
    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True)