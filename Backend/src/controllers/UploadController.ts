import { Request, Response } from 'express';

export class UploadController {
  async uploadVenueImage(req: Request, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'Nenhum arquivo enviado' });
      }

      const imageUrl = `/uploads/venues/${req.file.filename}`;

      return res.status(200).json({
        success: true,
        imageUrl,
        filename: req.file.filename
      });
    } catch (error) {
      console.error('Erro no upload:', error);
      return res.status(500).json({ error: 'Erro ao fazer upload da imagem' });
    }
  }

  async uploadMultipleVenueImages(req: Request, res: Response) {
    try {
      if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
        return res.status(400).json({ error: 'Nenhum arquivo enviado' });
      }

      const imageUrls = req.files.map(file => `/uploads/venues/${file.filename}`);

      return res.status(200).json({
        success: true,
        imageUrls,
        count: imageUrls.length
      });
    } catch (error) {
      console.error('Erro no upload:', error);
      return res.status(500).json({ error: 'Erro ao fazer upload das imagens' });
    }
  }
}
