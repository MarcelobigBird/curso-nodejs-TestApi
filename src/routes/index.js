/** @format */

import express from 'express';
import livros from './livrosRoutes.js';
import autores from './autoresRoutes.js';
import editoras from './editorasRoutes.js';
import usuarios from './usuariosRoutes.js';
import auth from './authRoutes.js';
import livrosImagens from './livrosImagensRoutes.js';
import aluguelLivro from './aluguelLivroRoutes.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.status(200).send({ titulo: 'Curso de node' });
});

router.use(auth);
router.use('/usuarios', usuarios);
router.use('/livros', livros);
router.use('/autores', autores);
router.use('/editoras', editoras);
router.use('/livrosImagens', livrosImagens);
router.use('/aluguelLivro', aluguelLivro);

export default router;
