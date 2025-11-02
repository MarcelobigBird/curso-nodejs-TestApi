/** @format */

import request from 'supertest';
import { describe, expect, it, beforeEach, afterEach, jest } from '@jest/globals';

// Agora importe o app DEPOIS do mock
import app from '../../app.js';

// 🔥 MOCK DO MIDDLEWARE DE AUTENTICAÇÃO - COLOCAR ANTES DO IMPORT DO APP
jest.mock('../../middleware/auth', () =>
  jest.fn((req, res, next) => {
    req.usuarioId = 1;
    req.usuarioEmail = 'teste@teste.com';
    next();
  }),
);

let server;
let idResposta;

beforeEach(() => {
  server = app.listen(3000);
});

afterEach(async () => {
  await server.close();
});

// SEUS TESTES ORIGINAIS (sem alterações nas requisições)
describe('GET em /editoras', () => {
  it('Deve retornar uma lista de editoras', async () => {
    const resposta = await request(server)
      .get('/editoras')
      .set('Accept', 'application/json')
      .expect('content-type', /json/)
      .expect(200);

    expect(resposta.body[0].email).toEqual('e@e.com');
  });
});

describe('POST em /editoras', () => {
  it('Deve adicionar uma nova editora', async () => {
    const resposta = await request(server)
      .post('/editoras')
      .send({
        nome: 'CDC',
        cidade: 'Sao Paulo',
        email: 's@s.com',
      })
      .expect(201);

    idResposta = resposta.body.content.id;
  });

  it('Deve nao adicionar nada ao passar o body vazio', async () => {
    await request(server).post('/editoras').send({}).expect(400);
  });
});

describe('GET em /editoras/id', () => {
  it('Deve retornar recurso selecionado', async () => {
    await request(server).get(`/editoras/${idResposta}`).expect(200);
  });
});

describe('PUT em /editoras/id', () => {
  test.each([
    ['nome', { nome: 'Casa do Codigo' }],
    ['cidade', { cidade: 'SP' }],
    ['email', { email: 'cdc@cdc.com' }],
  ])('Deve alterar o campo %s', async (chave, param) => {
    await request(server).put(`/editoras/${idResposta}`).send(param).expect(204);
  });
});

describe('DELETE em /editoras/id', () => {
  it('Deletar o recurso adcionado', async () => {
    await request(server).delete(`/editoras/${idResposta}`).expect(200);
  });
});
