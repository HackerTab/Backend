const mongoose = require('mongoose');



const taskSchema = new mongoose.Schema(

  {

    title: { type: String, required: true, trim: true, maxlength: 140 },

    description: { type: String, trim: true, maxlength: 1000, default: '' },

    completed: { type: Boolean, default: false },

    owner: {

      type: mongoose.Schema.Types.ObjectId,

      ref: 'User',

      required: true,

      index: true,

    },

  },

  { timestamps: true }

);



module.exports = mongoose.model('Task', taskSchema);

