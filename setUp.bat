@echo off

REM Change directory to aarohan_backend
cd /d "aarohan_backend"

REM Activate the virtual environment
call venv\Scripts\activate.bat

REM Install requirements from requirements.txt
pip install -r requirements.txt

REM Run the Django server
python manage.py runserver
