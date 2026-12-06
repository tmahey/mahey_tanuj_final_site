# Stage 1: Build the Create React App production bundle
FROM node:20-alpine AS builder
WORKDIR /mahey_tanuj_final_site
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve the production build with Nginx on port 5575
FROM nginx:alpine
WORKDIR /mahey_tanuj_final_site
COPY --from=builder /mahey_tanuj_final_site/build /usr/share/nginx/html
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