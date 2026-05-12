# syntax=docker/dockerfile:1
FROM node:20-alpine

ARG RUN_API_TESTS=1

# Establezco el directorio de trabajo
WORKDIR /app

# Copio los archivos del host al contenedor
COPY . .

# Instalo las dependencias
RUN npm install

# En CI la puerta de unit tests corre fuera de la imagen
RUN if [ "$RUN_API_TESTS" = "1" ]; then npm run test:coverage:api; fi

# Expongo los puertos de API y web
EXPOSE 3000 5173

RUN sed -i 's/\r$//' /app/scripts/docker-start-api.sh && chmod +x /app/scripts/docker-start-api.sh

# Por defecto levanta API y web; en compose cada servicio redefine el comando
CMD ["npm", "run", "dev"]