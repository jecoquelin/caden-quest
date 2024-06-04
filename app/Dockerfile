FROM bigpapoo/r5a05-node

RUN npm install pm2 -g

WORKDIR /app
COPY . .
RUN npm install

CMD ["pm2-runtime", "app.js"]