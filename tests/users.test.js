import request from 'supertest';
import app from '../src/app.js';

let id;
let token;

test("POST /users -> debe crear un usuario", async () => {
    const data = { first_name: "Mercedez", last_name: "Durcal", email: "durcal@correo.com", password: "abc123", gender: "female"};
    const res = await request(app).post('/api/users').send(data);
    id = res.body.id;
    expect(res.status).toBe(201); // created
    expect(res.body.first_name).toBe(data.first_name);
    expect(res.body.email).toBe(data.email);
    expect(res.body).not.toHaveProperty('password'); //que no incluya la propiedad password
    console.log(res.body);
});

test("POST /users/login -> debe autenticar un usuario", async () => {
  const credentials = { email: "durcal@correo.com", password: "abc123" };
  const res = await request(app).post('/api/users/login').send(credentials);
  token = `Bearer ${res.body.token}`;
  expect(res.status).toBe(200);
  expect(res.body).toHaveProperty('token');
  expect(res.body).toHaveProperty('user');
  console.log(res.body);
});

test("GET /users -> debe retornar todas los usuarios", async () => {
  const res = await request(app).get('/api/users').set('Authorization', token);
  expect(res.status).toBe(200); // ok
  //expect(res.body).toBeInstanceOf(Array); //verifica  si es una instancia de un arreglo
  console.log(res.body);
});


test('GET /users/:id -> debe retornar un usuario', async () => {
  const res = await request(app).get(`/api/users/${id}`).set('Authorization', token);
  expect(res.status).toBe(200); // ok
  expect(res.body.id).toBeDefined();
  console.log(res.body);
});


test("PUT /users/:id -> debe actualizar un usuario por id", async () => {
  const data = { first_name: "Rosio 2" };
  const res = await request(app).put(`/api/users/${id}`).send(data).set('Authorization', token);
  expect(res.status).toBe(200);
  expect(res.body.first_name).toBe(data.first_name);
  console.log(res.body);
});


test('DELETE /users/:id -> debe eliminar un usuario', async () => {
  const res = await request(app).delete(`/api/users/${id}`).set('Authorization', token);
  console.log('Este es el Id del usuario eliminado:', id);
  expect(res.status).toBe(204); // ok

});
