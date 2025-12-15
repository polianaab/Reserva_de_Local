import api from '../config/api';

// Configuração do TwicPics
const TWICPICS_DOMAIN = 'https://viniciuspteste.twic.pics';

// Helper para obter URL completa da imagem
export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  return `${TWICPICS_DOMAIN}/${imagePath}`;
};

// Listar todos os venues
export const getAllVenues = async () => {
  const response = await api.get('/venues');
  return response.data;
};

// Listar venues em destaque
export const getHighlightVenues = async () => {
  const response = await api.get('/venues/highlights');
  return response.data;
};

// Buscar venue por ID
export const getVenueById = async (id) => {
  const response = await api.get(`/venues/${id}`);
  return response.data;
};

// Criar novo venue
export const createVenue = async (venueData) => {
  const response = await api.post('/venues', venueData);
  return response.data;
};

// Atualizar venue
export const updateVenue = async (id, venueData) => {
  const response = await api.put(`/venues/${id}`, venueData);
  return response.data;
};

// Deletar venue
export const deleteVenue = async (id) => {
  await api.delete(`/venues/${id}`);
};
