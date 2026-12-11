'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Symtom extends Model {
    static associate(models) {
      Symtom.hasMany(models.Disease, {
        foreignKey: 'SymtompId'
      });
    }
  }

  Symtom.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Nama gejala wajib diisi' },
        notEmpty: { msg: 'Nama gejala wajib diisi' }
      }
    }
  }, {
    sequelize,
    modelName: 'Symtom'
  });

  return Symtom;
};