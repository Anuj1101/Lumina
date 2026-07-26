const express=require('express');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const upload=require('../middleware/upload');
const {uploadDocument,getDoc, deleteDoc, processDocument}=require('../controller/documentController')
const router=express.Router();


router.post('/upload',authMiddleware,roleMiddleware("Teacher"),upload.single('file'),uploadDocument);
router.post('/processDoc/:id',authMiddleware,roleMiddleware("Teacher"),processDocument);
router.get('/userdoc',authMiddleware,roleMiddleware("Teacher"),getDoc)
router.delete('/:id',authMiddleware,roleMiddleware("Teacher"),deleteDoc)
module.exports=router