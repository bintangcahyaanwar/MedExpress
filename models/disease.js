'use strict';
const { Model, Op } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Disease extends Model {
    static associate(models) {
      Disease.belongsTo(models.Symtom, { foreignKey: 'SymtompId' });
      Disease.belongsTo(models.User, { foreignKey: 'UserId' });
      Disease.belongsToMany(models.Treatment, {
        through: models.DiseaseTreatment,
        foreignKey: 'DiseaseId',
        otherKey: 'TreatmentId'
      });
    }

    static getDiseases(search, sort) {
      const { Symtom, User, Profile, Treatment } = sequelize.models;
      const options = {
        include: [
          Symtom,
          {
            model: User,
            attributes: ['id', 'email'],
            include: { model: Profile, attributes: ['id', 'fullName'] }
          },
          Treatment
        ],
        order: [['id', 'ASC']]
      };

      if (search) {
        options.where = { name: { [Op.iLike]: `%${search}%` } };
      }

      if (sort === 'asc' || sort === 'desc') {
        options.order = [['level', sort.toUpperCase()], ['id', 'ASC']];
      }

      return Disease.findAll(options);
    }

    totalPrice() {
      let total = 0;
      const treatments = this.Treatments || [];
      for (const treatment of treatments) {
        total += treatment.price || 0;
      }
      return total;
    }
  }

  Disease.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Nama penyakit wajib diisi' },
        notEmpty: { msg: 'Nama penyakit wajib diisi' }
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notNull: { msg: 'Deskripsi wajib diisi' },
        notEmpty: { msg: 'Deskripsi wajib diisi' }
      }
    },
    level: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: { msg: 'Level wajib diisi' },
        isInt: { msg: 'Level harus berupa angka bulat' },
        min: { args: [1], msg: 'Level minimal 1' }
      }
    },
    SymtompId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { notNull: { msg: 'Gejala wajib dipilih' } }
    }
  }, {
    sequelize,
    modelName: 'Disease'
  });

  return Disease;
};