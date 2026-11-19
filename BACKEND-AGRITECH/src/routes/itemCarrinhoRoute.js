import { Router } from 'express';
import { ItemCarrinhoController } from '../controllers/itemCarrinhoController.js';
import { validarId } from '../middlewares/validarId.js';

const router = Router();

router.get('/', ItemCarrinhoController.listarTodos);
router.get('/carrinho/:id_carrinho', validarId, ItemCarrinhoController.listarPorCarrinho);
router.get('/:id', validarId, ItemCarrinhoController.buscarPorId);
router.post('/', ItemCarrinhoController.criar);
router.put('/:id', validarId, ItemCarrinhoController.atualizarQuantidade);
router.delete('/:id', validarId, ItemCarrinhoController.deletar);

export default router;