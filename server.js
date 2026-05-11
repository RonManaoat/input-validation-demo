const express = require('express');

const authRoutes = require('./routes/authRoutes');

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api', authRoutes);

// Default Route
app.get('/', (req, res) => {
  res.send('Input Validation Demo API Running');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
