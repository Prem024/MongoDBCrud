const express = require("express");
const { create, getAllCourses, getById } = require("../controller/ProductController");

const router = express.Router();

router.post("/product", create);
router.get("/Select", getAllCourses);
router.get("/Select/:proId", getById)
module.exports = router;    
