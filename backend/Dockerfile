# Use Node.js LTS
FROM node:18

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose port (Cloud Run uses this)
EXPOSE 8080

# Start server
CMD ["npm", "start"]
