FROM mcr.microsoft.com/playwright:v1.43.0-jammy
WORKDIR /app
COPY . .
RUN npm ci
RUN npx playwright install
CMD ["npm","run","test"]
