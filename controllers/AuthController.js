const Users = require("../models/Users");


const userRegister = async (req, res) => {
    try {
        const { name, email, phone, role, password, profilePhoto } = req.body;

        const newUser = new Users({
            name,
            email,
            phone,
            role,
            password,
            profilePhoto,
            createdAt: new Date(),
            updateAt: new Date()
        });

        await newUser.save();

        res.status(201).json({
            message: "User registered successfully",
            user: newUser
        });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

module.exports = { userRegister };