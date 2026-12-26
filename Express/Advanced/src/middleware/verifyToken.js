const jwt = require('jsonwebtoken');

const User = require('../models/User');

const AppError = require('../utils/AppError');

const catchAsync = require('../utils/catchAsync');



module.exports = catchAsync(async (req, res, next) => {

  const token =

    req.cookies?.token ||

    (req.headers.authorization?.startsWith('Bearer ')

      ? req.headers.authorization.split(' ')[1]

      : null);



  if (!token) {

    return next(new AppError('Authentication required', 401));

  }



  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const user = await User.findById(decoded.id);

  if (!user) {

    return next(new AppError('User no longer exists', 401));

  }



  req.user = user;

  next();

});

