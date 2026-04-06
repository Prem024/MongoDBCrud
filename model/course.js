const mongoose = require("mongoose");

const mycourse = new mongoose.Schema({
    coursename: {
        type: String,
        required: true,
        unique: true
    },
    fees: {
        type: Number,
        required: true
    },
    duration: {
        type: Number,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Course", mycourse);