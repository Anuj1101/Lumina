const jwt = require("jsonwebtoken");
const express = require("express");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer "))
      return res.status(400).json({ message: "Invalid AuthHeader" });
    const token = authHeader.split(" ")[1];
    const decode = await jwt.verify(token, process.env.SECRET_KEY);

    req.user = decode;
    next();
  } 
  catch (err) {
    res.status(500).json({
        message:"authorization error",
        error:err.message
    })
  }
};
module.exports = authMiddleware;
