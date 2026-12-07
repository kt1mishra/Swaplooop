// API Service connecting SwapLoop Frontend to Express + MongoDB Atlas Backend

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api');

const defaultHeaders = {
  'Content-Type': 'application/json',
};

// Generic fetch wrapper with timeout
async function request(endpoint, options = {}) {
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs || 6000;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const { timeoutMs: _omit, ...fetchOptions } = options;
    const response = await fetch(url, {
      ...fetchOptions,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error ${response.status}`);
    }

    return await response.json();
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export const api = {
  // Health & Database Connection status
  async checkHealth() {
    try {
      return await request('/health');
    } catch (err) {
      return {
        status: 'offline',
        dbConnected: false,
        mongoUriConfigured: false,
        error: err.message
      };
    }
  },

  // Auth & Phone/OTP API
  async sendPhoneOtp(phone) {
    return await request('/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
  },

  async verifyPhoneOtp({ phone, otp, name, college }) {
    return await request('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phone, otp, name, college }),
    });
  },

  async completeSignup({ phone, name, college }) {
    return await request('/auth/complete-signup', {
      method: 'POST',
      body: JSON.stringify({ phone, name, college }),
    });
  },

  async loginEmail({ email, password }) {
    return await request('/auth/login-email', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async registerEmail({ name, email, password, college }) {
    return await request('/auth/register-email', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, college }),
    });
  },

  // Products
  async getProducts(params = {}) {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'all') query.append('category', params.category);
    if (params.search) query.append('search', params.search);
    if (params.minPrice) query.append('minPrice', params.minPrice);
    if (params.maxPrice) query.append('maxPrice', params.maxPrice);
    if (params.condition && params.condition !== 'all') query.append('condition', params.condition);
    if (params.isSold !== undefined) query.append('isSold', params.isSold);
    if (params.sort) query.append('sort', params.sort);

    const queryString = query.toString() ? `?${query.toString()}` : '';
    return await request(`/products${queryString}`);
  },

  async getProductById(id) {
    return await request(`/products/${id}`);
  },

  async createProduct(productData) {
    return await request('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  },

  async updateProduct(id, updates) {
    return await request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async markProductSold(id, isSold = true, soldTo = '') {
    return await request(`/products/${id}/sold`, {
      method: 'PATCH',
      body: JSON.stringify({ isSold, soldTo }),
    });
  },

  async deleteProduct(id) {
    return await request(`/products/${id}`, {
      method: 'DELETE',
    });
  },

  // Users
  async getUsers() {
    return await request('/users');
  },

  async getUserById(id) {
    return await request(`/users/${id}`);
  },

  async createUser(userData) {
    return await request('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  async updateUser(id, updates) {
    return await request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  // Orders
  async getOrders(params = {}) {
    const query = new URLSearchParams();
    if (params.buyerId) query.append('buyerId', params.buyerId);
    if (params.sellerId) query.append('sellerId', params.sellerId);
    if (params.status) query.append('status', params.status);

    const queryString = query.toString() ? `?${query.toString()}` : '';
    return await request(`/orders${queryString}`);
  },

  async createOrder(orderData) {
    return await request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  async updateOrderStatus(id, status) {
    return await request(`/orders/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },

  // Messages
  async getMessagesForUser(userId) {
    return await request(`/messages/user/${userId}`);
  },

  async getConversation(conversationId) {
    return await request(`/messages/conversation/${conversationId}`);
  },

  async sendMessage(messageData) {
    return await request('/messages', {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
  },

  async markConversationRead(conversationId, userId) {
    return await request(`/messages/read/${conversationId}`, {
      method: 'PATCH',
      body: JSON.stringify({ userId }),
    });
  },

  // Swaploop AI Assistant (Gemini via backend)
  async sendChatMessage({ message, history = [], currentPage = '' }) {
    return await request('/chat', {
      method: 'POST',
      timeoutMs: 25000,
      body: JSON.stringify({ message, history, currentPage }),
    });
  }
};

export default api;
