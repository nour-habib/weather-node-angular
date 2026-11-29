weather_app: db
	cd backend && npm install
	cd ui && npm install
	(cd backend && npm start) & (cd ui && npx ng serve --port4200 --open); wait

db:
	createdb weather_app 2>/dev/null || true
	psql -d weather_app -f backend/d/database.sql
	