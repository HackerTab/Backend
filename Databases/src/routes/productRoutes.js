const express = require('express');

const noSQL = require('../controllers/NoSQLcontroller');

const sql = require('../controllers/SQLcontroller');



const router = express.Router();



router.post('/mongo/products', noSQL.createProduct);

router.get('/mongo/products', noSQL.getAllProducts);

router.get('/mongo/products/:id', noSQL.getProductById);

router.put('/mongo/products/:id', noSQL.updateProduct);

router.delete('/mongo/products/:id', noSQL.deleteProduct);



router.post('/sql/products', sql.createProduct);

router.get('/sql/products', sql.getAllProducts);

router.get('/sql/products/:id', sql.getProductById);

router.put('/sql/products/:id', sql.updateProduct);

router.delete('/sql/products/:id', sql.deleteProduct);



module.exports = router;

