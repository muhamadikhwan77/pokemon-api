"use strict";

const { DATE } = require("sequelize");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "Users",
      [
        {
          title: "User 1",
          description: "User 1 desription",
          deletedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          title: "User 2",
          description: "User 1 desription",
          deletedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          title: "User 3",
          description: "User 1 desription",
          deletedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Users", null, {});
  },
};
