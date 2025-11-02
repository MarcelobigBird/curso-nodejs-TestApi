/** @format */

import { describe, it, expect } from '@jest/globals';
import bcryptjs from 'bcryptjs';
import AuthService from '../../services/authService.js';
import Usuario from '../../models/usuario.js';

const authService = new AuthService();

describe('Testando a authService.cadastrarUsuario', () => {
  it('O usuário deve possuir um nome, email e senha', async () => {
    // arrage
    const usuarioMock = {
      nome: 'Raphael',
      email: 'raphael@teste.com.br',
    };

    // act
    const usuarioSalvo = authService.cadastrarUsuario(usuarioMock);

    // assert
    await expect(usuarioSalvo).rejects.toThrowError('A senha de usuario é obrigatório.');
  });

  it('A senha do usuário precisa ser criptografada quando for salva no banco de dados', async () => {
    // Usar email único para evitar conflito
    const uniqueEmail = `johndoe${Date.now()}@example.com`;

    const data = {
      nome: 'John Doe',
      email: uniqueEmail,
      senha: 'senha123',
    };

    const resultado = await authService.cadastrarUsuario(data);
    const senhaIguais = await bcryptjs.compare('senha123', resultado.content.senha);

    expect(senhaIguais).toStrictEqual(true);

    await Usuario.excluir(resultado.content.id);
  });

  it('Não pode ser cadastrado um usuário com e-mail duplicado', async () => {
    const uniqueEmail = `teste${Date.now()}@gmail.com`; // Email único

    // Primeiro, cria um usuário com o email único
    await authService.cadastrarUsuario({
      nome: 'Usuario Existente',
      email: uniqueEmail,
      senha: '123456',
    });

    // Agora tenta criar outro usuário com o mesmo email
    const usuarioMock = {
      nome: 'Raphael',
      email: uniqueEmail,
      senha: '123456',
    };

    const usuarioSave = authService.cadastrarUsuario(usuarioMock);

    await expect(usuarioSave).rejects.toThrowError('O email já esta cadastrado!');
  });

  it('Ao cadastrar um usuário deve ser retornada uma mensagem informando que o usuário foi cadastrado', async () => {
    const uniqueEmail = `teste${Date.now()}@gmail.com`;
    const data = {
      nome: 'John Doe',
      email: uniqueEmail,
      senha: 'senha123',
    };

    const resultado = await authService.cadastrarUsuario(data);
    console.log('Usuario criado e sendo informado o cadastro', resultado);

    const usuarioExcluido = {
      id: resultado.content.id,
      nome: resultado.content.nome,
      email: resultado.content.email,
      created_at: resultado.content.created_at,
    };

    expect(resultado.message).toEqual('usuario criado');

    await Usuario.excluir(resultado.content.id);
    console.log('Ao cadastrar um usuário e apos a sua exclusao:', usuarioExcluido);
  });

  it('Ao cadastrar um usuário, validar o retorno das informações do usuário', async () => {
    const uniqueEmail = `teste${Date.now()}@gmail.com`;
    const senhaOriginal = 'senha123';
    const data = {
      nome: 'John Doe',
      email: uniqueEmail,
      senha: senhaOriginal,
    };

    const resultado = await authService.cadastrarUsuario(data);
    console.log('Usuário criado:', resultado.content);

    // Validações do usuário criado
    expect(resultado.message).toBe('usuario criado');
    expect(resultado.content.nome).toBe(data.nome);
    expect(resultado.content.email).toBe(data.email);
    expect(resultado.content.senha).not.toBe(senhaOriginal);

    // ⭐⭐ MUDANÇA AQUI ⭐⭐
    // Salva as informações do usuário antes de excluir
    const usuarioExcluido = {
      id: resultado.content.id,
      nome: resultado.content.nome,
      email: resultado.content.email,
      created_at: resultado.content.created_at,
    };

    // Exclui o usuário
    await Usuario.excluir(resultado.content.id);

    // ⭐⭐ MUDANÇA AQUI ⭐⭐
    // Agora mostra as informações do usuário que foi excluído
    console.log('Usuario excluído com sucesso:', usuarioExcluido);
  });
});
