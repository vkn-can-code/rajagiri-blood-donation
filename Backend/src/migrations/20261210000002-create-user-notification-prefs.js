'use strict';
// NEX-67 / P1.3a: per-user notification preferences (one row per user, created on first PUT).
// quiet_start/quiet_end are local times in `tz`; both NULL means quiet hours are off.
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_notification_prefs', {
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: { model: 'Users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      push_enabled: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      quiet_start: { type: Sequelize.TIME, allowNull: true, defaultValue: '22:00' },
      quiet_end: { type: Sequelize.TIME, allowNull: true, defaultValue: '07:00' },
      tz: { type: Sequelize.STRING(64), allowNull: false, defaultValue: 'Asia/Kolkata' },
      unavailable_until: { type: Sequelize.DATEONLY, allowNull: true },
      critical_bypass_ok: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('user_notification_prefs');
  },
};
