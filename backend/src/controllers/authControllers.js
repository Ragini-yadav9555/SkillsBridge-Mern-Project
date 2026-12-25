import userModel from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).send({
      suceess: false,
      message: "All fields are required!!!",
    });
  }
  const userData = await userModel.findOne({ email: email });
  if (userData) {
    return res.status(400).send({
      success: false,
      message: "User already exists!!!",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new userModel({
    name: name,
    email: email,
    password: hashedPassword,
    role: "client",
  });
  const newUserData = await newUser.save();

  return res.send({
    success: true,
    message: "User Registered Successfully...",
    data: newUserData,
  });
}
async function login(req, res) {
  const { email, password } = req.body;
  const userData = await userModel.findOne({ email: email });

  if (!userData) {
    return res.status(400).send({
      success: false,
      message: "Invalid Email or Password",
    });
  }
  const dbPassword = userData.password;
  const isPasswordMatch = await bcrypt.compare(password, dbPassword);

  if (!isPasswordMatch) {
    return res.status(400).send({
      success: false,
      message: "Invalid Email or Password",
    });
  }

  const jwtPayload = {
    name: userData.name,
    email: userData.email,
    userId: userData._id,
    role: userData.role,
  };
  const token = jwt.sign(jwtPayload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRY,
  });

  const isProduction = process.env.MODE == "production";

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });

  return res.send({
    success: true,
    message: "Login Successfully...",
    data: jwtPayload,
  });
}

async function logout(req, res) {
  res.clearCookie("token");
  return res.send({ success: true, message: "Logout Successfully..." });
}
async function getMe(req, res) {
  return res.send({ success: true, message: "Success", data: req.user });
}

export { register, login, logout, getMe };
