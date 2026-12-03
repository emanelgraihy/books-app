const Book = require('../models/Book');

// عرض كل الكتب
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.render('index', { books });
  } catch (err) {
    res.status(500).send('Error loading books');
  }
};

// عرض فورم الإضافة
exports.showAddForm = (req, res) => {
  res.render('add');
};

// إضافة كتاب جديد
exports.addBook = async (req, res) => {
  try {
    await Book.create({
      title: req.body.title,
      author: req.body.author,
      year: req.body.year,
      price: req.body.price
    });
    res.redirect('/');
  } catch (err) {
    res.status(400).send('Error adding book');
  }
};

// عرض فورم التعديل
exports.showEditForm = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    res.render('edit', { book });
  } catch (err) {
    res.status(404).send('Book not found');
  }
};

// تعديل كتاب
exports.updateBook = async (req, res) => {
  try {
    await Book.findByIdAndUpdate(req.params.id, {
      title: req.body.title,
      author: req.body.author,
      year: req.body.year,
      price: req.body.price
    });
    res.redirect('/');
  } catch (err) {
    res.status(400).send('Error updating book');
  }
};

// حذف كتاب
exports.deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    res.status(400).send('Error deleting book');
  }
};
