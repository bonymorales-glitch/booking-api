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

test("POST /cities -> debe crear una ciudad", async () => {
    const data = {name: "Puebla", country: "Mexico", country_id: "Mx"};
    const res = await request(app).post('/api/cities').send(data).set('Authorization', `Bearer ${token}`);
    id = res.body.id;
    expect(res.status).toBe(201); // created
    expect(res.body.name).toBe(data.name);
    console.log(res.body);
});

test("GET /cities -> debe retornar todas las ciudades", async () => {
  const res = await request(app).get('/api/cities');
  expect(res.status).toBe(200); // ok
  expect(res.body).toBeInstanceOf(Array); //verifica  si es una instancia de un arreglo
  console.log(res.body);
});


test('GET /cities/:id -> debe retornar todas las ciudades', async () => {
  const res = await request(app).get(`/api/cities/${id}`).set('Authorization', `Bearer ${token}`);
  expect(res.status).toBe(200); // ok
  expect(res.body.id).toBeDefined();
  console.log(res.body);
});

test("PUT /cities/:id -> debe actualizar una ciudad por id", async () => {
  const data = {name: "Puebla 2" };
  const res = await request(app).put(`/api/cities/${id}`).send(data).set('Authorization', `Bearer ${token}`);
  //console.log(res.status);
   expect(res.status).toBe(200);
  expect(res.body.name).toBe(data.name);
  console.log(res.body);
});


test('DELETE /cities/:id -> debe eliminar una ciudad', async () => {
  const res = await request(app).delete(`/api/cities/${id}`).set('Authorization', `Bearer ${token}`);
  console.log('Este es el Id da la ciudad eliminada:', id);
  expect(res.status).toBe(204); // ok

});
