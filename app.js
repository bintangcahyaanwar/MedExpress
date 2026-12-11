'use strict';

const express = require('express');
const session = require('express-session');
const path = require('path');
const routes = require('./routes');
const helper = require('./helpers/helper');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));

app.use(session({
  secret: 'medexpress-rahasia',
  resave: false,
  saveUninitialized: false,
  cookie: { sameSite: 'lax' }
}));

// Siapkan data umum untuk semua view EJS
app.use(function(req, res, next) {
  const currentUser = req.session.user || null;

  res.locals.user = currentUser;
  res.locals.isAdmin = currentUser ? currentUser.role === 'Admin' : false;
  res.locals.helper = helper;
  res.locals.title = 'MedExpress';
  res.locals.success = req.query.success || null;
  res.locals.error = req.query.error || null;
  res.locals.errors = [];

  next();
});

app.use('/', routes);

// Middleware penanganan error umum
app.use(function(err, req, res, next) {
  console.log(err);
  res.render('error', {
    title: 'Terjadi Kesalahan',
    message: err.message
  });
});

app.listen(PORT, function() {
  console.log(`MedExpress berjalan di http://localhost:${PORT}`);
});