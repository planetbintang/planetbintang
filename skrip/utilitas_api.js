// SoutheastApp API Utilities

// API Configuration
const APIConfig = {
    baseURL: 'https://api.southeastapp.com',
    version: 'v1',
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
};

// API Client Class
class APIClient {
    constructor(config = {}) {
        this.baseURL = config.baseURL || APIConfig.baseURL;
        this.version = config.version || APIConfig.version;
        this.timeout = config.timeout || APIConfig.timeout;
        this.headers = { ...APIConfig.headers, ...config.headers };
        this.token = null;
    }

    // Set authentication token
    setToken(token) {
        this.token = token;
        if (token) {
            this.headers['Authorization'] = `Bearer ${token}`;
        } else {
            delete this.headers['Authorization'];
        }
    }

    // Build full URL
    buildURL(endpoint) {
        return `${this.baseURL}/${this.version}/${endpoint.replace(/^\//, '')}`;
    }

    // Generic request method
    async request(endpoint, options = {}) {
        const url = this.buildURL(endpoint);
        
        const config = {
            ...options,
            headers: {
                ...this.headers,
                ...options.headers
            },
            timeout: this.timeout
        };

        // Add body for non-GET requests
        if (options.body && typeof options.body === 'object') {
            config.body = JSON.stringify(options.body);
        }

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), config.timeout);

            const response = await fetch(url, {
                ...config,
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new APIError(
                    response.status,
                    response.statusText,
                    await response.json().catch(() => ({}))
                );
            }

            return await response.json();
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new APIError(408, 'Request Timeout', { message: 'Request timed out' });
            }
            throw error;
        }
    }

    // HTTP Methods
    async get(endpoint, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        return this.request(url, { method: 'GET' });
    }

    async post(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'POST',
            body: data
        });
    }

    async put(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'PUT',
            body: data
        });
    }

    async patch(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: data
        });
    }

    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

// API Error Class
class APIError extends Error {
    constructor(status, statusText, data = {}) {
        super(data.message || statusText);
        this.name = 'APIError';
        this.status = status;
        this.statusText = statusText;
        this.data = data;
    }
}

// User API Module
class UserAPI {
    constructor(client) {
        this.client = client;
    }

    async getAll(params = {}) {
        return this.client.get('users', params);
    }

    async getById(id) {
        return this.client.get(`users/${id}`);
    }

    async create(userData) {
        return this.client.post('users', userData);
    }

    async update(id, userData) {
        return this.client.put(`users/${id}`, userData);
    }

    async delete(id) {
        return this.client.delete(`users/${id}`);
    }

    async login(credentials) {
        return this.client.post('auth/login', credentials);
    }

    async logout() {
        return this.client.post('auth/logout');
    }

    async register(userData) {
        return this.client.post('auth/register', userData);
    }
}

// Analytics API Module
class AnalyticsAPI {
    constructor(client) {
        this.client = client;
    }

    async getOverview(params = {}) {
        return this.client.get('analytics/overview', params);
    }

    async getUsers(params = {}) {
        return this.client.get('analytics/users', params);
    }

    async getTransactions(params = {}) {
        return this.client.get('analytics/transactions', params);
    }

    async getReports(type, params = {}) {
        return this.client.get(`analytics/reports/${type}`, params);
    }

    async exportData(format, params = {}) {
        return this.client.get(`analytics/export/${format}`, params);
    }
}

// Content API Module
class ContentAPI {
    constructor(client) {
        this.client = client;
    }

    async getAll(params = {}) {
        return this.client.get('content', params);
    }

    async getById(id) {
        return this.client.get(`content/${id}`);
    }

    async create(contentData) {
        return this.client.post('content', contentData);
    }

    async update(id, contentData) {
        return this.client.put(`content/${id}`, contentData);
    }

    async delete(id) {
        return this.client.delete(`content/${id}`);
    }

    async publish(id) {
        return this.client.post(`content/${id}/publish`);
    }

    async unpublish(id) {
        return this.client.post(`content/${id}/unpublish`);
    }
}

// Notification API Module
class NotificationAPI {
    constructor(client) {
        this.client = client;
    }

    async getAll(params = {}) {
        return this.client.get('notifications', params);
    }

    async markAsRead(id) {
        return this.client.patch(`notifications/${id}/read`);
    }

    async markAllAsRead() {
        return this.client.patch('notifications/read-all');
    }

    async delete(id) {
        return this.client.delete(`notifications/${id}`);
    }

    async send(notificationData) {
        return this.client.post('notifications', notificationData);
    }
}

// Initialize API Client
const apiClient = new APIClient({
    baseURL: window.location.origin + '/api',
    timeout: 30000
});

// Initialize API Modules
const UserAPIInstance = new UserAPI(apiClient);
const AnalyticsAPIInstance = new AnalyticsAPI(apiClient);
const ContentAPIInstance = new ContentAPI(apiClient);
const NotificationAPIInstance = new NotificationAPI(apiClient);

// Export modules
window.SoutheastAppAPI = {
    client: apiClient,
    users: UserAPIInstance,
    analytics: AnalyticsAPIInstance,
    content: ContentAPIInstance,
    notifications: NotificationAPIInstance,
    APIError,
    APIClient
};

// Example Usage:
/*
// Login and set token
async function login(email, password) {
    try {
        const response = await SoutheastAppAPI.users.login({ email, password });
        SoutheastAppAPI.client.setToken(response.token);
        localStorage.setItem('token', response.token);
        return response;
    } catch (error) {
        console.error('Login failed:', error);
        throw error;
    }
}

// Get all users
async function loadUsers() {
    try {
        const users = await SoutheastAppAPI.users.getAll();
        console.log('Users:', users);
        return users;
    } catch (error) {
        console.error('Failed to load users:', error);
        throw error;
    }
}

// Get analytics overview
async function loadAnalytics() {
    try {
        const analytics = await SoutheastAppAPI.analytics.getOverview();
        console.log('Analytics:', analytics);
        return analytics;
    } catch (error) {
        console.error('Failed to load analytics:', error);
        throw error;
    }
}

// Create new content
async function createContent(title, body) {
    try {
        const content = await SoutheastAppAPI.content.create({ title, body });
        console.log('Content created:', content);
        return content;
    } catch (error) {
        console.error('Failed to create content:', error);
        throw error;
    }
}
*/
