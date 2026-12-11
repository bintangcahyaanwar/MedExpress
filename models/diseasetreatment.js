'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class DiseaseTreatment extends Model {}

  DiseaseTreatment.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Status wajib diisi' },
        isIn: {
          args: [['Active', 'Completed', 'Scheduled']],
          msg: 'Status harus Active, Completed, atau Scheduled'
        }
      }
    },
    DiseaseId: {
      type: DataTypes.INTEGER
    },
    TreatmentId: {
      type: DataTypes.INTEGER
    }
  }, {
    sequelize,
    modelName: 'DiseaseTreatment'
  });

  return DiseaseTreatment;
};