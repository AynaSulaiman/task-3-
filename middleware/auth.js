const authMiddleware = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).send(''Access denied. Please login first.'');
  }

  next();
};

module.exports = authMiddleware;
