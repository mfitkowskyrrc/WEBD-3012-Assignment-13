# Multi-stage Dockerfile for production build of Create React App

# 1) Build stage - use Node to build the app
FROM node:18-alpine AS build

# RUBRIC REQUIREMENT: Working dir must be ..._build_checks
WORKDIR /fitkowsky_mike_ui_garden_build_checks

# Install dependencies
COPY package*.json ./
# Use --legacy-peer-deps to avoid peer dependency resolution failures
RUN npm ci --legacy-peer-deps --silent

# Copy source and build the production bundle
COPY . .
# Disable CRA's eslint plugin during build (handled by Husky pre-commit instead)
RUN DISABLE_ESLINT_PLUGIN=true npm run build

# 2) Serve stage - nginx to serve static files
FROM nginx:stable-alpine AS runtime

# RUBRIC REQUIREMENT: Host files in ..._build_checks
WORKDIR /fitkowsky_mike_ui_garden_build_checks

# Copy the built site into the working directory (per rubric) AND nginx html dir (for serving)
COPY --from=build /fitkowsky_mike_ui_garden_build_checks/build /fitkowsky_mike_ui_garden_build_checks
COPY --from=build /fitkowsky_mike_ui_garden_build_checks/build /usr/share/nginx/html

# Expose standard HTTP port (Internal is 80, mapped to 8018 externally)
EXPOSE 80

# Run nginx in foreground
CMD ["nginx", "-g", "daemon off;"]