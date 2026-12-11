'use strict';

const data = require('../data/treatments.json').map(el => {
  return { ...el, createdAt: new Date(), updatedAt: new Date() };
});

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Treatments', data);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Treatments', null, { truncate: true, cascade: true, restartIdentity: true });
  }
};
