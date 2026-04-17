import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import awsRoutes from './routes/aws.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/aws', awsRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 AWS Dashboard API running on http://localhost:${PORT}`);
  console.log(`📍 Region: ${process.env.AWS_REGION || 'us-east-1'}`);
});
