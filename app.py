import json
from pathlib import Path
from uuid import uuid4

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
DATA_FILE = Path(__file__).parent / "data" / "tasks.json"


def load_tasks():
    if not DATA_FILE.exists():
        return []
    try:
        return json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return []


def save_tasks(tasks):
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    DATA_FILE.write_text(json.dumps(tasks, indent=2), encoding="utf-8")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    return jsonify(load_tasks())


@app.route("/api/tasks", methods=["POST"])
def add_task():
    data = request.get_json(silent=True) or {}
    title = data.get("title", "").strip()
    if not title:
        return jsonify({"error": "Task title is required."}), 400

    tasks = load_tasks()
    task = {"id": str(uuid4()), "title": title, "completed": False}
    tasks.append(task)
    save_tasks(tasks)
    return jsonify(task), 201


@app.route("/api/tasks/<task_id>", methods=["PATCH"])
def update_task(task_id):
    data = request.get_json(silent=True) or {}
    tasks = load_tasks()
    for task in tasks:
        if task["id"] == task_id:
            if "title" in data:
                title = data["title"].strip()
                if not title:
                    return jsonify({"error": "Task title cannot be empty."}), 400
                task["title"] = title
            if "completed" in data:
                task["completed"] = bool(data["completed"])
            save_tasks(tasks)
            return jsonify(task)
    return jsonify({"error": "Task not found."}), 404


@app.route("/api/tasks/<task_id>", methods=["DELETE"])
def delete_task(task_id):
    tasks = load_tasks()
    remaining = [task for task in tasks if task["id"] != task_id]
    if len(remaining) == len(tasks):
        return jsonify({"error": "Task not found."}), 404
    save_tasks(remaining)
    return jsonify({"success": True})


if __name__ == "__main__":
    app.run(debug=True)
