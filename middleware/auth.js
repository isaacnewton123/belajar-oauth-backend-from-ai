const jwt = require('jsonwebtoken');

// Middleware untuk memverifikasi token JWT
exports.protect = async (req, res, next) => {
  let token;

  // Cek apakah user sudah login melalui OAuth (session)
  if (req.isAuthenticated()) {
    return next();
  }

  // Cek apakah ada token di header Authorization
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Ambil token dari header
      token = req.headers.authorization.split(' ')[1];

      // Verifikasi token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Tambahkan user ke request object
      req.user = decoded;

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({
        success: false,
        error: 'Not authorized, token failed'
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized, no token'
    });
  }
};

// Middleware untuk membatasi akses berdasarkan role
exports.authorize = (role) => {
  return (req, res, next) => {
    if (!req.user.role || req.user.role !== role) {
      return res.status(403).json({
        success: false,
        error: `User role ${req.user.role} is not authorized to access this resource`
      });
    }
    next();
  };
};