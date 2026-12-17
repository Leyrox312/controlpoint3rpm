const { Op } = require('sequelize');
const { sequelize, User, Ad, syncDatabase } = require('./models');

async function runQueries() {
  await syncDatabase();

  console.log('\n1. Все объявления с авторами');
  console.log(JSON.stringify(await Ad.findAll({ include: [{ model: User, as: 'author' }] }), null, 2));

  console.log('\n2. Объявления пользователя по email');
  const userByEmail = await User.findOne({ where: { email: 'anna@example.com' } });
  console.log(JSON.stringify(await Ad.findAll({ where: { userId: userByEmail.id }, include: [{ model: User, as: 'author' }] }), null, 2));

  console.log('\n3. Объявления дешевле 5000');
  console.log(JSON.stringify(await Ad.findAll({ where: { price: { [Op.lt]: 5000 } } }), null, 2));

  console.log('\n4. Созданное объявление');
  const createdAd = await Ad.create({ title: 'Стол письменный', price: 6000, userId: userByEmail.id });
  console.log(JSON.stringify(createdAd, null, 2));

  console.log('\n5. Пользователь по email');
  console.log(JSON.stringify(await User.findOne({ where: { email: 'maria@example.com' } }), null, 2));

  console.log('\nДополнительно: findByPk()');
  console.log(JSON.stringify(await Ad.findByPk(createdAd.id), null, 2));

  await sequelize.close();
}

runQueries().catch(async (error) => {
  console.error(error);
  await sequelize.close();
  process.exitCode = 1;
});
