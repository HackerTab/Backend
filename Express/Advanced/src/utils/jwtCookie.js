const jwt = require('jsonwebtoken');



const signAndSendToken = (user, res, statusCode = 200, redirectUrl = null) => {

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {

    expiresIn: process.env.JWT_EXPIRES_IN || '7d',

  });



  res.cookie('token', token, {

    httpOnly: true,

    secure: process.env.NODE_ENV === 'production',

    sameSite: 'lax',

    maxAge: 7 * 24 * 60 * 60 * 1000,

  });



  if (redirectUrl) {

    return res.redirect(redirectUrl);

  }



  return res.status(statusCode).json({

    status: 'success',

    user: { id: user._id, name: user.name, email: user.email },

  });

};



module.exports = { signAndSendToken };

