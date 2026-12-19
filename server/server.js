import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import "dotenv/config";
import { errorHandler } from './data/assets.js';
import { connectDB } from './config/db.js';
import authRouter from './routes/authRoutes.js';
import fileRouter from './routes/fileRoutes.js';
import botRouter from './routes/botRoutes.js';

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(cookieParser());
app.use(express.json());




app.get('/', (_req, res) => {
  res.send('Server is running...');
});
app.use("/api/auth",authRouter)
app.use("/api/bots", botRouter)
app.use("/api/files",fileRouter)

app.use(errorHandler)

connectDB()




const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
