const express = require("express");
const route = express.Router();
const userController = require("../controller/userController");

route.get("/", userController.Home);

route.post("/signup", userController.SignUp);
route.post("/login", userController.Login);
route.post("/auth",userController.Auth)

module.exports = route;
