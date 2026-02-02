import axios from 'axios';

// Базовый URL бэкенда (измените на ваш порт, если отличается)
const API_BASE_URL = 'http://localhost:8000';

// Создаем экземпляр axios с базовой конфигурацией
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Интерцептор для добавления токена к каждому запросу
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Интерцептор для обработки ошибок и обновления токена
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Если получили 401 и еще не пытались обновить токен
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/token/refresh/`, {
            refresh: refreshToken,
          });

          const { access } = response.data;
          localStorage.setItem('accessToken', access);

          // Повторяем оригинальный запрос с новым токеном
          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Если обновление токена не удалось, очищаем хранилище и перенаправляем на логин
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// API методы для аутентификации
export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/user/register/', userData);
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/token/', {
      email, // JWT может использовать email или username
      password,
    });
    return response.data;
  },

  refreshToken: async (refreshToken) => {
    const response = await api.post('/token/refresh/', {
      refresh: refreshToken,
    });
    return response.data;
  },
};

// API методы для проектов
export const projectsAPI = {
  getAll: async () => {
    const response = await api.get('/projects/');
    return response.data;
  },

  create: async (projectData) => {
    const response = await api.post('/projects/', projectData);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/projects/${id}/`);
    return response.data;
  },

  update: async (id, projectData) => {
    const response = await api.put(`/projects/${id}/`, projectData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/projects/${id}/`);
    return response.data;
  },
};

// API методы для задач (issues)
export const issuesAPI = {
  getAll: async () => {
    const response = await api.get('/issues/');
    return response.data;
  },

  create: async (issueData) => {
    const response = await api.post('/issues/', issueData);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/issues/${id}/`);
    return response.data;
  },

  update: async (id, issueData) => {
    const response = await api.put(`/issues/${id}/`, issueData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/issues/${id}/`);
    return response.data;
  },
};

export default api;

