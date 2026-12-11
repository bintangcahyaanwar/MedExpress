'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn('Treatments', 'instruction', 'instructions');
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn('Treatments', 'instructions', 'instruction');
  }
};
