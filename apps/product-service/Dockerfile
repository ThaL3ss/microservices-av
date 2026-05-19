# Stage 1: build
FROM node:20-alpine AS builder
WORKDIR /app

COPY tsconfig.json ./

COPY apps/product-service/package*.json ./apps/product-service/
COPY apps/product-service/tsconfig.json ./apps/product-service/
COPY apps/product-service/src ./apps/product-service/src

WORKDIR /app/apps/product-service
RUN npm install
RUN npm run build

# Stage 2: producao
FROM node:20-alpine
WORKDIR /app
COPY apps/product-service/package*.json ./
RUN npm install --omit=dev
COPY --from=builder /app/apps/product-service/dist ./dist
EXPOSE 3001
CMD ["node", "dist/server.js"]
