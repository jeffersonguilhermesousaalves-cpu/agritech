import conexao from '../../db.js';

const db = conexao.promise();

export const ItemCarrinhoModel = {
  async listarTodos() {
    const [rows] = await db.query('SELECT * FROM item_carrinho');
    return rows;
  },

  async listarPorCarrinho(id_carrinho) {
    const [rows] = await db.query(`
      SELECT 
        ic.id_item_carrinho,
        ic.id_carrinho,
        ic.id_produto,
        p.nome AS nome_produto,
        p.preco AS preco_unitario,
        ic.quantidade,
        (p.preco * ic.quantidade) AS subtotal
      FROM item_carrinho ic
      INNER JOIN produto p ON ic.id_produto = p.id_produto
      WHERE ic.id_carrinho = ?
    `, [id_carrinho]);
    return rows;
  },

  async buscarPorId(id) {
    const [rows] = await db.query('SELECT * FROM item_carrinho WHERE id_item_carrinho = ?', [id]);
    return rows[0];
  },

  async criar(dados) {
    const { id_carrinho, id_produto, quantidade } = dados;

    // Verifica se o produto já existe nesse carrinho; se existir, apenas soma a quantidade
    const [existente] = await db.query(
      'SELECT * FROM item_carrinho WHERE id_carrinho = ? AND id_produto = ?',
      [id_carrinho, id_produto]
    );

    if (existente.length > 0) {
      const novaQuantidade = existente[0].quantidade + Number(quantidade);
      await db.query(
        'UPDATE item_carrinho SET quantidade = ? WHERE id_item_carrinho = ?',
        [novaQuantidade, existente[0].id_item_carrinho]
      );
      return {
        id_item_carrinho: existente[0].id_item_carrinho,
        id_carrinho,
        id_produto,
        quantidade: novaQuantidade
      };
    }

    const [result] = await db.query(
      'INSERT INTO item_carrinho (id_carrinho, id_produto, quantidade) VALUES (?, ?, ?)',
      [id_carrinho, id_produto, quantidade]
    );
    return { id_item_carrinho: result.insertId, id_carrinho, id_produto, quantidade };
  },

  async atualizarQuantidade(id, quantidade) {
    await db.query(
      'UPDATE item_carrinho SET quantidade = ? WHERE id_item_carrinho = ?',
      [quantidade, id]
    );
    return { id_item_carrinho: Number(id), quantidade: Number(quantidade) };
  },

  async deletar(id) {
    await db.query('DELETE FROM item_carrinho WHERE id_item_carrinho = ?', [id]);
    return true;
  }
};