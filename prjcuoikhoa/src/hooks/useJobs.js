import { useState, useEffect } from 'react';
import { jobsAPI } from '../services/api';

export const useJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Lấy danh sách công việc khi component mount
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await jobsAPI.getAll();
      setJobs(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const addJob = async (jobData) => {
    setLoading(true);
    setError(null);
    try {
      const newJob = await jobsAPI.create(jobData);
      setJobs([...jobs, newJob]);
      return newJob;
    } catch (err) {
      setError(err.message);
      console.error('Error adding job:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateJob = async (id, jobData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedJob = await jobsAPI.update(id, jobData);
      setJobs(jobs.map(job => job.id === id ? updatedJob : job));
      return updatedJob;
    } catch (err) {
      setError(err.message);
      console.error('Error updating job:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteJob = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await jobsAPI.delete(id);
      setJobs(jobs.filter(job => job.id !== id));
    } catch (err) {
      setError(err.message);
      console.error('Error deleting job:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const searchJobs = async (filters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await jobsAPI.search(filters);
      setJobs(data);
    } catch (err) {
      setError(err.message);
      console.error('Error searching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  return { 
    jobs, 
    loading, 
    error, 
    addJob, 
    updateJob, 
    deleteJob, 
    searchJobs,
    refreshJobs: fetchJobs 
  };
};