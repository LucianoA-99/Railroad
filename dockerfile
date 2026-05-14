# syntax=docker/dockerfile:1
FROM node:20-alpine

ARG RUN_API_TESTS=1

# Working directory inside the image
WORKDIR /app

# Copy repo into the image
COPY . .

# Install dependencies
RUN npm install

# API unit tests with coverage run in the image build unless disabled
RUN if [ "$RUN_API_TESTS" = "1" ]; then npm run test:coverage:api; fi

# API and web dev ports
EXPOSE 3000 5173

RUN sed -i 's/\r$//' /app/scripts/docker-start-api.sh && chmod +x /app/scripts/docker-start-api.sh

# Default: run full dev stack; compose overrides per service
CMD ["npm", "run", "dev"]