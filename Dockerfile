# Step 1: Build the Next.js app
FROM node:20 AS build

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .

# Only build, don't run `next export`
RUN yarn build

# Step 2: Serve with Nginx
FROM nginx:alpine

# Copy static output from .next/exported `out/` directory
COPY --from=build /app/out /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
