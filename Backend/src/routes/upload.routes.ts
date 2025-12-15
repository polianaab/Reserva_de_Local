import { Router } from 'express';
import { UploadController } from '../controllers/UploadController';
import { upload } from '../config/multer';

const router = Router();
const uploadController = new UploadController();

/**
 * @swagger
 * /api/upload/venue/image:
 *   post:
 *     summary: Upload de imagem única para venue
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Upload realizado com sucesso
 *       400:
 *         description: Nenhum arquivo enviado
 *       500:
 *         description: Erro no servidor
 */
router.post('/venue/image', upload.single('image'), uploadController.uploadVenueImage);

/**
 * @swagger
 * /api/upload/venue/images:
 *   post:
 *     summary: Upload de múltiplas imagens para venue
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       200:
 *         description: Upload realizado com sucesso
 *       400:
 *         description: Nenhum arquivo enviado
 *       500:
 *         description: Erro no servidor
 */
router.post('/venue/images', upload.array('images', 5), uploadController.uploadMultipleVenueImages);

export default router;
