import api from '../config/api';

// Login
export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  const { user, token, refreshToken } = response.data;

  // Salva no localStorage
  localStorage.setItem('token', token);
  localStorage.setItem('refreshToken', refreshToken);
  localStorage.setItem('currentUser', JSON.stringify(user));

  return { user, token, refreshToken };
};

// Registrar novo usuário
export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  const { user, token, refreshToken } = response.data;

  // Salva no localStorage
  localStorage.setItem('token', token);
  localStorage.setItem('refreshToken', refreshToken);
  localStorage.setItem('currentUser', JSON.stringify(user));

  return { user, token, refreshToken };
};

// Logout
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('currentUser');
};

// Obter usuário autenticado
export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  const user = response.data;
  localStorage.setItem('currentUser', JSON.stringify(user));
  return user;
};

// Renovar token
export const refreshToken = async (refreshToken) => {
  const response = await api.post('/auth/refresh-token', { refreshToken });
  const { token: newToken, refreshToken: newRefreshToken } = response.data;

  localStorage.setItem('token', newToken);
  localStorage.setItem('refreshToken', newRefreshToken);

  return { token: newToken, refreshToken: newRefreshToken };
};

// Verificar se está autenticado
export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

// Obter usuário do localStorage
export const getStoredUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};
