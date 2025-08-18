const express=require('express');
const { userRegister } = require('../controllers/AuthController');

const authRouter=express.Router();

authRouter.post('/register', userRegister);

module.exports=authRouter;