const mongoose = require('mongoose');

const bcrypt = require('bcryptjs');



const userSchema = new mongoose.Schema(

  {

    name: { type: String, required: true, trim: true },

    email: { type: String, required: true, unique: true, lowercase: true, trim: true },

    password: { type: String, minlength: 8, select: false },

    googleId: { type: String, unique: true, sparse: true },

    provider: { type: String, enum: ['local', 'google'], default: 'local' },

  },

  { timestamps: true }

);



userSchema.pre('save', async function () {

  if (!this.isModified('password') || !this.password) return;

  this.password = await bcrypt.hash(this.password, 12);

});



userSchema.methods.comparePassword = function (candidatePassword) {

  return bcrypt.compare(candidatePassword, this.password);

};



module.exports = mongoose.model('User', userSchema);

