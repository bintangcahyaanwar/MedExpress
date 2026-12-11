'use strict';

const bcrypt = require('bcryptjs');

// bulkInsert tidak menjalankan hooks, jadi password di-hash manual di sini
const data = require('../data/users.json').map(el => {
  return {
    ...el,
    password: bcrypt.hashSync(el.password, 10),
    createdAt: new Date(),
    updatedAt: new Date()
  };
});

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Users', data);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, { truncate: true, cascade: true, restartIdentity: true });
  }
};
