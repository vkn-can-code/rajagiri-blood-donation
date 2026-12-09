'use strict';

// NEX-47 / B4: migration 20260206061958 is recorded in SequelizeMeta, but the columns are
// missing from RequestResponses in schema.sql and the dev DB. Only the enum type exists.
// This re-adds them idempotently so the model attributes (and grantCertificate) work.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      DO $$ BEGIN
        CREATE TYPE "enum_RequestResponses_certificate_status" AS ENUM ('none', 'uploaded', 'granted');
      EXCEPTION WHEN duplicate_object THEN NULL;
      END $$;
    `);
    await queryInterface.sequelize.query(`
      ALTER TABLE "RequestResponses"
        ADD COLUMN IF NOT EXISTS certificate_status "enum_RequestResponses_certificate_status" NOT NULL DEFAULT 'none',
        ADD COLUMN IF NOT EXISTS certificate_url VARCHAR(255);
    `);
  },

  // No-op: the columns belong to 20260206061958. Dropping them here would undo that migration too.
  async down() {}
};
