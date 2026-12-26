const express = require('express');

const helmet = require('helmet');

const cookieParser = require('cookie-parser');

const passport = require('passport');

require('./config/passport');



const authRoutes = require('./routes/authRoutes');

const taskRoutes = require('./routes/taskRoutes');

const errorMiddleware = require('./middleware/errorMiddleware');

const AppError = require('./utils/AppError');



const app = express();



app.use(helmet());

app.use(express.json({ limit: '10kb' }));

app.use(cookieParser());

app.use(passport.initialize());



app.use('/api/auth', authRoutes);

app.use('/api/tasks', taskRoutes);



app.all('*', (req, _res, next) => {

  next(new AppError(`Cannot find ${req.originalUrl}`, 404));

});



app.use(errorMiddleware);



module.exports = app;

