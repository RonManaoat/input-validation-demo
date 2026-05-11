const validateInput = (req, res, next) => {
  const { name, email, password } = req.body;

  const errors = [];

  // Name Validation
  if (!name) {
    errors.push('Name is required');
  } else if (!/^[A-Za-z\s]+$/.test(name)) {
    errors.push('Name should contain only letters and spaces');
  }

  // Email Validation
  if (!email) {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Invalid email format');
  }

  // Password Validation
  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }

  // Return Validation Errors
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid input data',
      errors: errors,
    });
  }

  next();
};

module.exports = validateInput;
