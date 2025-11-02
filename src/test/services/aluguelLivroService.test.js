/** @format */

import { describe } from '@jest/globals';
import AluguelLivroService from '../../services/aluguelLivroService';

const aluguelLivroService = new AluguelLivroService();

describe('Testando AluguelLivroServie', () => {
  it('Retornar a data de devolução do livro validando a quantidade de dias alugados', () => {
    const dataAlugado = new Date('2025-10-31');
    const numerosDiasAlugados = 5;
    const dataDevolucaoMock = new Date('2025-11-05');

    const dataDevolucao = aluguelLivroService.calculaDataDevolucao(dataAlugado, numerosDiasAlugados);
    expect(dataDevolucao).toStrictEqual(dataDevolucaoMock);
  });
});
