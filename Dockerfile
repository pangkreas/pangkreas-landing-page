# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# Public, build-time configuration (Vite bakes VITE_* values into the bundle).
# Never pass secrets here. Empty values fall back to the defaults in src/lib/env.ts;
# leaving either Umami value empty keeps analytics off.
ARG VITE_CONTACT_EMAIL=""
ARG VITE_CONTACT_API_URL=""
ARG VITE_UMAMI_WEBSITE_ID=""
ARG VITE_UMAMI_SCRIPT_URL=""
ARG VITE_UMAMI_DOMAINS="pangkreas.com"

RUN npm run build

# Production stage
FROM nginx:1.27-alpine

ARG VITE_CONTACT_API_URL=""
ARG VITE_UMAMI_WEBSITE_ID=""
ARG VITE_UMAMI_SCRIPT_URL=""
# Extra origins the browser may send data to, space separated. Umami Cloud
# loads its script from https://cloud.umami.is but posts events to
# https://gateway.umami.is, so set this to https://gateway.umami.is for Cloud.
# A self-hosted Umami posts to its own origin and needs nothing here.
ARG CSP_EXTRA_CONNECT_SRC=""

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY docker/security-headers.conf /etc/nginx/snippets/security-headers.conf

# Allow the analytics and contact API origins in the Content-Security-Policy.
RUN set -eu; \
    origin() { printf '%s' "$1" | sed -nE 's#^(https?://[^/]+).*#\1#p'; }; \
    script_src=""; connect_src=""; \
    if [ -n "$VITE_UMAMI_WEBSITE_ID" ] && [ -n "$VITE_UMAMI_SCRIPT_URL" ]; then \
      umami="$(origin "$VITE_UMAMI_SCRIPT_URL")"; \
      script_src=" $umami"; connect_src=" $umami"; \
    fi; \
    api="$(origin "$VITE_CONTACT_API_URL")"; \
    if [ -n "$api" ]; then connect_src="$connect_src $api"; fi; \
    if [ -n "$CSP_EXTRA_CONNECT_SRC" ]; then connect_src="$connect_src $CSP_EXTRA_CONNECT_SRC"; fi; \
    sed -i -e "s#__CSP_SCRIPT_SRC__#$script_src#" -e "s#__CSP_CONNECT_SRC__#$connect_src#" \
      /etc/nginx/snippets/security-headers.conf; \
    grep -q '__CSP_' /etc/nginx/snippets/security-headers.conf && exit 1 || true

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
