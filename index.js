const express = require('express');
const app = express();
const PORT = 3001;

app.get('/', (req, res) => {
  res.send('Welcome to Second Express.js App on Port 3001!');
});

app.listen(PORT, () => {
  console.log(`Second server is running on http://localhost:${PORT}`);
});
