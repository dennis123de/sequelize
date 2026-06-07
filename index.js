const express = require('express');
const dotenv = require('dotenv');
const seqCon = require('./config/db');
const User = require('./src/models/userModel');
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const userRoute = require("./src/routes/userRoute")


// User

app.use("/school/v1/", userRoute);

app.listen(port, async() => { 
 try {
  await seqCon.authenticate();
  console.log('Connection has been established successfully.');
  await seqCon.sync(
    // {force: true}
)
  console.log("it is already synced")
} catch (error) {
  console.error('Unable to connect to the database:', error);
}});