FROM node:18-alpine

WORKDIR /app

# Сначала проверяем что файлы скопируются
COPY package.json ./
RUN cat package.json  # Проверка что файл существует

RUN npm install

# Копируем все остальные файлы
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"] 