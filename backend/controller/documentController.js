const Document = require("../models/Document");
const uploadToCloudinary = require("../utils/uploadToCloudinary");
const cloudinary = require("../config/cloudinary");
const pythonApi = require("../utils/pythonApi");
const uploadDocument = async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: "no file found", success: false });
    }
    const cloudinaryResponse = await uploadToCloudinary(file.buffer);
    const document = await Document.create({
      title: req.body.title,
      uploadedBy: req.user.id,
      subject: req.body.subject,
      originalFileName: file.originalname,
      fileUrl: cloudinaryResponse.secure_url,
      publicId: cloudinaryResponse.public_id,
      mimeType: req.file.mimetype,
      fileSize: req.file.size,
      status: "ready",
    });
    return res.status(201).json({
      success: true,
      message: "Document uploaded successfully",
      data: document,
    });
  } catch (err) {
    return res.status(500).json({
      message: "got some error in uploading file",
      error: err,
    });
  }
};
const getDoc = async (req, res) => {
  const docs = await Document.find({ uploadedBy: req.user.id });
  if (!docs || docs.count == 0) {
    return res.status(400).json({
      message: "no documents found",
      success: false,
    });
  }
  return res.status(200).json({
    message: "documents found",
    success: true,
    docs,
  });
};
const deleteDoc = async (req, res) =>{
  try {
    const document=await Document.findById(req.params.id);
    if(!document)return res.status(400).json({
      message:"no ducument found",
      success:false,
    })
    if(document.uploadedBy.toString()!==req.user.id)return res.status(403).json({
      message:"You are not authorised to delete data",
      success:false
    })
    await document.deleteOne();
    return res.status(200).json({
      message:"document deleted successfully",
      success:true
    })
  } catch (err) {
    res.status(400).json({
      message:"error in deletion",
      success:false,
      error:err.message
    })
  }
}
const processDocument=async(req,res)=>{
  try {
    const id=req.params.id;
    if(!id)return res.status(400).json({
      message:'no id found',
      success:false
    })
    const doc= await Document.findById(id);
    if(!doc){
      return res.status(404).json({
        message:"no document found with this id",
        success:false
      })
    }
    if(doc.uploadedBy.toString()!==req.user.id){
      return res.status(403).json({
        message:"you are not authorised to process this document",
        success:false
      })
    }
    const response=await pythonApi.post(`/process`,{fileUrl:doc.fileUrl,documentId:doc._id});
    if(!response.data.success)return res.status(400).json({
      message:response.data.message,
      success:false
    })
    return res.status(200).json({
      message:response.data.message,
      success:true
    })
  } catch (err) {
    return res.status(500).json({message:"found error in processsing",
      error:err.message,
      success:false
    })
  }
}
module.exports = { uploadDocument, getDoc ,deleteDoc,processDocument};
