import request from 'supertest';
import express from 'express';
import { routes } from '../../routes/main.js';

const app = express();
app.use(express.json());
app.use(routes);

describe('API Routes', () => {
  it('should return status code 200 and running message on GET /', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe("API rodando")
  });

  it('should return the users page message on GET /users', async () => {
    const response = await request(app).get('/users');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Você está na página de usuários");
  });

  it('should return creation message on POST /users', async () => {
    const response = await request(app).post('/users');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Você mandou um usuário para criar");
  });

  it('should return update message on PUT /users', async () => {
    const response = await request(app).put('/users');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Você atualizou o usuário");
  });
})