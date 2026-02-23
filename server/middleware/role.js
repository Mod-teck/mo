/**
 * requireRole(...roles)
 * Factory that returns middleware allowing only users whose role
 * is in the provided list. Must be used AFTER the protect middleware.
 *
 * Usage: router.get('/admin', protect, requireRole('owner'), handler)
 */
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Required role(s): ${roles.join(', ')}`,
      });
    }
    next();
  };
};

module.exports = { requireRole };
