FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY client/package*.json client/
COPY server/package*.json server/

RUN npm run install-all

COPY . .

RUN npm run build

ENV NODE_ENV=production
EXPOSE 10000

CMD ["node", "server/src/server.js"]
