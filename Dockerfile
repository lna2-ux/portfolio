# Stage 1: Build the React production bundle
FROM node:20-alpine AS builder

WORKDIR /singh_lovepreet_final_site

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Serve the production build via Nginx on port 5575
FROM nginx:alpine

WORKDIR /singh_lovepreet_final_site

# Copy built React production assets to Nginx web root
COPY --from=builder /singh_lovepreet_final_site/build /usr/share/nginx/html

# Configure Nginx to listen on port 5575 with SPA fallback routing
RUN printf 'server {\n\
    listen 5575;\n\
    server_name localhost;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    location / {\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 5575

CMD ["nginx", "-g", "daemon off;"]
