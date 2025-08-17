const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const studentRoute = require('./routes/studentRoutes');
 
dotenv.config();
const app = express();

app.use(cors())
app.use(express.json());

app.use("/student",studentRoute);

const Port = process.env.PORT || 3001;
app.listen(Port, () => console.log(`http://localhost:${Port}`));
 