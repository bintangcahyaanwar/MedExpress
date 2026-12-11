'use strict';

function isLoggedIn(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.redirect('/login?error=' + encodeURIComponent('Silakan login terlebih dahulu'));
  }
}

function isAdmin(req, res, next) {
  if (req.session.user && req.session.user.role === 'Admin') {
    next();
  } else {
    res.redirect('/diseases?error=' + encodeURIComponent('Hanya Admin yang dapat mengelola data penyakit'));
  }
}

module.exports = {
  isLoggedIn,
  isAdmin
};