// middleware/auth.js
module.exports = function(requireAuth = true) {
  return (req, res, next) => {
    // Simulate token-based auth: expect header Authorization: Bearer <token>
    const auth = req.headers['authorization'];
    if (!requireAuth) return next();
    if (!auth || !auth.startsWith('Bearer ')) {
      const err = new Error('Missing or invalid Authorization header');
      err.status = 401;
      return next(err);
    }
    const token = auth.split(' ')[1];
    // Simulate token verification: token must equal 'valid-token'
    if (token !== 'valid-token') {
      const err = new Error('Invalid token');
      err.status = 403;
      return next(err);
    }
    // Attach mock user
    req.user = { id: 'user-1', role: 'customer' };
    next();
  };
};
