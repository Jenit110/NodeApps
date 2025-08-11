//index.js
require('dotenv').config();
const express = require('express');
const app = express();
const userRoutes = require('./routes/users');


const PORT = process.env.PORT || 3000;

app.use(express.json()); // Parse JSON bodies
app.use('/api/users', userRoutes); // Use user routes for /api/users endpoint

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});