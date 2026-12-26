const Book = require("../model/Book");

const getBooks = async (req, res) => {
    try{
            const books = await Book.find();
      res.status(200).json({
      success: true,
      count: books.length,
      books
    });
    }catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
}
}

const getbookbyid = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(200).json({
      success: true,
      book
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


module.exports = { getBooks, getbookbyid };