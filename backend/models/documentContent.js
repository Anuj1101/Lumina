const mongoose = require("mongoose");

const pageSchema = new mongoose.Schema(
  {
    pageNumber: {
      type: Number,
      required: true,
    },

    text: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const documentContentSchema = new mongoose.Schema(
  {
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
      required: true,
      unique: true,
    },

    pages: {
      type: [pageSchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "DocumentContent",
  documentContentSchema
);