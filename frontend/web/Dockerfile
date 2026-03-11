ARG PORT=1920

FROM node:22-alpine AS base
WORKDIR /app

RUN corepack enable pnpm

COPY pnpm-lock.yaml ./
RUN pnpm fetch
COPY package.json pnpm-workspace.yaml ./
COPY frontend/web/package.json ./frontend/web/
RUN pnpm install --filter web --frozen-lockfile --offline

FROM base AS development
ARG PORT
ENV PORT=$PORT
ENV NODE_ENV=development

EXPOSE $PORT
CMD ["pnpm", "--filter", "web", "run", "dev", "--host"]

FROM base AS builder
COPY tsconfig.json tsconfig.base.json ./
COPY frontend/web ./frontend/web

ENV NODE_ENV=production
RUN pnpm --filter web run build

FROM nginx:alpine AS production
COPY frontend/web/docker/nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/frontend/web/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
