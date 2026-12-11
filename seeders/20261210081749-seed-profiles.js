'use strict';

const data = require('../data/profiles.json').map(el => {
  return { ...el, createdAt: new Date(), updatedAt: new Date() };
});

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Profiles', data);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Profiles', null, { truncate: true, cascade: true, restartIdentity: true });
  }
};
