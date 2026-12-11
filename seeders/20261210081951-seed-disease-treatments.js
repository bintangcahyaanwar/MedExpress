'use strict';

const data = require('../data/diseaseTreatments.json').map(el => {
  return { ...el, createdAt: new Date(), updatedAt: new Date() };
});

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('DiseaseTreatments', data);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('DiseaseTreatments', null, { truncate: true, cascade: true, restartIdentity: true });
  }
};
