import { Router } from 'express';
import {
  getOverview,
  getEC2Instances,
  getS3Buckets,
  getLambdaFunctions,
  getRDSInstances,
  getECSClusters,
} from '../services/aws-service.js';

const router = Router();

router.get('/overview', async (_req, res) => {
  try {
    const data = await getOverview();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/ec2', async (_req, res) => {
  try {
    const data = await getEC2Instances();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/s3', async (_req, res) => {
  try {
    const data = await getS3Buckets();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/lambda', async (_req, res) => {
  try {
    const data = await getLambdaFunctions();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/rds', async (_req, res) => {
  try {
    const data = await getRDSInstances();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/ecs', async (_req, res) => {
  try {
    const data = await getECSClusters();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
