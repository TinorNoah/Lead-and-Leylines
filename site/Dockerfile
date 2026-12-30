# syntax=docker/dockerfile:1

ARG BUN_VERSION=1.3.14
ARG NODE_VERSION=22

FROM oven/bun:${BUN_VERSION} AS deps
WORKDIR /app
COPY site/package.json site/bun.lock ./
RUN bun install --frozen-lockfile
COPY site/scripts/build-reference.ts ./scripts/
COPY site/src/lib/format.ts ./src/lib/
COPY docs/ /docs/
RUN bun run index:reference

# Next build on Linux arm64 under `bun --bun` can segfault after a successful
# compile; use real Node for the builder stage.
FROM node:${NODE_VERSION}-bookworm-slim AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY site/ ./
COPY --from=deps /app/seed/reference.json ./seed/reference.json
COPY docs/installed/catalog.json ./seed/catalog.json
ENV NEXT_TELEMETRY_DISABLED=1
ENV SEED_CATALOG_PATH=/app/seed/catalog.json
# Next 16 defaults to Turbopack for `next build`; google font CSS resolution
# fails there in this image ("queries have exactly one entry").
RUN ./node_modules/.bin/next build --webpack

FROM oven/bun:${BUN_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV DATA_DIR=/data
ENV SEED_CATALOG_PATH=/app/seed/catalog.json

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nextjs \
  && mkdir -p /data \
  && chown -R nextjs:nodejs /data

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/seed ./seed
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY site/docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Entrypoint runs as root only long enough to chown the mounted /data volume.
USER root
EXPOSE 3000
VOLUME ["/data"]
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD bun -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["bun", "server.js"]
