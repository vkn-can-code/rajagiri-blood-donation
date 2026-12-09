'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class DeviceToken extends Model {
    static associate(models) {
      DeviceToken.belongsTo(models.User, { foreignKey: 'user_id' });
    }
  }
  DeviceToken.init({
    user_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Users', key: 'id' } },
    token: { type: DataTypes.STRING(4096), allowNull: false, unique: true },
    platform: { type: DataTypes.STRING(16), allowNull: false },
    app_version: { type: DataTypes.STRING(32), allowNull: true },
    last_seen_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  }, {
    sequelize,
    modelName: 'DeviceToken',
    tableName: 'device_tokens',
    underscored: true,
  });
  return DeviceToken;
};
