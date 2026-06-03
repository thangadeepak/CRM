// API communication with fallback to LocalStorage mock database
const API_URL = '/api';

// Helper to check if server is active (Ping-like check)
// Since this is client-side, we try to call /api/auth/me or any endpoint,
// and if it fails due to network error, we use mock.
let useMock = true;

// Mock database initial state
const initialMockCustomers = [
  {
    id: 'cust-1',
    name: 'John Doe',
    email: 'john@acme.com',
    phone: '+1 555-0199',
    company: 'Acme Corp',
    status: 'Customer',
    value: 12500,
    assignedAgent: 'Sarah Connor',
    notes: 'Looking to upgrade to enterprise plan by next quarter.',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days ago
  },
  {
    id: 'cust-2',
    name: 'Jane Smith',
    email: 'jane@innovate.io',
    phone: '+1 555-0142',
    company: 'Innovate LLC',
    status: 'Prospect',
    value: 8200,
    assignedAgent: 'Michael Scott',
    notes: 'Scheduled product demo for next Tuesday.',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() // 15 days ago
  },
  {
    id: 'cust-3',
    name: 'Robert Chen',
    email: 'r.chen@quantum.tech',
    phone: '+1 555-0187',
    company: 'Quantum Tech',
    status: 'Lead',
    value: 15000,
    assignedAgent: 'Sarah Connor',
    notes: 'Initial contact made via LinkedIn. Very interested in our API integrations.',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() // 5 days ago
  },
  {
    id: 'cust-4',
    name: 'Elena Rostova',
    email: 'elena@cyberdyne.co',
    phone: '+1 555-0165',
    company: 'Cyberdyne Systems',
    status: 'Contact',
    value: 4500,
    assignedAgent: 'John Connor',
    notes: 'Requested whitepapers and cybersecurity compliance documents.',
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString() // 20 days ago
  },
  {
    id: 'cust-5',
    name: 'David Kim',
    email: 'd.kim@apex.global',
    phone: '+1 555-0131',
    company: 'Apex Global',
    status: 'Inactive',
    value: 3000,
    assignedAgent: 'Michael Scott',
    notes: 'Lost deal. Budget constraints caused them to choose a smaller vendor.',
    createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString() // 40 days ago
  },
  {
    id: 'cust-6',
    name: 'Sophia Martinez',
    email: 'sophia@stellar.media',
    phone: '+1 555-0105',
    company: 'Stellar Media',
    status: 'Customer',
    value: 24000,
    assignedAgent: 'John Connor',
    notes: 'Contract signed for an annual subscription. Fully onboarded.',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
  }
];

const getLocalStorage = (key, defaultVal) => {
  const val = localStorage.getItem(key);
  if (!val) {
    localStorage.setItem(key, JSON.stringify(defaultVal));
    return defaultVal;
  }
  return JSON.parse(val);
};

const setLocalStorage = (key, val) => {
  localStorage.setItem(key, JSON.stringify(val));
};

// Initialize localStorage databases
getLocalStorage('crm_users', [
  { username: 'admin', email: 'admin@crm.com', password: 'password123', _id: 'user-admin' }
]);
getLocalStorage('crm_customers', initialMockCustomers);

// Check if actual backend is available, else fallback
const checkBackend = async () => {
  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    // If we get response status that is not a connection failure (like 401, 200), backend is up!
    useMock = false;
    console.log('CRM API: Running in Backend Mode');
  } catch (err) {
    useMock = true;
    console.log('CRM API: Running in Local Mock Database Mode');
  }
};

// Perform initial backend check
checkBackend();

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const apiService = {
  // Authentication
  login: async (credentials) => {
    await checkBackend();
    if (useMock) {
      // Mock Login
      const users = getLocalStorage('crm_users', []);
      const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
      if (user) {
        const token = 'mock_jwt_token_for_' + user._id;
        localStorage.setItem('token', token);
        return { _id: user._id, username: user.username, email: user.email, token };
      } else {
        throw new Error('Invalid email or password');
      }
    } else {
      // Real API Login
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login failed');
      localStorage.setItem('token', data.token);
      return data;
    }
  },

  register: async (userData) => {
    await checkBackend();
    if (useMock) {
      // Mock Register
      const users = getLocalStorage('crm_users', []);
      const emailExists = users.some(u => u.email === userData.email);
      if (emailExists) throw new Error('User already exists with this email');

      const newUser = {
        _id: 'user-' + Math.random().toString(36).substr(2, 9),
        username: userData.username,
        email: userData.email,
        password: userData.password // In a real db this is hashed
      };

      users.push(newUser);
      setLocalStorage('crm_users', users);
      
      const token = 'mock_jwt_token_for_' + newUser._id;
      localStorage.setItem('token', token);
      return { _id: newUser._id, username: newUser.username, email: newUser.email, token };
    } else {
      // Real API Register
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Registration failed');
      localStorage.setItem('token', data.token);
      return data;
    }
  },

  getProfile: async () => {
    await checkBackend();
    if (useMock) {
      const token = localStorage.getItem('token');
      if (!token || !token.startsWith('mock_jwt_token_for_')) {
        throw new Error('Not authenticated');
      }
      const userId = token.replace('mock_jwt_token_for_', '');
      const users = getLocalStorage('crm_users', []);
      const user = users.find(u => u._id === userId);
      if (user) {
        return { _id: user._id, username: user.username, email: user.email };
      }
      throw new Error('User not found');
    } else {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to get profile');
      return data;
    }
  },

  // Customers CRUD
  getCustomers: async () => {
    await checkBackend();
    if (useMock) {
      return getLocalStorage('crm_customers', initialMockCustomers);
    } else {
      const response = await fetch(`${API_URL}/customers`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to fetch customers');
      return data;
    }
  },

  getCustomerById: async (id) => {
    await checkBackend();
    if (useMock) {
      const customers = getLocalStorage('crm_customers', initialMockCustomers);
      const customer = customers.find(c => c.id === id || c._id === id);
      if (!customer) throw new Error('Customer not found');
      return customer;
    } else {
      const response = await fetch(`${API_URL}/customers/${id}`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to fetch customer');
      return data;
    }
  },

  createCustomer: async (customerData) => {
    await checkBackend();
    if (useMock) {
      const customers = getLocalStorage('crm_customers', initialMockCustomers);
      const newCustomer = {
        ...customerData,
        id: 'cust-' + Math.random().toString(36).substr(2, 9),
        value: Number(customerData.value) || 0,
        createdAt: new Date().toISOString()
      };
      customers.unshift(newCustomer); // Add to beginning
      setLocalStorage('crm_customers', customers);
      return newCustomer;
    } else {
      const response = await fetch(`${API_URL}/customers`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(customerData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to create customer');
      return data;
    }
  },

  updateCustomer: async (id, customerData) => {
    await checkBackend();
    if (useMock) {
      const customers = getLocalStorage('crm_customers', initialMockCustomers);
      const index = customers.findIndex(c => c.id === id || c._id === id);
      if (index === -1) throw new Error('Customer not found');
      
      const updatedCustomer = {
        ...customers[index],
        ...customerData,
        value: Number(customerData.value) || 0
      };
      customers[index] = updatedCustomer;
      setLocalStorage('crm_customers', customers);
      return updatedCustomer;
    } else {
      const response = await fetch(`${API_URL}/customers/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(customerData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to update customer');
      return data;
    }
  },

  deleteCustomer: async (id) => {
    await checkBackend();
    if (useMock) {
      const customers = getLocalStorage('crm_customers', initialMockCustomers);
      const filtered = customers.filter(c => c.id !== id && c._id !== id);
      setLocalStorage('crm_customers', filtered);
      return { success: true, message: 'Customer deleted successfully' };
    } else {
      const response = await fetch(`${API_URL}/customers/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to delete customer');
      return data;
    }
  }
};
