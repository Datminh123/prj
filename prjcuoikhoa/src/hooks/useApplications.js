import { useState, useEffect } from 'react';
import { applicationsAPI } from '../services/api';

export const useApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Lấy danh sách đơn ứng tuyển khi component mount
  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await applicationsAPI.getAll();
      setApplications(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const addApplication = async (applicationData) => {
    setLoading(true);
    setError(null);
    try {
      const newApplication = await applicationsAPI.create(applicationData);
      setApplications([...applications, newApplication]);
      return newApplication;
    } catch (err) {
      setError(err.message);
      console.error('Error adding application:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateApplicationStatus = async (id, status) => {
    setLoading(true);
    setError(null);
    try {
      const updatedApplication = await applicationsAPI.updateStatus(id, status);
      setApplications(applications.map(app => 
        app.id === id ? updatedApplication : app
      ));
      return updatedApplication;
    } catch (err) {
      setError(err.message);
      console.error('Error updating application status:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteApplication = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await applicationsAPI.delete(id);
      setApplications(applications.filter(app => app.id !== id));
    } catch (err) {
      setError(err.message);
      console.error('Error deleting application:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getApplicationsByEmail = async (email) => {
    setLoading(true);
    setError(null);
    try {
      const data = await applicationsAPI.getByEmail(email);
      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching applications by email:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getApplicationsByJobId = async (jobId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await applicationsAPI.getByJobId(jobId);
      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching applications by job:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { 
    applications, 
    loading, 
    error, 
    addApplication, 
    updateApplicationStatus, 
    deleteApplication,
    getApplicationsByEmail,
    getApplicationsByJobId,
    refreshApplications: fetchApplications 
  };
};