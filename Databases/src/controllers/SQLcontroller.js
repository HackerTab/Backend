const pool = require('../config/mysql');



const formatRow = (row) => ({

  id: row.id,

  name: row.name,

  price: Number(row.price),

  category: row.category,

  inStock: Boolean(row.in_stock),

  createdAt: row.created_at,

  updatedAt: row.updated_at,

});



exports.createProduct = async (req, res, next) => {

  try {

    const { name, price, category, inStock } = req.body;

    if (name === undefined || price === undefined) {

      return res.status(400).json({ message: 'name and price are required' });

    }



    const stockValue = inStock === undefined ? true : Boolean(inStock);

    const [result] = await pool.execute(

      'INSERT INTO products (name, price, category, in_stock) VALUES (?, ?, ?, ?)',

      [name, price, category ?? null, stockValue]

    );



    const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [

      result.insertId,

    ]);



    return res.status(201).json(formatRow(rows[0]));

  } catch (err) {

    return next(err);

  }

};



exports.getAllProducts = async (_req, res, next) => {

  try {

    const [rows] = await pool.execute('SELECT * FROM products ORDER BY created_at DESC');

    return res.status(200).json(rows.map(formatRow));

  } catch (err) {

    return next(err);

  }

};



exports.getProductById = async (req, res, next) => {

  try {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {

      return res.status(400).json({ message: 'Invalid product ID' });

    }



    const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);

    if (rows.length === 0) {

      return res.status(404).json({ message: 'Product not found' });

    }



    return res.status(200).json(formatRow(rows[0]));

  } catch (err) {

    return next(err);

  }

};



exports.updateProduct = async (req, res, next) => {

  try {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {

      return res.status(400).json({ message: 'Invalid product ID' });

    }



    const { name, price, category, inStock } = req.body;

    if (name === undefined || price === undefined) {

      return res.status(400).json({ message: 'name and price are required' });

    }



    const stockValue = inStock === undefined ? true : Boolean(inStock);

    const [result] = await pool.execute(

      'UPDATE products SET name = ?, price = ?, category = ?, in_stock = ? WHERE id = ?',

      [name, price, category ?? null, stockValue, id]

    );



    if (result.affectedRows === 0) {

      return res.status(404).json({ message: 'Product not found' });

    }



    const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);

    return res.status(200).json(formatRow(rows[0]));

  } catch (err) {

    return next(err);

  }

};



exports.deleteProduct = async (req, res, next) => {

  try {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {

      return res.status(400).json({ message: 'Invalid product ID' });

    }



    const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [id]);

    if (result.affectedRows === 0) {

      return res.status(404).json({ message: 'Product not found' });

    }



    return res.status(204).send();

  } catch (err) {

    return next(err);

  }

};

