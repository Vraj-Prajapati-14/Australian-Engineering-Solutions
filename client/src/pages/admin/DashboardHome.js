import React, { useState, useEffect } from 'react';
import { FaCogs, FaProjectDiagram, FaUsers, FaBlog, FaComments, FaChartBar } from 'react-icons/fa';
import { servicesAPI, projectsAPI, teamAPI, blogAPI, testimonialsAPI, contactAPI, visitorsAPI } from '../../utils/api';
import './DashboardHome.css';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    services: 0,
    projects: 0,
    team: 0,
    blog: 0,
    testimonials: 0,
    contacts: 0,
  });
  const [visitorStats, setVisitorStats] = useState({
    totalVisitors: 0,
    todayVisitors: 0,
    thisWeekVisitors: 0,
    thisMonthVisitors: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      setLoading(true);
      const [services, projects, team, blog, testimonials, contacts, visitors] = await Promise.all([
        servicesAPI.getAll(),
        projectsAPI.getAll(),
        teamAPI.getAll(),
        blogAPI.getAll(),
        testimonialsAPI.getAll(),
        contactAPI.getAll(),
        visitorsAPI.getStats(),
      ]);
      setStats({
        services: services.data.length,
        projects: projects.data.length,
        team: team.data.length,
        blog: blog.data.length,
        testimonials: testimonials.data.length,
        contacts: contacts.data.length,
      });
      setVisitorStats(visitors.data);
      setLoading(false);
    }
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-home-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-home">
      <div className="dashboard-welcome">
        <h1>Welcome to Your Dashboard</h1>
        <p>Manage your Australian Engineering Solutions website content and monitor performance.</p>
      </div>

      {/* Stats Overview */}
      <div className="stats-overview">
        <h2>Overview</h2>
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-icon"><FaCogs /></div><div className="stat-content"><h3>{stats.services}</h3><p>Services</p></div></div>
          <div className="stat-card"><div className="stat-icon"><FaProjectDiagram /></div><div className="stat-content"><h3>{stats.projects}</h3><p>Projects</p></div></div>
          <div className="stat-card"><div className="stat-icon"><FaUsers /></div><div className="stat-content"><h3>{stats.team}</h3><p>Team Members</p></div></div>
          <div className="stat-card"><div className="stat-icon"><FaBlog /></div><div className="stat-content"><h3>{stats.blog}</h3><p>Blog Posts</p></div></div>
          <div className="stat-card"><div className="stat-icon"><FaComments /></div><div className="stat-content"><h3>{stats.testimonials}</h3><p>Testimonials</p></div></div>
          <div className="stat-card"><div className="stat-icon"><FaComments /></div><div className="stat-content"><h3>{stats.contacts}</h3><p>Contacts</p></div></div>
        </div>
      </div>

      {/* Visitors Overview */}
      <div className="stats-overview">
        <h2>Visitor Analytics</h2>
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-icon"><FaChartBar /></div><div className="stat-content"><h3>{visitorStats.totalVisitors}</h3><p>Total Visitors</p></div></div>
          <div className="stat-card"><div className="stat-icon"><FaChartBar /></div><div className="stat-content"><h3>{visitorStats.todayVisitors}</h3><p>Today</p></div></div>
          <div className="stat-card"><div className="stat-icon"><FaChartBar /></div><div className="stat-content"><h3>{visitorStats.thisWeekVisitors}</h3><p>This Week</p></div></div>
          <div className="stat-card"><div className="stat-icon"><FaChartBar /></div><div className="stat-content"><h3>{visitorStats.thisMonthVisitors}</h3><p>This Month</p></div></div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome; 