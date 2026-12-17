const path = require('path');
const { Sequelize } = require('sequelize');
const sqlite3 = require('./sqlite3');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  dialectModule: sqlite3,
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false,
});

const User = require('./User')(sequelize);
const Ad = require('./Ad')(sequelize);

User.hasMany(Ad, { foreignKey: 'userId', as: 'ads', onDelete: 'CASCADE' });
Ad.belongsTo(User, { foreignKey: 'userId', as: 'author' });

const syncDatabase = () => sequelize.sync();

module.exports = {
  sequelize,
  User,
  Ad,
  syncDatabase,
};
