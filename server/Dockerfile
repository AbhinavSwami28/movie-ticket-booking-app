FROM node:22-slim

WORKDIR /app

# Handle corporate/VPN SSL certificate issues
RUN npm config set strict-ssl false

COPY package.json ./

RUN npm install --no-package-lock

COPY . .

EXPOSE 8001

CMD ["node", "index.js"]
