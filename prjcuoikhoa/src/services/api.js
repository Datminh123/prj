// services/api.js

// Thay YOUR_PROJECT_ID bằng ID project của bạn từ mockapi.io
const API_URL = 'https://69523b5b3b3c518fca11e64f.mockapi.io';

// ============ JOBS API ============
export const jobsAPI = {
  // Lấy tất cả công việc
  getAll: async () => {
    const response = await fetch(`${API_URL}/jobs`);
    if (!response.ok) throw new Error('Failed to fetch jobs');
    return await response.json();
  },

  // Lấy công việc theo ID
  getById: async (id) => {
    try {
      const response = await fetch(`${API_URL}/jobs/${id}`);
      if (!response.ok) throw new Error('Failed to fetch job');
      return await response.json();
    } catch (error) {
      console.error('Error fetching job:', error);
      throw error;
    }
  },

  // Tạo công việc mới
  create: async (jobData) => {
    try {
      const response = await fetch(`${API_URL}/jobs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...jobData,
          status: 'active',
          postedDate: new Date().toISOString().split('T')[0]
        }),
      });
      if (!response.ok) throw new Error('Failed to create job');
      return await response.json();
    } catch (error) {
      console.error('Error creating job:', error);
      throw error;
    }
  },

  // Cập nhật công việc
  update: async (id, jobData) => {
    try {
      const response = await fetch(`${API_URL}/jobs/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(jobData),
      });
      if (!response.ok) throw new Error('Failed to update job');
      return await response.json();
    } catch (error) {
      console.error('Error updating job:', error);
      throw error;
    }
  },

  // Xóa công việc
  delete: async (id) => {
    try {
      const response = await fetch(`${API_URL}/jobs/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete job');
      return await response.json();
    } catch (error) {
      console.error('Error deleting job:', error);
      throw error;
    }
  },

  // Tìm kiếm công việc với filter
  search: async (filters) => {
    try {
      const params = new URLSearchParams();
      
      // MockAPI hỗ trợ filter theo field
      if (filters.city) params.append('city', filters.city);
      if (filters.industry) params.append('industry', filters.industry);
      if (filters.level) params.append('level', filters.level);
      if (filters.type) params.append('type', filters.type);
      
      const response = await fetch(`${API_URL}/jobs?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to search jobs');
      return await response.json();
    } catch (error) {
      console.error('Error searching jobs:', error);
      throw error;
    }
  }
};

// ============ APPLICATIONS API ============
export const applicationsAPI = {
  // Lấy tất cả đơn ứng tuyển
  getAll: async () => {
    try {
      const response = await fetch(`${API_URL}/applications`);
      if (!response.ok) throw new Error('Failed to fetch applications');
      return await response.json();
    } catch (error) {
      console.error('Error fetching applications:', error);
      throw error;
    }
  },

  // Lấy đơn ứng tuyển theo ID
  getById: async (id) => {
    try {
      const response = await fetch(`${API_URL}/applications/${id}`);
      if (!response.ok) throw new Error('Failed to fetch application');
      return await response.json();
    } catch (error) {
      console.error('Error fetching application:', error);
      throw error;
    }
  },

  // Tạo đơn ứng tuyển mới
  create: async (applicationData) => {
    try {
      const response = await fetch(`${API_URL}/applications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...applicationData,
          status: 'pending',
          appliedDate: new Date().toISOString().split('T')[0]
        }),
      });
      if (!response.ok) throw new Error('Failed to create application');
      return await response.json();
    } catch (error) {
      console.error('Error creating application:', error);
      throw error;
    }
  },

  // Cập nhật trạng thái đơn ứng tuyển
  updateStatus: async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/applications/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error('Failed to update application status');
      return await response.json();
    } catch (error) {
      console.error('Error updating application status:', error);
      throw error;
    }
  },

  // Xóa đơn ứng tuyển
  delete: async (id) => {
    try {
      const response = await fetch(`${API_URL}/applications/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete application');
      return await response.json();
    } catch (error) {
      console.error('Error deleting application:', error);
      throw error;
    }
  },

  // Lấy đơn ứng tuyển theo email ứng viên
  getByEmail: async (email) => {
    try {
      const response = await fetch(`${API_URL}/applications?candidateEmail=${email}`);
      if (!response.ok) throw new Error('Failed to fetch applications');
      return await response.json();
    } catch (error) {
      console.error('Error fetching applications by email:', error);
      throw error;
    }
  },

  // Lấy đơn ứng tuyển theo job ID
  getByJobId: async (jobId) => {
    try {
      const response = await fetch(`${API_URL}/applications?jobId=${jobId}`);
      if (!response.ok) throw new Error('Failed to fetch applications');
      return await response.json();
    } catch (error) {
      console.error('Error fetching applications by job:', error);
      throw error;
    }
  }
};

// ============ USERS API (Optional) ============
export const usersAPI = {
  // Lấy tất cả users
  getAll: async () => {
    try {
      const response = await fetch(`${API_URL}/users`);
      if (!response.ok) throw new Error('Failed to fetch users');
      return await response.json();
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  // Tạo user mới
  create: async (userData) => {
    try {
      const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      if (!response.ok) throw new Error('Failed to create user');
      return await response.json();
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  // Tìm user theo email
  findByEmail: async (email) => {
    try {
      const response = await fetch(`${API_URL}/users?email=${email}`);
      if (!response.ok) throw new Error('Failed to find user');
      const users = await response.json();
      return users.length > 0 ? users[0] : null;
    } catch (error) {
      console.error('Error finding user:', error);
      throw error;
    }
  }
};