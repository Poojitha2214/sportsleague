# Use Node.js image

FROM node:20-alpine



# Set working directory

WORKDIR /app



# Copy package.json and package-lock.json

COPY package*.json ./



# Install dependencies

RUN npm install



# Copy all project files

COPY . .



# Expose Vite default port

EXPOSE 5173



# Start Vite dev server

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]