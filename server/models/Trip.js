
const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({

    destination: {
        type: String,
        required: true
    },

    startDate: {
        type: Date,
        required: true
    },

    endDate: {
        type: Date,
        required: true
    },

    budget: {
        type: Number,
        required: true
    },

    travelers: {
        type: Number,
        required: true
    },

    interests: {
        type: [String],
        default: []
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Trip", tripSchema);
