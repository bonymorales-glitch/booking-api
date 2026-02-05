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

test("POST /reviews -> debe crear un review", async () => {
    const data = { rating: 4, comment: "comida saludable", userId: 1, hotelId: 1 };
    const res = await request(app).post('/api/reviews').send(data).set('Authorization', `Bearer ${token}`);
    id = res.body.id;
    expect(res.status).toBe(201); // created
    expect(res.body.rating).toBe(data.rating);
    expect(res.body.comment).toBe(data.comment);
    console.log(res.body);
});


test("GET /reviews -> debe retornar todas los reviews", async () => {
  const res = await request(app).get('/api/reviews').set('Authorization', `Bearer ${token}`).query({ offset: 0, perPage: 10 });
  expect(res.status).toBe(200); // ok
  //expect(res.body).toBeInstanceOf(Array); //verifica  si es una instancia de un arreglo
  expect(res.body).toHaveProperty('total');
  expect(res.body).toHaveProperty('results');
  expect(Array.isArray(res.body.results)).toBe(true);
  console.log(res.body);
});


test('GET /reviews/:id -> debe retornar un review', async () => {
  const res = await request(app).get(`/api/reviews/${id}`).set('Authorization', `Bearer ${token}`).query({ offset: 0, perPage: 10 });
  expect(res.status).toBe(200); // ok
  expect(res.body.id).toBeDefined();
  console.log(res.body);
});


test("PUT /reviews/:id -> debe actualizar un review por id", async () => {
  const data = { comment: "Comida saludable y deliciosa" };
  const res = await request(app).put(`/api/reviews/${id}`).send(data).set('Authorization', `Bearer ${token}`);
  expect(res.status).toBe(200);
  expect(res.body.comment).toBe(data.comment);
  console.log(res.body);
});


test('DELETE /reviews/:id -> debe eliminar un review', async () => {
  const res = await request(app).delete(`/api/reviews/${id}`).set('Authorization', `Bearer ${token}`);
  console.log('Este es el Id del review eliminado:', id);
  expect(res.status).toBe(204); // ok

});