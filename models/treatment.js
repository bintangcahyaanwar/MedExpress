'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Treatment extends Model {
    static associate(models) {
      Treatment.belongsToMany(models.Disease, {
        through: models.DiseaseTreatment,
        foreignKey: 'TreatmentId',
        otherKey: 'DiseaseId'
      });
    }
  }

  Treatment.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Nama treatment wajib diisi' },
        notEmpty: { msg: 'Nama treatment wajib diisi' }
      }
    },
    category: {
      type: DataTypes.STRING
    },
    instructions: {
      type: DataTypes.TEXT
    },
    price: {
      type: DataTypes.INTEGER
    }
  }, {
    sequelize,
    modelName: 'Treatment'
  });

  return Treatment;
};