const config = {
    port: Number(process.env.PORT) || 8000,
    databaseUrl: process.env.DATABASE_URL,
    weatherApiUrl: process.env.WEATHER_API_URL || 'https://api.open-meteo.com/v1/forecast',
};

if (!config.databaseUrl) {
    throw new Error('DATABASE_URL is not set. Copy .env.example to .env and fill it in.');
}

export default config;
