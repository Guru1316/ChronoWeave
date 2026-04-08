# Use Node.js 20 base image
FROM node:20-bullseye-slim

# Install Python and minimal build tools necessary for the AI backend
RUN apt-get update && \
    apt-get install -y python3 python3-pip python3-venv build-essential && \
    rm -rf /var/lib/apt/lists/*

# Set up the working directory inside the container
WORKDIR /app

# Copy the entire mono-repo
COPY . .

# =========================================================
# 1. Build the React/Vite Frontend
# =========================================================
WORKDIR /app/chronoweave-frontend
RUN npm install
RUN npm run build

# =========================================================
# 2. Setup Node.js Backend
# =========================================================
WORKDIR /app/chronoweave-backend
RUN npm install

# =========================================================
# 3. Setup Python AI Engine
# =========================================================
WORKDIR /app/chronoweave-backend/ai-engine
# Use a virtual environment to safely install python packages
RUN python3 -m venv venv
RUN ./venv/bin/pip install --no-cache-dir -r requirements.txt

# =========================================================
# 4. Final Deploy Configuration
# =========================================================
WORKDIR /app

# Create a startup script that runs both the Python AI Engine and the Node.js Backend
RUN echo '#!/bin/bash\n\
\n\
# 1. Start Python AI Engine in the background on port 8000\n\
cd /app/chronoweave-backend/ai-engine\n\
./venv/bin/uvicorn main:app --host 127.0.0.1 --port 8000 &\n\
\n\
# 2. Navigate to Node backend and start main Express server\n\
cd /app/chronoweave-backend\n\
# The Express server binds to the $PORT env var automatically provided by Render.\n\
# Our updated Express server will now serve the compiled frontend AND proxy backend routes.\n\
node server.js\n\
' > start.sh

# Make the start script executable
RUN chmod +x start.sh

# Start using the combined run script
CMD ["./start.sh"]
