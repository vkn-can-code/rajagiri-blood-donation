'use strict';
// NEX-67 / P1.3b: seed the notification-rule keys in SystemSettings with their defaults.
// Values are copied here (not imported) so this migration stays stable if defaults change later.
// Existing keys are left untouched, so re-running is safe.
const SEED = {
  'notification_rules.cooldown_days': 90,
  'notification_rules.radius_km': { normal: 25, high: 50, critical: null },
  'notification_rules.include_donors_without_location': true,
  'notification_rules.default_quiet_hours': { start: '22:00', end: '07:00' },
  'notification_rules.critical_bypass_quiet_hours': false,
  'notification_rules.daily_push_cap': 3,
  'notification_rules.max_pushes_per_request': 1,
  'notification_rules.volunteer_cap_multiplier': 3,
};

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const sequelize = queryInterface.sequelize;
    await sequelize.transaction(async (transaction) => {
      for (const [key, value] of Object.entries(SEED)) {
        await sequelize.query(
          `INSERT INTO "SystemSettings" (key, value, type, "createdAt", "updatedAt")
           SELECT :key, :value, 'json', now(), now()
           WHERE NOT EXISTS (SELECT 1 FROM "SystemSettings" WHERE key = :key)`,
          { replacements: { key, value: JSON.stringify(value) }, transaction }
        );
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(
      `DELETE FROM "SystemSettings" WHERE key IN (:keys)`,
      { replacements: { keys: Object.keys(SEED) } }
    );
  },
};
