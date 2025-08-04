import React, { useState } from 'react';
import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import { 
  FaTachometerAlt, 
  FaCogs, 
  FaProjectDiagram, 
  FaUsers, 
  FaBlog, 
  FaComments, 
  FaChartBar, 
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaTags
} from 'react-icons/fa';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const menuItems = [
    { icon: FaTachometerAlt, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: FaCogs, label: 'Services', path: '/admin/services' },
    { icon: FaProjectDiagram, label: 'Projects', path: '/admin/projects' },
    { icon: FaUsers, label: 'Team', path: '/admin/team' },
    { icon: FaBlog, label: 'Blog', path: '/admin/blog' },
    { icon: FaTags, label: 'Categories', path: '/admin/categories' },
    { icon: FaComments, label: 'Testimonials', path: '/admin/testimonials' },
    { icon: FaComments, label: 'Contacts', path: '/admin/contacts' },
    { icon: FaChartBar, label: 'Visitors', path: '/admin/visitors' }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <div className="admin-logo">
            <FaCogs />
            <span>Admin Panel</span>
          </div>
          <button className="admin-sidebar-close" onClick={toggleSidebar}>
            <FaTimes />
          </button>
        </div>

        <nav className="admin-nav">
          <ul className="admin-nav-list">
            {menuItems.map((item, index) => (
              <li key={index} className="admin-nav-item">
                <button 
                  className={`admin-nav-link ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => navigate(item.path)}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="admin-sidebar-footer">
          <button className="admin-logout-btn" onClick={handleLogout}>
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <button className="admin-menu-toggle" onClick={toggleSidebar}>
            <FaBars />
          </button>
          <div className="admin-header-content">
            <h1>Admin Dashboard</h1>
            <p>Welcome to Australian Engineering Solutions Admin Panel</p>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="admin-content">
          <Outlet />
        </main>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="admin-overlay" onClick={toggleSidebar}></div>
      )}
    </div>
  );
};

export default AdminDashboard; 