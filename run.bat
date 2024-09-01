@echo off

REM Open terminal window for Django server
start cmd.exe /k "cd /d aarohan_backend && call conda activate aarohan && python manage.py runserver"

REM Open terminal window for React server
start cmd.exe /k "cd /d aarohan && npm start"
