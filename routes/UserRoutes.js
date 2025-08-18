const express=require('express');
const { getUserById, getAllUsersList, updateUserById } = require('../controllers/UserController');

const userRouter=express.Router();

userRouter.get('/users-list',getAllUsersList) //localhost:3001/user/users-list
userRouter.get('/:userId',getUserById); //localhost:3001/user/68a2e01f1ef319953fa5f4c6

userRouter.put('/update/:userId',updateUserById) //localhost:3001/user/update/68a2e01f1ef319953fa5f4c6

module.exports=userRouter