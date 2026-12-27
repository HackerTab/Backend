require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/person");

// Connect to MongoDB Atlas using MONGO_URI from .env
// Note: Mongoose 7+ removed useNewUrlParser and useUnifiedTopology; keep only if your grader pins Mongoose 5/6
mongoose.connect(process.env.MONGO_URI);

// Create and save a single Person document using a Node-style callback
const createAndSavePerson = (done) => {
    const person = new Person({
        name: "Jane Doe",
        age: 28,
        favoriteFoods: ["pizza", "tacos"]
    });

    person.save((err, data) => {
        if (err) return done(err);
        return done(null, data);
    });
};

// Seed multiple Person documents at once using Model.create()
const createManyPeople = (arrayOfPeople, done) => {
    Person.create(arrayOfPeople, (err, data) => {
        if (err) return done(err);
        return done(null, data);
    });
};

// Find all people matching a given name
const findPeopleByName = (personName, done) => {
    Person.find({ name: personName }, (err, data) => {
        if (err) return done(err);
        return done(null, data);
    });
};

// Find one person who lists `food` in favoriteFoods
const findOneByFood = (food, done) => {
    Person.findOne({ favoriteFoods: food }, (err, data) => {
        if (err) return done(err);
        return done(null, data);
    });
};

// Find a single person by MongoDB _id
const findPersonById = (personId, done) => {
    Person.findById(personId, (err, data) => {
        if (err) return done(err);
        return done(null, data);
    });
};

// Classic find -> edit -> save update flow
const findEditThenSave = (personId, done) => {
    const foodToAdd = "hamburger";

    Person.findById(personId, (err, person) => {
        if (err) return done(err);
        if (!person) return done(new Error("Person not found"));

        person.favoriteFoods.push(foodToAdd);

        // Required only if favoriteFoods was ever declared as an untyped Mixed Array
        person.markModified("favoriteFoods");

        person.save((saveErr, updatedPerson) => {
            if (saveErr) return done(saveErr);
            return done(null, updatedPerson);
        });
    });
};

// Atomic update returning the modified document via { new: true }
const findAndUpdate = (personName, done) => {
    const ageToSet = 20;

    Person.findOneAndUpdate(
        { name: personName },
        { age: ageToSet },
        { new: true },
        (err, updatedDoc) => {
            if (err) return done(err);
            return done(null, updatedDoc);
        }
    );
};

// Delete one person by _id (findByIdAndRemove was removed in Mongoose 8; use findByIdAndDelete on modern versions)
const removeById = (personId, done) => {
    Person.findByIdAndRemove(personId, (err, removedDoc) => {
        if (err) return done(err);
        return done(null, removedDoc);
    });
};

// Delete all people named "Mary" (Model.remove is legacy; use deleteMany on Mongoose 7+)
const removeManyPeople = (done) => {
    const nameToRemove = "Mary";

    Person.remove({ name: nameToRemove }, (err, outcome) => {
        if (err) return done(err);
        return done(null, outcome);
    });
};

// Chain query helpers: filter -> sort -> limit -> project -> exec
const queryChain = (done) => {
    const foodToSearch = "burritos";

    Person.find({ favoriteFoods: foodToSearch })
        .sort({ name: 1 })
        .limit(2)
        .select("-age")
        .exec((err, data) => {
            if (err) return done(err);
            return done(null, data);
        });
};

module.exports = {
    createAndSavePerson,
    createManyPeople,
    findPeopleByName,
    findOneByFood,
    findPersonById,
    findEditThenSave,
    findAndUpdate,
    removeById,
    removeManyPeople,
    queryChain
};