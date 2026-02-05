import sequelize from '../src/db/connect.js';

beforeAll(async () => {
  await sequelize.sync({ alter: false, force: false }); //abre la conexion cuando se corra un test
});

afterAll(async () => {
  await sequelize.close(); //cierra la conexion despues de correr todos los tests
});