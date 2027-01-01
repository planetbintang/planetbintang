FROM node:22-alpine
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8787 AICAIR_DATA_DIR=/app/data
WORKDIR /app
COPY server/package.json ./package.json
COPY server/*.mjs ./
RUN mkdir -p /app/data && chown -R node:node /app
USER node
EXPOSE 8787
CMD ["node","server.mjs"]
