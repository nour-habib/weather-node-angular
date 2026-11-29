
CREATE TABLE IF NOT EXISTS city(
    id SERIAL PRIMARY KEY,
    city TEXT NOT NULL,
    lat DOUBLE PRECISION NOT NULL,
    long DOUBLE PRECISION NOT NULL,
    country TEXT,
    UNIQUE (city, country)
);

CREATE TABLE IF NOT EXISTS history(
    id SERIAL PRIMARY KEY,
    city_id INTEGER NOT NULL REFERENCES city,
    date DATE NOT NULL,
    max_temp FLOAT,
    min_temp FLOAT,
    avg_temp FLOAT,
    UNIQUE( city_id, date)
);


