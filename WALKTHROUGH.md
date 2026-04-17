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
<img width="1854" height="1048" alt="Screenshot from 2026-04-17 17-34-23" src="https://github.com/user-attachments/assets/ddd3fc23-fe83-47b8-b082-f5620192ed26" />

### EC2 Instances Page
<img width="1854" height="1048" alt="Screenshot from 2026-04-17 17-35-17" src="https://github.com/user-attachments/assets/5d9db46b-ac0c-400e-924a-dced9da37896" />

### S3 Buckets Page
<img width="1854" height="1048" alt="image" src="https://github.com/user-attachments/assets/be920afd-22a0-477f-8702-a109dcde8e80" />

### Lambda Functions Page
<img width="1854" height="1048" alt="image" src="https://github.com/user-attachments/assets/6e0a3eda-5631-4dfc-9dd8-6ce1810a6ed8" />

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
