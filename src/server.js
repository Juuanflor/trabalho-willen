const express = require('express');
const prisma = require('./lib/prisma');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// --- ROTAS DE CATEGORIA ---

// Criar Categoria
app.post('/categorias', async (req, res) => {
  const { nome } = req.body;
  const categoria = await prisma.categoria.create({ data: { nome } });
  return res.status(201).json(categoria);
});

// Listar Categorias
app.get('/categorias', async (req, res) => {
  const categorias = await prisma.categoria.findMany({ include: { produtos: true } });
  return res.json(categorias);
});

// --- ROTAS DE PRODUTO ---

// Criar Produto
app.post('/produtos', async (req, res) => {
  const { nome, preco, categoriaId } = req.body;
  const produto = await prisma.produto.create({
    data: { nome, preco: parseFloat(preco), categoriaId: parseInt(categoriaId) }
  });
  return res.status(201).json(produto);
});

// Listar Produtos
app.get('/produtos', async (req, res) => {
  const produtos = await prisma.produto.findMany({ include: { categoria: true } });
  return res.json(produtos);
});

// Atualizar Produto
app.put('/produtos/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, preco, categoriaId } = req.body;
  const produto = await prisma.produto.update({
    where: { id: parseInt(id) },
    data: { nome, preco: parseFloat(preco), categoriaId: parseInt(categoriaId) }
  });
  return res.json(produto);
});

// Deletar Produto
app.delete('/produtos/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.produto.delete({ where: { id: parseInt(id) } });
  return res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});