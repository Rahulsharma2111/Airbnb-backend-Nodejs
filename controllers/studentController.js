const Student = require("../models/Student");
const { firstMid } = require("../middleware/firstMiddleware");


const createStudent = async (req, res) => {
    try {
        const { name, email } = req.body;
        const newStudent = new Student({ name, email });
        await newStudent.save();
        res.status(201).json(newStudent);
    } catch (error) {
        console.error("Error creating student:", error);
        res.status(500).json({ 
            message: "Internal server error", 
            error: error.message 
        });
    }
};

// const createStudent = async (req, res) => {
//     try {
//         const { name, email } = req.body;
//         const newStudent = new Student({ name, email });
//         await newStudent.save();
//         res.status(201).json(newStudent);
//     } catch (error) {
// 
//         const studentData = res.status(500).json({ "message": "Internal sever error", "error": error.message });
//         console.log("in error " + studentData)
//     }
// };

// const createStudent = (req, res) => {
//     try {
//         const { name, email } = req.body;
//         const studentData = res.status(201).json({ name, email });
//         console.log("in sever.js " + studentData)
//     } catch (error) {
// 
//         const studentData = res.status(500).json({"message":"Internal sever error","error":error.message});
//         console.log("in error " + studentData)
//     }
// };
module.exports = { createStudent };