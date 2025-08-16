FROM node:20.11.1-alpine

RUN mkdir /app
WORKDIR /app

COPY src/ .
COPY package.json .

RUN npm install

CMD ["node", "/app/app.js"]