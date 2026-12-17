const { sequelize, User, Ad, syncDatabase } = require('./models');

async function seed() {
  await syncDatabase();
  await Ad.destroy({ where: {} });
  await User.destroy({ where: {} });

  await User.bulkCreate([
    { name: 'Анна Иванова', email: 'anna@example.com' },
    { name: 'Илья Петров', email: 'ilya@example.com' },
    { name: 'Мария Смирнова', email: 'maria@example.com' },
    { name: 'Дмитрий Соколов', email: 'dmitry@example.com' },
  ]);
  const users = await User.findAll({ order: [['id', 'ASC']] });

  await Ad.create({ title: 'Кресло офисное', price: 4500, userId: users[0].id });
  await Ad.create({ title: 'Ноутбук Lenovo', price: 32000, userId: users[1].id });
  await Ad.create({ title: 'Горный велосипед', price: 18500, userId: users[2].id });
  await Ad.create({ title: 'Книга по JavaScript', price: 1200, userId: users[0].id });
  await Ad.create({ title: 'Клавиатура механическая', price: 4800, userId: users[3].id });

  console.log('База заполнена: 4 пользователя и 5 объявлений.');
  await sequelize.close();
}

seed().catch(async (error) => {
  console.error(error);
  await sequelize.close();
  process.exitCode = 1;
});
