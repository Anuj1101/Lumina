const express=require('express');
const { registerUser, loginUser, userProfile } = require('../controller/authController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const router=express.Router();

router.post("/register",registerUser);
router.post('/login',loginUser);
router.get('/me',authMiddleware,roleMiddleware("Student"),userProfile);

module.exports=router;