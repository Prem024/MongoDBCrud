const mongoose = require("mongoose");

const dbconnect = async () => {
    try {
        await mongoose.connect(`mongodb://localhost:27017/crud`);
        console.log("Mongo Connected");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

module.exports = dbconnect;