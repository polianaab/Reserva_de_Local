import api from '../config/api';

// Listar todos os usuários
export const getAllUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};

// Buscar usuário por ID
export const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// Criar novo usuário
export const createUser = async (userData) => {
  const response = await api.post('/users', userData);
  return response.data;
};

// Atualizar usuário
export const updateUser = async (id, userData) => {
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
};

// Deletar usuário
export const deleteUser = async (id) => {
  await api.delete(`/users/${id}`);
};
