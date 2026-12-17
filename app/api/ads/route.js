const { Ad, User, syncDatabase } = require('../../../models');

export async function GET() {
  await syncDatabase();
  const ads = await Ad.findAll({ include: [{ model: User, as: 'author' }] });
  return Response.json(JSON.parse(JSON.stringify(ads)));
}
