const mongoose = require("mongoose");
const documentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    originalFileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    mimeType: { type: String, required: true },
    publicId: { type: String, required: true },
    fileSize: { type: Number, required: true },
    subject: {
      type: String,
      required: true,
    },
    pageCount: {
      type: Number,
      default: 0,
    },

    processingError: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      enum: ["processing", "ready", "failed"],
      default: "processing",
    },
  },
  { timestamps: true },
);
module.exports = mongoose.model("Document", documentSchema);
