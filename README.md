<<<<<<< HEAD
# Python To-Do List Application

A simple CRUD task manager built using **Python (Flask), HTML, CSS and JavaScript**. Tasks are saved locally in a JSON file.

## Features
- Add new tasks.
- View all tasks.
- Mark tasks as complete or incomplete.
- Edit task names.
- Delete tasks.
- Persist tasks in `data/tasks.json`.

## Requirements
- Python 3.9 or newer
- pip

## Run on Windows (PowerShell)
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```
Open `http://127.0.0.1:5000` in your browser.

## Run on macOS/Linux
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

## How it works
- Flask provides the web server and task API.
- Python reads and writes task data in `data/tasks.json`.
- HTML defines the page structure.
- CSS styles the responsive interface.
- JavaScript sends requests to the Flask API and updates the task list.

## Notes
This is a learning project intended for local use. `debug=True` is for development only; disable it before public deployment. The JSON file is suitable for a small demo, not concurrent production use.
=======
# python-todo-list-application
>>>>>>> 3ed2d501d6c29fd29cc1b4a214dc2d96a1e3cef5
