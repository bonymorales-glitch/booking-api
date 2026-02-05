import request from 'supertest';
import app from '../src/app.js';

let token;
let id;

beforeAll(async () => {
  const loginRes = await request(app)
    .post('/api/users/login')
    .send({
      email: 'castillo@correo.com',
      password: '12345'
    });

  token = loginRes.body.token;
});

test("POST /hotels -> debe crear un hotel", async () => {
    const data = { name: "California", description: "Hotel musical", price: 1200, address: "cl 23 con ave 23", lat: 3.9019, long: -79.1234, cityId: 1 };
    const res = await request(app).post('/api/hotels').send(data).set('Authorization', `Bearer ${token}`);
    id = res.body.id;
    expect(res.status).toBe(201); // created
    expect(res.body.name).toBe(data.name);
    expect(res.body.description).toBe(data.description);
    console.log(res.body);
});


test("GET /hotels -> debe retornar todas los hoteles", async () => {
  const res = await request(app).get('/api/hotels');
  expect(res.status).toBe(200); // ok
  expect(res.body).toBeInstanceOf(Array); //verifica  si es una instancia de un arreglo
  console.log(res.body);
});


test('GET /hotels/:id -> debe retornar un hotel', async () => {
  const res = await request(app).get(`/api/hotels/${id}`)
  expect(res.status).toBe(200); // ok
  expect(res.body.id).toBeDefined();
  console.log(res.body);
});


test("PUT /hotels/:id -> debe actualizar un hotel por id", async () => {
  const data = { name: "California 2" };
  const res = await request(app).put(`/api/hotels/${id}`).send(data).set('Authorization', `Bearer ${token}`);
  expect(res.status).toBe(200);
  expect(res.body.name).toBe(data.name);
  console.log(res.body);
});


test('DELETE /hotels/:id -> debe eliminar un hotel', async () => {
  const res = await request(app).delete(`/api/hotels/${id}`).set('Authorization', `Bearer ${token}`);
  console.log('Este es el Id del hotel eliminado:', id);
  expect(res.status).toBe(204); // ok

});
