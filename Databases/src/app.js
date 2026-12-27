const express = require('express');

const productRoutes = require('./src/routes/productRoutes');



const app = express();

app.use(express.json());



app.use('/api', productRoutes);



app.use((err, _req, res, _next) => {

  console.error(err);

  res.status(500).json({ message: 'Internal server error' });

});



module.exports = app;

