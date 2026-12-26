const express = require('express');

const passport = require('passport');

const authController = require('../controllers/authController');

const { loginLimiter } = require('../middleware/rateLimiters');



const router = express.Router();



router.post('/signup', authController.signup);

router.post('/login', loginLimiter, authController.login);



router.get(

  '/google',

  passport.authenticate('google', { scope: ['profile', 'email'], session: false })

);



router.get(

  '/google/callback',

  passport.authenticate('google', {

    session: false,

    failureRedirect: '/api/auth/google/failure',

  }),

  authController.googleCallback

);



router.get('/google/failure', (_req, res) => {

  res.status(401).json({ status: 'fail', message: 'Google authentication failed' });

});



module.exports = router;

