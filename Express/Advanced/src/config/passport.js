const passport = require('passport');

const { Strategy: GoogleStrategy } = require('passport-google-oauth20');

const User = require('../models/User');



passport.use(

  new GoogleStrategy(

    {

      clientID: process.env.GOOGLE_CLIENT_ID,

      clientSecret: process.env.GOOGLE_CLIENT_SECRET,

      callbackURL: process.env.GOOGLE_CALLBACK_URL,

    },

    async (_accessToken, _refreshToken, profile, done) => {

      try {

        const email = profile.emails?.[0]?.value?.toLowerCase();

        let user = await User.findOne({

          $or: [{ googleId: profile.id }, ...(email ? [{ email }] : [])],

        });



        if (!user) {

          user = await User.create({

            name: profile.displayName || 'Google User',

            email,

            googleId: profile.id,

            provider: 'google',

          });

        } else if (!user.googleId) {

          user.googleId = profile.id;

          await user.save();

        }



        return done(null, user);

      } catch (err) {

        return done(err, null);

      }

    }

  )

);

