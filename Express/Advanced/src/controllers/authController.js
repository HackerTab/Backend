const User = require('../models/User');

const AppError = require('../utils/AppError');

const catchAsync = require('../utils/catchAsync');

const { signAndSendToken } = require('../utils/jwtCookie');



exports.signup = catchAsync(async (req, res, next) => {

  const { name, email, password } = req.body;

  if (!name || !email || !password) {

    return next(new AppError('Name, email, and password are required', 400));

  }



  const existing = await User.findOne({ email: email.toLowerCase() });

  if (existing) {

    return next(new AppError('Email is already registered', 409));

  }



  const user = await User.create({ name, email, password, provider: 'local' });

  signAndSendToken(user, res, 201);

});



exports.login = catchAsync(async (req, res, next) => {

  const { email, password } = req.body;

  if (!email || !password) {

    return next(new AppError('Email and password are required', 400));

  }



  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

  if (!user || !user.password || !(await user.comparePassword(password))) {

    return next(new AppError('Invalid email or password', 401));

  }



  signAndSendToken(user, res, 200);

});



exports.googleCallback = catchAsync(async (req, res) => {

  const clientRedirect = process.env.CLIENT_AUTH_SUCCESS_URL;

  signAndSendToken(req.user, res, 200, clientRedirect || null);

});

