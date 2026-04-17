# AWS Services Monitoring Dashboard — Walkthrough

## What Was Built

A full-stack React TypeScript dashboard that monitors AWS services in real-time, featuring a premium dark-themed UI with glassmorphism effects.

**Stack**: React 19 + TypeScript + Vite (frontend) — Express + AWS SDK v3 (backend)

### Pages
| Page | Description |
|------|-------------|
| **Dashboard** | Overview with service cards showing counts & status breakdowns |
| **EC2** | Instance table with state, type, IPs, AZ, search |
| **S3** | Bucket listing with creation dates and region |
| **Lambda** | Functions with runtime badges, memory, timeout |
| **RDS** | DB instances with engine, Multi-AZ, endpoints |
| **ECS** | Clusters with nested services and task counts |

### Features
- 🔄 **Manual & auto-refresh** (30s interval toggle)
- 🔍 **Search/filter** on every detail page
- 🟢 **Live status badges** with animated indicators
- 📊 **Resource summary bar** on dashboard
- 🎨 **Dark theme** with glassmorphism, gradients, and micro-animations

## Verification Results

The dashboard was tested against a live AWS account (`us-east-1`) and confirmed working:

### Dashboard Overview
![Dashboard overview with service cards](/home/anish/.gemini/antigravity/brain/911a8573-5f03-4aab-9190-9a260a9211c0/dashboard_overview_1776426202047.png)

### EC2 Instances Page
![EC2 page showing SampleServer running](/home/anish/.gemini/antigravity/brain/911a8573-5f03-4aab-9190-9a260a9211c0/ec2_instances_page_1776426228506.png)

### S3 Buckets Page
![S3 page showing bucket listing](/home/anish/.gemini/antigravity/brain/911a8573-5f03-4aab-9190-9a260a9211c0/s3_buckets_page_1776426256383.png)

### Lambda Functions Page
![Lambda page with graceful empty state](/home/anish/.gemini/antigravity/brain/911a8573-5f03-4aab-9190-9a260a9211c0/lambda_functions_page_1776426290694.png)

## How to Run

```bash
# Start backend (port 3001)
npm run server

# Start frontend (port 5173)
npm run dev

# Or both together
npm run dev:all
```

> [!NOTE]
> AWS credentials must be configured via `~/.aws/credentials` or environment variables. Default region is `us-east-1` (configurable in `.env`).
