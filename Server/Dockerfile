FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev || npm install --omit=dev
COPY . .
RUN npm install --no-save typescript@5.9.3 && npx tsc && npm prune --omit=dev
EXPOSE 5000
CMD ["node", "dist/server.js"]
