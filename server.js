const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require("./config/db");
const studentRoute = require('./routes/studentRoutes');
const authRouter = require('./routes/AuthRoutes');
const userRouter = require('./routes/UserRoutes');
 
dotenv.config();
const app = express();
// Connect to DB
connectDB();

app.use(cors())
app.use(express.json());

// app.use("/student",studentRoute);
app.use("/user",authRouter);
app.use("/user",userRouter)

const Port = process.env.PORT || 3001;
app.listen(Port, () => console.log(`http://localhost:${Port}`));
 