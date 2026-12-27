const mongoose = require("mongoose");

// Define the Person schema with required name, optional age, and string array for favoriteFoods
const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        min: 0
    },
    favoriteFoods: {
        type: [String],
        default: []
    }
});

// Export the compiled Person model
module.exports = mongoose.model("Person", personSchema);