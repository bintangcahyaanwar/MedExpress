'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Profile extends Model {
    static associate(models) {
      Profile.belongsTo(models.User, { foreignKey: 'UserId' });
    }
  }

  Profile.init({
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Nama lengkap wajib diisi' },
        notEmpty: {msg: 'Nama lengkap wajib diisi'}
      }
    },
    phoneNumber: {
      type: DataTypes.STRING(15),
      allowNull: false,
      validate: {
        notNull: { msg: 'Nomor telepon wajib diisi' },
        notEmpty: { msg: 'Nomor telepon wajib diisi' },
        isNumeric: { msg: 'Nomor telepon hanya boleh berisi angka' },
        len: { args: [10, 15], msg: 'Nomor telepon harus 10 sampai 15 digit' }
      }
    },
    birthDate: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        notNull: { msg: 'Tanggal lahir wajib diisi' },
        isDate: { msg: 'Tanggal lahir tidak valid' }
      }
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Gender wajib dipilih' },
        isIn: { args: [['Male', 'Female']], msg: 'Gender harus Male atau Female' }
      }
    },
    bloodType: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Golongan darah wajib dipilih' },
        isIn: { args: [['A', 'B', 'AB', 'O']], msg: 'Golongan darah harus A, B, AB, atau O' }
      }
    }
  }, {
    sequelize,
    modelName: 'Profile'
  });

  return Profile;
};