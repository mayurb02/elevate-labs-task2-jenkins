const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello! Deployed via Jenkins CI/CD Pipeline - Elevate Labs Task 2');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
