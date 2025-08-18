const Users = require("../models/Users");

const getAllUsersList = async (req, res) => {
    try {
        // const userList = await Users.find();
        const userList = await Users.aggregate([
            {
                $match: { role: "user" }
            },
            {
                $project: {
                    "name.first_name": 1,
                    "name.last_name": 1,
                    email: 1,
                    phone: 1,
                    role: 1,
                    _id: 1
                }
            },
            {
                $sort: { createdAt: -1 }
            }
        ]);
        res.status(200).json(userList);
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

const getUserById = async (req, res) => {
    try {
        const userId = req.params.userId;
        console.log(userId);
        const user = await Users.findById(userId)
        res.status(200).json(user);
    } catch (error) {
        console.error("Error user:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

const updateUserById = async (req, res) => {
    try {
        const userId = req.params.userId;
        const { name, email, phone, password, profilePhoto } = req.body;

        const updatedUser = await Users.findByIdAndUpdate(
            userId,
            {
                $set: {
                    name,
                    email,
                    phone,
                    password,
                    profilePhoto,
                    updateAt: new Date()
                }
            },
            { new: true } // return updated document
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    };
}
module.exports = { getUserById, getAllUsersList, updateUserById }