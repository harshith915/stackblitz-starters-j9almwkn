// index.js

require('dotenv').config();         // Load environment variables from .env
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 3000;

// Load MongoDB URI from the environment
const mongoUri = process.env.MONGO_URI;

// Connect to MongoDB
mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('Connected to MongoDB');
})
.catch((err) => {
  console.log('Error connecting to MongoDB:', err);
});

app.get('/', (req, res) => {
  res.send('Student Project Tracker API');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
