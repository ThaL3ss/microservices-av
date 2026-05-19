# Stage 1: build
FROM node:20-alpine AS builder
WORKDIR /app

COPY tsconfig.json ./

COPY apps/order-service/package*.json ./apps/order-service/
COPY apps/order-service/tsconfig.json ./apps/order-service/
COPY apps/order-service/src ./apps/order-service/src

WORKDIR /app/apps/order-service
RUN npm install
RUN npm run build

# Stage 2: producao
FROM node:20-alpine
WORKDIR /app
COPY apps/order-service/package*.json ./
RUN npm install --omit=dev
COPY --from=builder /app/apps/order-service/dist ./dist
EXPOSE 3002
CMD ["node", "dist/server.js"]
