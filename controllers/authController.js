'use strict';

const { User, Profile, sequelize } = require('../models');

class AuthController {
  static landing(req, res) {
    res.render('landing', { title: 'Beranda' });
  }

  static registerForm(req, res) {
    res.render('register', { title: 'Register', errors: [], values: {} });
  }

  static async register(req, res) {
    try {
      const { email, password, fullName, phoneNumber, birthDate, gender, bloodType } = req.body;

      const user = User.build({
        email: email ? email.trim() : null,
        password: password || null,
        role: 'Patient'
      });

      const profile = Profile.build({
        fullName: fullName ? fullName.trim() : null,
        phoneNumber: phoneNumber ? phoneNumber.trim() : null,
        birthDate: birthDate || null,
        gender: gender || null,
        bloodType: bloodType || null
      });

      const validationErrors = [];

      try {
        await user.validate();
      } catch (err) {
        if (err.name === 'SequelizeValidationError') {
          err.errors.forEach(function(el) {
            validationErrors.push(el.message);
          });
        } else {
          throw err;
        }
      }

      try {
        await profile.validate();
      } catch (err) {
        if (err.name === 'SequelizeValidationError') {
          err.errors.forEach(function(el) {
            validationErrors.push(el.message);
          });
        } else {
          throw err;
        }
      }

      if (validationErrors.length > 0) {
        return res.render('register', {
          title: 'Register',
          errors: validationErrors,
          values: req.body
        });
      }

      await sequelize.transaction(async function(t) {
        const createdUser = await User.create({
          email: user.email,
          password: user.password,
          role: 'Patient'
        }, { transaction: t });

        await Profile.create({
          fullName: profile.fullName,
          phoneNumber: profile.phoneNumber,
          birthDate: profile.birthDate,
          gender: profile.gender,
          bloodType: profile.bloodType,
          UserId: createdUser.id
        }, { transaction: t });
      });

      res.redirect('/login?success=' + encodeURIComponent('Registrasi berhasil, silakan login'));
    } catch (err) {
      if (err.name === 'SequelizeValidationError') {
        const errors = err.errors.map(function(el) {
          return el.message;
        });
        return res.render('register', { title: 'Register', errors, values: req.body });
      }
      if (err.name === 'SequelizeUniqueConstraintError') {
        return res.render('register', { title: 'Register', errors: ['Email sudah terdaftar'], values: req.body });
      }
      console.log(err);
      res.send(err);
    }
  }

  static loginForm(req, res) {
    res.render('login', { title: 'Login', errors: [], email: '' });
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.render('login', {
          title: 'Login',
          errors: ['Email dan password wajib diisi'],
          email: email || ''
        });
      }

      const user = await User.findOne({ where: { email: email.trim() } });
      if (!user || !user.isPasswordValid(password)) {
        return res.render('login', {
          title: 'Login',
          errors: ['Email atau password salah'],
          email: email || ''
        });
      }

      req.session.user = {
        id: user.id,
        email: user.email,
        role: user.role
      };

      res.redirect('/diseases');
    } catch (err) {
      console.log(err);
      res.send(err);
    }
  }

  static logout(req, res) {
    req.session.destroy((err) => {
      if (err) {
        console.log(err);
        return res.send(err);
      }
      res.redirect('/login?success=' + encodeURIComponent('Anda berhasil logout'));
    });
  }
}

module.exports = AuthController;