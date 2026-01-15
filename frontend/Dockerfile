# Frontend Dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Set the API URL at build time
ENV REACT_APP_API_URL=http://localhost:5001

EXPOSE 3000

CMD ["npm", "start"]