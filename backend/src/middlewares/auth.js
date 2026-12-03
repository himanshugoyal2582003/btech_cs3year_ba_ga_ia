const jwt = require('jsonwebtoken');
const { AppError } = require('../utils/apiResponse');

function authenticate(req, _res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError(401, 'UNAUTHENTICATED', 'Authentication token is required'));
  }

  const token = authHeader.slice(7).trim();
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return next(
      new AppError(500, 'AUTH_NOT_CONFIGURED', 'Authentication is not configured on the server')
    );
  }

  try {
    const payload = jwt.verify(token, secret, { algorithms: ['HS256'] });
    if (!payload || typeof payload !== 'object' || typeof payload.sub !== 'string') {
      throw new Error('Invalid token claims');
    }
    req.user = payload;
    return next();
  } catch {
    return next(new AppError(401, 'INVALID_TOKEN', 'Session expired or invalid token'));
  }
}

function optionalAuthenticate(req, _res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }
  const token = authHeader.slice(7).trim();
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return next();
  }

  try {
    const payload = jwt.verify(token, secret, { algorithms: ['HS256'] });
    if (payload && typeof payload === 'object' && typeof payload.sub === 'string') {
      req.user = payload;
    }
  } catch {
    // Ignore invalid optional token for public routes
  }
  return next();
}

function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError(401, 'UNAUTHENTICATED', 'Authentication required'));
    }
    if (!roles.includes(req.user.role)) {
      return next(new AppError(403, 'FORBIDDEN', 'You do not have permission for this action'));
    }
    return next();
  };
}

module.exports = { authenticate, optionalAuthenticate, requireRole };
