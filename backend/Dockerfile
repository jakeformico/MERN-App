# Define base image. Version 20 of node image
FROM node:20

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
CMD ["npm", "start"]