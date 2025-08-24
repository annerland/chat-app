FROM node:18-alpine

WORKDIR /app

RUN npm install -g bun

COPY package*.json ./
COPY bun.lock ./

RUN bun install

COPY . .

EXPOSE 3000

CMD ["bun", "run", "dev", "--host", "0.0.0.0"]
