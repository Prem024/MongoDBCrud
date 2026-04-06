const express = require("express");
const dbcon = require("./config/db.js");


const app = express();

app.use(express.json());
app.use("/api", require("./route/Routes"))
app.use("/courses", require("./controller/courseapi"));
app.use("/customers", require("./controller/customerapi"));

dbcon();

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

/**
 Get http://localhost:3000/courses
 POST http://localhost:3000/courses
 PUT http://localhost:3000/courses/:id
 DELETE http://localhost:3000/courses/:id

 GET http://localhost:3000/customers
 POST http://localhost:3000/customers
 PUT http://localhost:3000/customers/:id
 DELETE http://localhost:3000/customers/:id
 */