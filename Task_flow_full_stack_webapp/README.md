# TaskFlow

Black-and-gold, multi-user task manager with React/Vite and Django REST Framework.

## Run the API

`cd backend`, create/activate a virtual environment, install `pip install -r requirements.txt`, then run `python manage.py makemigrations tasks`, `python manage.py migrate`, and `python manage.py runserver`.

## Run the web app

`cd frontend`, run `npm install`, then `npm run dev`.

The frontend uses `http://127.0.0.1:8000/api` by default. Set `VITE_API_URL` to override it.
