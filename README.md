# Weather App

Search any city to see its current weather or a date range of history, watch related YouTube videos, and save results to a PostgreSQL database. Saved items can be annotated with notes, deleted, and exported to Excel, CSV, JSON or PDF.

**Author:** Nour Habib
**LinkedIn:** https://www.linkedin.com/in/nourhabib23/
**Video Demo**: [Link](https://youtu.be/xBBgHjo2Os0)

## Tech stack
- **Frontend:** Angular
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **APIs:** Open-Meteo (weather, geocoding), YouTube Data API v3

## Prerequisites
- Node.js 20.6 or newer
- PostgreSQL, running locally
- A YouTube Data API v3 key ([Google Cloud Console](https://console.cloud.google.com))

## Setup
1. **Database credentials:** copy `backend/.env.example` to `backend/.env` and fill in your Postgres username and password:

2. **YouTube key:** copy `ui/src/environments/environment.example.ts` to `environment.ts` and `environment.development.ts` in the same folder, and add your key.

## Run
From the root folder:
make weather_app

This creates the database and tables, installs dependencies, and starts both servers:
- Frontend: http://localhost:4200
- Backend: http://localhost:8000

## Running without make

If you don't have `make`, run the same steps by hand from the root folder.

**1. Create the database and tables**
createdb weather_app
psql -d weather_app -f backend/db/database.sql

**2. Install dependencies**
cd backend && npm install
cd ../ui && npm install

**3. Start the backend** (terminal 1, from the root folder)
cd backend
npm start

**4. Start the frontend** (terminal 2, from the root folder)
cd ui
npx ng serve --port 4200

Then open http://localhost:4200.


