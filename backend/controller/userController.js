const userModel = require("../model/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Home = async (req, res) => {
  res.send("Ok");
};

const Auth = async (req, res) => {
  const token = req.header("usertoken");

  const verified = jwt.verify(token, "raj1234");

  console.log(verified.id);

  const User = await userModel.findById(verified.id);
  console.log(User);

  res.send({ user: User });
};

const SignUp = async (req, res) => {
  const { name, email, password } = req.body;

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const User = await userModel.create({
    name: name,
    email: email,
    password: hashedPassword,
  });
  res.status(200).json({ msg: "You are Succesfully Registered!" });
};

const Login = async (req, res) => {
  const { email, password } = req.body;
  const User = await userModel.findOne({ email: email });

  if (!User) {
    res.send("Invalid User");
  }

  const validPassword = await bcrypt.compare(password, User.password);

  if (!validPassword) {
    res.send("Invalid Passwaor!");
  }

  const token = await jwt.sign({ id: User._id }, "raj1234", {
    expiresIn: "7 days",
  });

  res.send({ token: token });
};

module.exports = { Home, SignUp, Login, Auth };
