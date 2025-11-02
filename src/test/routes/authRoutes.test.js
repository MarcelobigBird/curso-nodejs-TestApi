/** @format */
import request from 'supertest';
import app from '../../app.js';

let servidor;
beforeEach(() => {
  servidor = app.listen(3003);
});

afterEach(() => {
  servidor.close();
});

describe('Testando a rota de login (POST)', () => {
  it(' O login deve possuir um email e senha para se autenticar', async () => {
    const loginMock = {
      email: 'raphael@teste.com.br',
    };

    await request(servidor)
      .post('/login')
      .send(loginMock)
      .expect(500)
      .expect('"A senha de usuario é obrigatório."');
  });

  it('O login deve validar se o usuário está cadastrado', async () => {
    const loginMock = {
      email: 'raphael.teste@teste.com.br',
      senha: '123456',
    };

    await request(servidor)
      .post('/login')
      .set('Accept', 'application/json')
      .send(loginMock)
      .expect(500)
      .expect('"Usuario não cadastrado."');
  });

  it('O login deve validar se está sendo retornado um accessToken', async () => {
    const loginMock = {
      email: 'raphael@teste.com.br',
      senha: '123456',
    };
    const resposta = await request(servidor)
      .post('/login')
      .set('Accept', 'application/json')
      .send(loginMock)
      .expect(201);

    console.log('Status:', resposta.status);
    console.log('Body:', resposta.body.message);

    // Verifica se há uma mensagem de sucesso
    expect(resposta.body.message).toBe('Usuario conectado');

    // Verifica se há o accessToken
    expect(resposta.body).toHaveProperty('accessToken');
  });
});
