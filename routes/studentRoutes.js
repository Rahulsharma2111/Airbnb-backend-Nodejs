const express = require("express");
const { createStudent } = require("../controllers/studentController");
const {firstMid,secondMid}=require("../middleware/firstMiddleware");

const router=express.Router();
router.get("/createStudent", firstMid,secondMid,createStudent);
// router.post("/",createStudent);

module.exports=router;