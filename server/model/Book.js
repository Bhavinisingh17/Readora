
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  genre: {
    type: String,
    required: true
  },
  coverImage: {
    type: String
  },
  language: {
    type: String,
    default: "English"
  },
  publishedYear: {
    type: Number
  },
  rent: {
  type: Number,
  required: true
},

duration: {
  type: Number,
  required: true
}
}, { timestamps: true });

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
