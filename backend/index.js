const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const route = require("./route/userRoutes");
require("dotenv").config();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.DBCON).then(() => {
  console.log("Database successfully connected");
});

app.use("/", route);

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`Server running on port : ${port}`);
});
