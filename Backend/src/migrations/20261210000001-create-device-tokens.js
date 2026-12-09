'use strict';
// NEX-67 / P1.2: FCM device tokens, one row per device token.
// `token` is globally unique: a token belongs to one physical app install, and
// POST /api/devices rebinds it to whoever is logged in on that device now.
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('device_tokens', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      token: { type: Sequelize.STRING(4096), allowNull: false, unique: true },
      platform: { type: Sequelize.STRING(16), allowNull: false },
      app_version: { type: Sequelize.STRING(32), allowNull: true },
      last_seen_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
    });
    await queryInterface.addIndex('device_tokens', ['user_id', 'last_seen_at'], {
      name: 'device_tokens_user_id_last_seen_at',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('device_tokens');
  },
};
