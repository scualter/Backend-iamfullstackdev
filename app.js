require('dotenv').config(); 

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo conectado"))
  .catch(err => console.log(err));

const taskRoutes = require("./routes/taskRoutes");
app.use("/", taskRoutes);

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});