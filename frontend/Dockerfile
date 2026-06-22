# Use Node.js LTS
FROM node:18-alpine

# Install wget for healthcheck
RUN apk add --no-cache wget

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Fix permissions AFTER copy
RUN chmod -R 755 node_modules/.bin

EXPOSE 3000

# Build the application with skipExport to avoid SSR errors on protected routes
CMD ["npm", "run", "dev"]
