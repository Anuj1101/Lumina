const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const jwt= require("jsonwebtoken");
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log("hii i am the dev");
    if (!name || !email || !password) {
      return res.status(401).json({
        message: "all the credentials required",
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      email,
      password: hashPassword,
      role,
    });
    return res.status(201).json({
      message: "registered successfully",
      user: newUser,
    });
  } catch (err) {
    res.status(500).json({
      message: "server error",
      error: err.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "all fields required",
      });
    }
    const user = await User.findOne({email})
    if (!user) {
      return res.status(400).json({
        message: "user not found",
      });
    }
    const isMatched = await bcrypt.compare(password, user.password);
    if (!isMatched) {
      return res.status(400).json({
        message: "incorrect password",
      });
    }
    const token=await jwt.sign({
      id:user._id,
      name:user.name,
      email:user.email,
      role:user.role
    },process.env.SECRET_KEY,{expiresIn:"2d"})


    const userData=user.toObject();
    delete userData.password;
    return res.status(200).json({
      message: "user logged in successfully",
      token,
      user: userData,
    });
  } catch (err) {
    res.status(500).json({
      message: "got some error in backend",
      error: err.message,
    });
  }
};

const userProfile=(req,res)=>{
  const user=req.user;
  res.status(200).json({
    message:"welcome to the profile",
    user
  });
  console.log(user);

}
module.exports = { registerUser,loginUser ,userProfile};
