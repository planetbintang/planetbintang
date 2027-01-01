FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /srv/pb

RUN addgroup -S pb && adduser -S pb -G pb

COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund

COPY server.js ./
RUN chown -R pb:pb /srv/pb

USER pb
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8080/api/pb/status').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
