FROM node:22-bookworm-slim AS build

WORKDIR /app
ARG VITE_AUTH_CSRF_COOKIE_NAME=moodlelike_csrf
ARG VITE_AUTH_CSRF_HEADER_NAME=X-CSRF-Token
ARG VITE_AGENT_WEB_ENABLED=true
ARG VITE_AGENT_PRACTICE_WRITE_ENABLED=true
ARG VITE_AGENT_DISABLED_REDIRECT_URL=/
ARG VITE_UCAC_URL=https://ucac.cn/
ARG VITE_PUBLIC_CONSULTATION_URL=
ENV VITE_AUTH_CSRF_COOKIE_NAME=${VITE_AUTH_CSRF_COOKIE_NAME}
ENV VITE_AUTH_CSRF_HEADER_NAME=${VITE_AUTH_CSRF_HEADER_NAME}
ENV VITE_AGENT_WEB_ENABLED=${VITE_AGENT_WEB_ENABLED}
ENV VITE_AGENT_PRACTICE_WRITE_ENABLED=${VITE_AGENT_PRACTICE_WRITE_ENABLED}
ENV VITE_AGENT_DISABLED_REDIRECT_URL=${VITE_AGENT_DISABLED_REDIRECT_URL}
ENV VITE_UCAC_URL=${VITE_UCAC_URL}
ENV VITE_PUBLIC_CONSULTATION_URL=${VITE_PUBLIC_CONSULTATION_URL}
COPY package*.json ./
COPY frontend/package*.json ./frontend/
RUN npm ci && npm --prefix frontend ci

COPY frontend ./frontend
# Vite preserves public/ file modes. A private checkout (umask 077) leaves
# copied PNGs and metadata readable only by root. Normalize only built assets.
RUN npm --prefix frontend run build \
  && find frontend/dist -type d -exec chmod 0755 {} + \
  && find frontend/dist -type f -exec chmod 0644 {} +

FROM nginx:1.27-alpine

COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/frontend/dist /usr/share/nginx/html
USER nginx
RUN cd /usr/share/nginx/html && test -s logo-candidate-v2-csca.png && test -r logo-candidate-v2-csca.png
USER root
RUN nginx -t

EXPOSE 80
