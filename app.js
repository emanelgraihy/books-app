const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const bookRoutes = require('./routes/bookRoutes');

const app = express();

// الاتصال بقاعدة البيانات MongoDB
mongoose
  .connect('mongodb://127.0.0.1:27017/booksDB')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log('MongoDB connection error:', err));

app.set('view engine', 'ejs');                         // استخدام EJS للصفحات
app.use(express.urlencoded({ extended: true }));       // قراءة بيانات الفورم
app.use(express.static('public'));                     // ملفات CSS
app.use(methodOverride('_method'));                    // السماح بـ PUT و DELETE من الفورم

app.use('/', bookRoutes);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
