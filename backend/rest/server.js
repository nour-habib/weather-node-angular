import express from 'express';
import config from './config.js';
import routes from './routes.js';
import cors from 'cors';

const app = express();

app.use(cors({
    origin: /^http:\/\/localhost:\d+$/, 
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true
  }));

app.use(express.json());

app.get('/ping', (req, res) => res.json({ ok: true }));

app.use(routes);

app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});


app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});

app.listen(config.port, () => {
    console.log(`Server is running on http://localhost:${config.port}`);
});

