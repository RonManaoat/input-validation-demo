const express = require('express');

const validateInput = require('../middleware/validateInput');

const router = express.Router();

// Register Route
router.post('/register', validateInput, (req, res) => {
  const { name, email } = req.body;

  res.status(200).json({
    success: true,
    message: 'User registered successfully',
    data: {
      name,
      email,
    },
  });
});

module.exports = router;
