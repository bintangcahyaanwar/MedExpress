'use strict';

const data = require('../data/symtoms.json').map(el => {
  return { ...el, createdAt: new Date(), updatedAt: new Date() };
});

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Symtoms', data);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Symtoms', null, { truncate: true, cascade: true, restartIdentity: true });
  }
};
