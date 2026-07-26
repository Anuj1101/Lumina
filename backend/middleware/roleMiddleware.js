const express = require("express");

const roleMiddleware = (role) => {
  return (req, res, next) => {
    try {
      if (role != req.user.role) {
        return res.status(400).json({ message: "Access denied" });
      }
      next()
    } catch (err) {
      res.status(400).json({ message: "got some error in role", error: err });
    }
  };
};
module.exports=roleMiddleware;