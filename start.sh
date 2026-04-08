#!/bin/bash

echo "🚀 Starting ChronoWeave System..."

# Start AI engine
cd chronoweave-backend/ai-engine
uvicorn main:app --host 0.0.0.0 --port 8000 &

# Start backend
cd ..
npm run start &

# Start nginx (frontend)
nginx -g "daemon off;"