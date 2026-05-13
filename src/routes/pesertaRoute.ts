import express from 'express';
import { getPeserta, savePeserta, showPesertaById, updatePesertaById, deletePesertaById } from '../controllers/pesertaControllers';


const router = express.Router();

router.get('/', getPeserta);
router.post('/', savePeserta);
router.get('/:id', showPesertaById);
router.put('/:id', updatePesertaById);
router.delete('/:id', deletePesertaById);

export default router;