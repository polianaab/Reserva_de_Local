# Pasta de Uploads de Venues

Esta pasta armazena as imagens dos espaços/venues carregadas pelos usuários.

## Estrutura
- Imagens são salvas com o formato: `venue-{timestamp}-{random}.{ext}`
- Formatos aceitos: JPEG, JPG, PNG, GIF, WebP
- Tamanho máximo: 5MB por arquivo

## Desenvolvimento
As imagens são servidas através da rota `/uploads/venues/{filename}` do backend.

## Produção
Configure o servidor para servir estes arquivos estaticamente ou use um serviço de armazenamento em nuvem (S3, Azure Blob, etc.).
