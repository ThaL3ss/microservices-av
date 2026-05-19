# Stage 1: build
FROM node:20-alpine AS builder
WORKDIR /app

COPY tsconfig.json ./

COPY apps/api-gateway/package*.json ./apps/api-gateway/
COPY apps/api-gateway/tsconfig.json ./apps/api-gateway/
COPY apps/api-gateway/src ./apps/api-gateway/src

WORKDIR /app/apps/api-gateway
RUN npm install
RUN npm run build

# Stage 2: producao
FROM node:20-alpine
WORKDIR /app
COPY apps/api-gateway/package*.json ./
RUN npm install --omit=dev
COPY --from=builder /app/apps/api-gateway/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.js"]
