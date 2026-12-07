const express = require('express');
const prisma = require('./lib/prisma');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// --- ROTAS DE CATEGORIA ---

// Criar Categoria
app.post('/categorias', async (req, res) => {
  try {
    const { nome } = req.body;
    if (!nome || nome.trim() === '') {
      return res.status(400).json({ error: 'O nome da categoria é obrigatório.' });
    }
    const categoria = await prisma.categoria.create({ data: { nome: nome.trim() } });
    return res.status(201).json(categoria);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao cadastrar categoria.' });
  }
});

// Listar Categorias
app.get('/categorias', async (req, res) => {
  try {
    const categorias = await prisma.categoria.findMany({
      include: { produtos: true },
      orderBy: { id: 'asc' }
    });
    return res.json(categorias);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar categorias.' });
  }
});

// Deletar Categoria (bloqueia se tiver livros vinculados)
app.delete('/categorias/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const livrosVinculados = await prisma.produto.count({ where: { categoriaId: id } });

    if (livrosVinculados > 0) {
      return res.status(400).json({
        error: `Não é possível excluir: existem ${livrosVinculados} livro(s) vinculado(s) a esta categoria.`
      });
    }

    await prisma.categoria.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao excluir categoria.' });
  }
});

// --- ROTAS DE PRODUTO / LIVRO ---

// Criar Produto (com dados opcionais de empréstimo)
app.post('/produtos', async (req, res) => {
  try {
    const { nome, preco, categoriaId, leitorNome, leitorTelefone, dataDevolucao } = req.body;
    const produto = await prisma.produto.create({
      data: {
        nome,
        preco: parseFloat(preco),
        categoriaId: parseInt(categoriaId),
        leitorNome: leitorNome || null,
        leitorTelefone: leitorTelefone || null,
        dataDevolucao: dataDevolucao || null
      }
    });
    return res.status(201).json(produto);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao cadastrar livro.' });
  }
});

// Listar Produtos
app.get('/produtos', async (req, res) => {
  try {
    const produtos = await prisma.produto.findMany({
      include: { categoria: true },
      orderBy: { id: 'desc' }
    });
    return res.json(produtos);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar livros.' });
  }
});

// Atualizar Produto e Empréstimo
app.put('/produtos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, preco, categoriaId, leitorNome, leitorTelefone, dataDevolucao } = req.body;
    const produto = await prisma.produto.update({
      where: { id: parseInt(id) },
      data: {
        nome,
        preco: parseFloat(preco),
        categoriaId: parseInt(categoriaId),
        leitorNome: leitorNome || null,
        leitorTelefone: leitorTelefone || null,
        dataDevolucao: dataDevolucao || null
      }
    });
    return res.json(produto);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar livro.' });
  }
});

// Devolução Rápida de Livro (limpa os dados do leitor)
app.patch('/produtos/:id/devolver', async (req, res) => {
  try {
    const { id } = req.params;
    const produto = await prisma.produto.update({
      where: { id: parseInt(id) },
      data: {
        leitorNome: null,
        leitorTelefone: null,
        dataDevolucao: null
      }
    });
    return res.json(produto);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao registrar devolução do livro.' });
  }
});

// Deletar Produto
app.delete('/produtos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.produto.delete({ where: { id: parseInt(id) } });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao excluir livro.' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});