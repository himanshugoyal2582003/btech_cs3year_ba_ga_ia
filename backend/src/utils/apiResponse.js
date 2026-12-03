class AppError extends Error {
  constructor(statusCode, code, message, details = undefined) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

function sendSuccess(res, statusCode, data, message = undefined) {
  const payload = { success: true, data };
  if (message) {
    payload.message = message;
  }
  return res.status(statusCode).json(payload);
}

module.exports = { AppError, sendSuccess };
