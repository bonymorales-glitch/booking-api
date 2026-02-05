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

test("POST /bookings -> debe crear un booking", async () => {
    const data = {cheking: "2026-02-18", chekout: "2026-02-20", hotelId: 1};
    const res = await request(app).post('/api/bookings').send(data).set('Authorization', `Bearer ${token}`);
    id = res.body.id;
    expect(res.status).toBe(201); // created
    expect(res.body.cheking).toBe(data.cheking);
    console.log(res.body);
});

test("GET /bookings -> debe retornar todas los bookings", async () => {
  const res = await request(app).get('/api/bookings').set('Authorization', `Bearer ${token}`);
  expect(res.status).toBe(200); // ok
  expect(res.body).toBeInstanceOf(Array); //verifica  si es una instancia de un arreglo
  console.log(res.body);
});


test('GET /bookings/:id -> debe retornar un booking', async () => {
  const res = await request(app).get(`/api/bookings/${id}`).set('Authorization', `Bearer ${token}`);
  expect(res.status).toBe(200); // ok
  expect(res.body.id).toBeDefined();
  console.log(res.body);
});

test("PUT /bookings/:id -> debe actualizar un booking por id", async () => {
  const data = {cheking: "2026-02-15", chekout: "2026-02-21", hotelId: 1};
  const res = await request(app).put(`/api/bookings/${id}`).send(data).set('Authorization', `Bearer ${token}`);
  //console.log(res.status);
   expect(res.status).toBe(200);
  expect(res.body.cheking).toBe(data.cheking);
  console.log(res.body);
});


test('DELETE /bookings/:id -> debe eliminar un booking', async () => {
  const res = await request(app).delete(`/api/bookings/${id}`).set('Authorization', `Bearer ${token}`);
  console.log('Este es el Id del booking eliminado:', id);
  expect(res.status).toBe(204); // ok

});
