const { DataTypes } = require('sequelize');

module.exports = (sequelize) =>
  sequelize.define(
    'Ad',
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: 'ads',
    },
  );
