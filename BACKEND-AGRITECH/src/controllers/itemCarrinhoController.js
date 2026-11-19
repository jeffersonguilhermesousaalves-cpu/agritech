import { ItemCarrinhoModel } from '../models/itemCarrinhoModel.js';
import { validarQuantidade } from '../utils/validacoes.js';

export const ItemCarrinhoController = {
  async listarTodos(req, res, next) {
    try {
      const itens = await ItemCarrinhoModel.listarTodos();
      res.json(itens);
    } catch (erro) {
      next(erro);
    }
  },

  async listarPorCarrinho(req, res, next) {
    try {
      const itens = await ItemCarrinhoModel.listarPorCarrinho(req.params.id_carrinho);
      res.json(itens);
    } catch (erro) {
      next(erro);
    }
  },

  async buscarPorId(req, res, next) {
    try {
      const item = await ItemCarrinhoModel.buscarPorId(req.params.id);
      if (!item) {
        return res.status(404).json({ mensagem: 'Item do carrinho não encontrado.' });
      }
      res.json(item);
    } catch (erro) {
      next(erro);
    }
  },

  async criar(req, res, next) {
    try {
      const { id_carrinho, id_produto, quantidade } = req.body;

      if (!id_carrinho || !id_produto) {
        return res.status(400).json({ mensagem: 'id_carrinho e id_produto são obrigatórios.' });
      }

      if (!validarQuantidade(quantidade)) {
        return res.status(400).json({ mensagem: 'Quantidade inválida. Deve ser um número inteiro maior que zero.' });
      }

      const novoItem = await ItemCarrinhoModel.criar(req.body);
      res.status(201).json(novoItem);
    } catch (erro) {
      next(erro);
    }
  },

  async atualizarQuantidade(req, res, next) {
    try {
      const { quantidade } = req.body;

      if (!validarQuantidade(quantidade)) {
        return res.status(400).json({ mensagem: 'Quantidade inválida. Deve ser um número inteiro maior que zero.' });
      }

      const itemAtualizado = await ItemCarrinhoModel.atualizarQuantidade(req.params.id, quantidade);
      res.json(itemAtualizado);
    } catch (erro) {
      next(erro);
    }
  },

  async deletar(req, res, next) {
    try {
      await ItemCarrinhoModel.deletar(req.params.id);
      res.json({ mensagem: 'Item removido do carrinho com sucesso.' });
    } catch (erro) {
      next(erro);
    }
  }
};