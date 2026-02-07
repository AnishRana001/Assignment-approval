const express = require("express");
const mongoose = require("mongoose"); 
const app = express();
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


mongoose.connect('mongodb://localhost:27017/Project2')

  .then(() => console.log('Connected to MongoDB!'))
  .catch((err) => console.error('Error connecting to MongoDB:', err));


app.use("/", require("./Routes/adminroute"));


app.listen(3000, () => {
  console.log("Server started.....");
});