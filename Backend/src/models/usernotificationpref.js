'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserNotificationPref extends Model {
    static associate(models) {
      UserNotificationPref.belongsTo(models.User, { foreignKey: 'user_id' });
    }
  }
  UserNotificationPref.init({
    user_id: { type: DataTypes.INTEGER, primaryKey: true, references: { model: 'Users', key: 'id' } },
    push_enabled: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    quiet_start: { type: DataTypes.TIME, allowNull: true },
    quiet_end: { type: DataTypes.TIME, allowNull: true },
    tz: { type: DataTypes.STRING(64), allowNull: false, defaultValue: 'Asia/Kolkata' },
    unavailable_until: { type: DataTypes.DATEONLY, allowNull: true },
    critical_bypass_ok: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  }, {
    sequelize,
    modelName: 'UserNotificationPref',
    tableName: 'user_notification_prefs',
    underscored: true,
  });
  return UserNotificationPref;
};
