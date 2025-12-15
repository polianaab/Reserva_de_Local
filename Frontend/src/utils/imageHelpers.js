/**
 * Constrói a URL completa para uma imagem do backend
 * @param {string} imagePath - Caminho da imagem (ex: /uploads/venues/image.jpg)
 * @returns {string} - URL completa da imagem
 */
export const getImageUrl = (imagePath) => {
  if (!imagePath) return '';

  // Se já é uma URL completa (http/https), retorna direto
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  // Se é um caminho relativo do backend, adiciona a URL base
  if (imagePath.startsWith('/')) {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    // Remove /api do final da URL se existir (uploads não passam por /api)
    const baseUrl = apiUrl.replace(/\/api$/, '');
    return `${baseUrl}${imagePath}`;
  }

  // Se é base64 ou outro formato, retorna direto
  return imagePath;
};

/**
 * Valida se um arquivo é uma imagem válida
 * @param {File} file - Arquivo para validar
 * @returns {Object} - { valid: boolean, error: string }
 */
export const validateImageFile = (file) => {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!file) {
    return { valid: false, error: 'Nenhum arquivo selecionado' };
  }

  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Formato de arquivo inválido. Use: JPEG, PNG, GIF ou WebP'
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'Arquivo muito grande. Tamanho máximo: 5MB'
    };
  }

  return { valid: true, error: null };
};
