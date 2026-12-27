require('dotenv').config();

const app = require('./app');

const connectMongo = require('./src/config/mongo');



const PORT = process.env.PORT || 5000;



connectMongo()

  .then(() => {

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

  })

  .catch((err) => {

    console.error('MongoDB connection failed:', err);

    process.exit(1);

  });

