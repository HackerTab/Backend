const AppError = require('../utils/AppError');



module.exports = (err, req, res, next) => {

  let error = { ...err, message: err.message };



  if (err.name === 'CastError') {

    error = new AppError(`Invalid ${err.path}: ${err.value}`, 400);

  }

  if (err.code === 11000) {

    error = new AppError('Duplicate field value entered', 409);

  }

  if (err.name === 'ValidationError') {

    const messages = Object.values(err.errors).map((e) => e.message);

    error = new AppError(messages.join('. '), 400);

  }



  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({

    status: error.status || 'error',

    message: error.isOperational ? error.message : 'Internal server error',

    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),

  });

};

