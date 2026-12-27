const mongoose = require('mongoose');

const Product = require('../models/Product');



const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);



exports.createProduct = async (req, res, next) => {

  try {

    const { name, price, category, inStock } = req.body;

    if (name === undefined || price === undefined) {

      return res.status(400).json({ message: 'name and price are required' });

    }



    const product = await Product.create({

      name,

      price,

      category: category ?? null,

      inStock: inStock ?? true,

    });



    return res.status(201).json(product);

  } catch (err) {

    if (err.name === 'ValidationError') {

      return res.status(400).json({ message: err.message });

    }

    return next(err);

  }

};



exports.getAllProducts = async (_req, res, next) => {

  try {

    const products = await Product.find().sort({ createdAt: -1 });

    return res.status(200).json(products);

  } catch (err) {

    return next(err);

  }

};



exports.getProductById = async (req, res, next) => {

  try {

    const { id } = req.params;

    if (!isValidObjectId(id)) {

      return res.status(400).json({ message: 'Invalid product ID' });

    }



    const product = await Product.findById(id);

    if (!product) {

      return res.status(404).json({ message: 'Product not found' });

    }



    return res.status(200).json(product);

  } catch (err) {

    return next(err);

  }

};



exports.updateProduct = async (req, res, next) => {

  try {

    const { id } = req.params;

    if (!isValidObjectId(id)) {

      return res.status(400).json({ message: 'Invalid product ID' });

    }



    const { name, price, category, inStock } = req.body;

    const updateDoc = {

      name,

      price,

      category: category ?? null,

      inStock: inStock ?? true,

    };



    const product = await Product.findByIdAndUpdate(id, updateDoc, {

      new: true,

      runValidators: true,

    });



    if (!product) {

      return res.status(404).json({ message: 'Product not found' });

    }



    return res.status(200).json(product);

  } catch (err) {

    if (err.name === 'ValidationError') {

      return res.status(400).json({ message: err.message });

    }

    return next(err);

  }

};



exports.deleteProduct = async (req, res, next) => {

  try {

    const { id } = req.params;

    if (!isValidObjectId(id)) {

      return res.status(400).json({ message: 'Invalid product ID' });

    }



    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {

      return res.status(404).json({ message: 'Product not found' });

    }



    return res.status(204).send();

  } catch (err) {

    return next(err);

  }

};

