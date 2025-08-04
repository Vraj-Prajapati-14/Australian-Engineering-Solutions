import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaEye, FaEyeSlash, FaCogs } from 'react-icons/fa';
import { authAPI } from '../utils/api';
import './AdminLogin.css';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // Check if already logged in
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      navigate('/admin/dashboard');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await authAPI.login(formData);
      localStorage.setItem('adminToken', response.data.token);
      setSuccess('Login successful! Redirecting...');
      
      // Redirect after a short delay
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-container">
        <div className="admin-login-card">
          <div className="admin-login-header">
            <div className="admin-login-logo">
              <FaCogs />
            </div>
            <h1>Admin Login</h1>
            <p>Access the administrative dashboard</p>
          </div>

          {error && (
            <div className="admin-login-alert admin-login-alert-error">
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="admin-login-alert admin-login-alert-success">
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="admin-login-form">
            <div className="admin-login-form-group">
              <label htmlFor="email">Email Address</label>
              <div className="admin-login-input-wrapper">
                <FaUser className="admin-login-input-icon" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="admin-login-input"
                />
              </div>
            </div>

            <div className="admin-login-form-group">
              <label htmlFor="password">Password</label>
              <div className="admin-login-input-wrapper">
                <FaLock className="admin-login-input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="admin-login-input"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="admin-login-password-toggle"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="admin-login-button"
            >
              {loading ? (
                <span className="admin-login-button-loading">
                  <div className="admin-login-spinner"></div>
                  Logging in...
                </span>
              ) : (
                'Login to Dashboard'
              )}
            </button>
          </form>

          <div className="admin-login-footer">
            <p>Australian Engineering Solutions</p>
            <p>Administrative Access Only</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin; 