const mongoose = require('mongoose');

const users = new mongoose.Schema(
    {
        name: {
            first_name: {
                type: String,
                required: true
            },
            last_name: {
                type: String
            },
        },
        email: {
            type: String,
            required: true,
            // unique: true
        },
        phone: {
            type: Number,
            required: true,
            // unique: true
        },
        role: {
            type: String
        },
        password: {
            type: String
        },
        profilePhoto: {
            type: String
        },
        createdAt: {
            type: Date
        },
        updateAt: {
            type: Date
        },
        deletedAt: {
            type: Date
        }
    }
);

module.exports = mongoose.model("user", users);

//  localhost:3001/user/register
// json body
// {
//   "name": {
//     "first_name": "Rahul",
//     "last_name": "Sharma"
//   },
//   "email": "rahul@example.com",
//   "phone": 9876543210,
//   "role": "user",
//   "password": "mypassword123",
//   "profilePhoto": "http://example.com/photo.jpg"
// }
