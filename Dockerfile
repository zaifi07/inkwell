# Stage 1: Build React app
FROM node:18 AS build
WORKDIR /app

# Copy everything, including .env
COPY . .

# Install dependencies
RUN npm install

# Build frontend (VITE reads .env now)
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
RUN sed -i 's/80/3000/g' /etc/nginx/conf.d/default.conf
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]

