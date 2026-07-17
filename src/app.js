import express from 'express';
import cors from 'cors';
import playerRoutes from './routes/playerRoutes.js';
import tournamentRoutes from './routes/tournamentRoutes.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/players', playerRoutes);
app.use('/api/tournaments', tournamentRoutes);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Tournament Registration & Leaderboard API is running',
    version: '1.0.0',
  });
});

app.use(notFound);
app.use(errorHandler);

export default app;
