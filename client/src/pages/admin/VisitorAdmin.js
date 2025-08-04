import React, { useState, useEffect } from 'react';
import { FaSearch, FaUsers, FaGlobe, FaDesktop, FaMobile, FaChartLine, FaEye, FaMapMarkerAlt } from 'react-icons/fa';
import { visitorsAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import Chart from 'chart.js/auto';
import './VisitorAdmin.css';

const VisitorAdmin = () => {
  const [visitors, setVisitors] = useState([]);
  const [uniqueVisitors, setUniqueVisitors] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [timeRange, setTimeRange] = useState('7d');
  const [tab, setTab] = useState('all');
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchVisitors();
    fetchStats();
    fetchUniqueVisitors();
  }, [timeRange]);

  useEffect(() => {
    if (visitors.length > 0) {
      renderChart();
    }
  }, [visitors]);

  const fetchVisitors = async () => {
    try {
      setLoading(true);
      const response = await visitorsAPI.getAll();
      setVisitors(response.data);
    } catch (error) {
      toast.error('Failed to fetch visitors');
      console.error('Error fetching visitors:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await visitorsAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchUniqueVisitors = async () => {
    try {
      const response = await visitorsAPI.getUnique();
      setUniqueVisitors(response.data);
    } catch (error) {
      console.error('Error fetching unique visitors:', error);
    }
  };

  const filteredVisitors = visitors.filter(visitor => {
    return visitor.ipAddress?.toLowerCase().includes(searchTerm.toLowerCase()) ||
           visitor.userAgent?.toLowerCase().includes(searchTerm.toLowerCase()) ||
           visitor.page?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const filteredUniqueVisitors = uniqueVisitors.filter(visitor => {
    return visitor.ipAddress?.toLowerCase().includes(searchTerm.toLowerCase()) ||
           visitor.sessionId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
           visitor.country?.toLowerCase().includes(searchTerm.toLowerCase()) ||
           visitor.city?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const getDeviceIcon = (userAgent, device) => {
    if (device && device.toLowerCase().includes('mobile')) return <FaMobile />;
    if (userAgent && userAgent.toLowerCase().includes('mobile')) return <FaMobile />;
    return <FaDesktop />;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  // Chart.js traffic graph
  const renderChart = () => {
    const ctx = document.getElementById('trafficChart');
    if (!ctx) return;
    // Group by date
    const dateCounts = {};
    visitors.forEach(v => {
      const date = new Date(v.visitDate || v.createdAt).toLocaleDateString();
      dateCounts[date] = (dateCounts[date] || 0) + 1;
    });
    const labels = Object.keys(dateCounts);
    const data = Object.values(dateCounts);
    if (window.trafficChartInstance) window.trafficChartInstance.destroy();
    window.trafficChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Total Visits',
          data,
          fill: false,
          borderColor: '#007bff',
          tension: 0.1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        }
      }
    });
  };

  if (loading) {
    return (
      <div className="visitor-admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading visitor data...</p>
      </div>
    );
  }

  return (
    <div className="visitor-admin">
      <div className="visitor-admin-header">
        <div className="visitor-admin-title">
          <h1>Visitor Analytics</h1>
          <p>Monitor website traffic and visitor behavior</p>
        </div>
        <div className="time-range-selector">
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
            <option value="1d">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="visitor-stats">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <FaUsers />
            </div>
            <div className="stat-content">
              <h3>{stats.totalVisitors || 0}</h3>
              <p>Total Visitors</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FaGlobe />
            </div>
            <div className="stat-content">
              <h3>{stats.uniqueVisitors || 0}</h3>
              <p>Unique Visitors</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FaDesktop />
            </div>
            <div className="stat-content">
              <h3>{stats.desktopUsers || 0}</h3>
              <p>Desktop Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FaMobile />
            </div>
            <div className="stat-content">
              <h3>{stats.mobileUsers || 0}</h3>
              <p>Mobile Users</p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="analytics-section">
        <div className="analytics-header">
          <h2>Traffic Overview</h2>
        </div>
        <canvas id="trafficChart" height="80"></canvas>
      </div>

      {/* Tabs for All/Unique Visitors */}
      <div className="visitor-tabs">
        <button className={tab === 'all' ? 'active' : ''} onClick={() => setTab('all')}>All Visitors</button>
        <button className={tab === 'unique' ? 'active' : ''} onClick={() => setTab('unique')}>Unique Visitors</button>
      </div>

      {/* Search */}
      <div className="visitor-admin-controls">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search visitors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Visitors List */}
      {tab === 'all' ? (
        <div className="visitors-list">
          <div className="visitors-header">
            <h2>Recent Visitors</h2>
            <p>Showing {filteredVisitors.length} of {visitors.length} visitors</p>
          </div>
          {filteredVisitors.length === 0 ? (
            <div className="no-visitors">
              <p>No visitors found</p>
            </div>
          ) : (
            <div className="visitors-table">
              <table>
                <thead>
                  <tr>
                    <th>Device</th>
                    <th>IP Address</th>
                    <th>Page</th>
                    <th>Browser</th>
                    <th>OS</th>
                    <th>Country</th>
                    <th>City</th>
                    <th>Region</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVisitors.map(visitor => (
                    <tr key={visitor._id}>
                      <td className="device-cell">{getDeviceIcon(visitor.userAgent, visitor.device)}</td>
                      <td>{visitor.ipAddress || 'N/A'}</td>
                      <td>{visitor.page || 'N/A'}</td>
                      <td>{visitor.browser || 'Unknown'}</td>
                      <td>{visitor.os || visitor.operatingSystem || 'Unknown'}</td>
                      <td>{visitor.country || 'N/A'}</td>
                      <td>{visitor.city || 'N/A'}</td>
                      <td>{visitor.region || 'N/A'}</td>
                      <td>{formatDate(visitor.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="visitors-list">
          <div className="visitors-header">
            <h2>Unique Visitors</h2>
            <p>Showing {filteredUniqueVisitors.length} of {uniqueVisitors.length} unique visitors</p>
          </div>
          {filteredUniqueVisitors.length === 0 ? (
            <div className="no-visitors">
              <p>No unique visitors found</p>
            </div>
          ) : (
            <div className="visitors-table">
              <table>
                <thead>
                  <tr>
                    <th>Device</th>
                    <th>IP Address</th>
                    <th>Session ID</th>
                    <th>Country</th>
                    <th>City</th>
                    <th>Region</th>
                    <th>Date</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUniqueVisitors.map(visitor => (
                    <tr key={visitor._id}>
                      <td className="device-cell">{getDeviceIcon(visitor.userAgent, visitor.device)}</td>
                      <td>{visitor.ipAddress || 'N/A'}</td>
                      <td>{visitor.sessionId || 'N/A'}</td>
                      <td>{visitor.country || 'N/A'}</td>
                      <td>{visitor.city || 'N/A'}</td>
                      <td>{visitor.region || 'N/A'}</td>
                      <td>{formatDate(visitor.createdAt)}</td>
                      <td>
                        <button className="eye-btn" onClick={() => { setSelectedVisitor(visitor); setShowModal(true); }}>
                          <FaEye />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Visitor Details Modal */}
      {showModal && selectedVisitor && (
        <div className="visitor-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="visitor-modal" onClick={e => e.stopPropagation()}>
            <h2>Visitor Details</h2>
            <ul>
              <li><strong>Session ID:</strong> {selectedVisitor.sessionId}</li>
              <li><strong>IP Address:</strong> {selectedVisitor.ipAddress}</li>
              <li><strong>Country:</strong> {selectedVisitor.country}</li>
              <li><strong>City:</strong> {selectedVisitor.city}</li>
              <li><strong>Region:</strong> {selectedVisitor.region}</li>
              <li><strong>Device:</strong> {selectedVisitor.device}</li>
              <li><strong>Browser:</strong> {selectedVisitor.browser}</li>
              <li><strong>OS:</strong> {selectedVisitor.os || selectedVisitor.operatingSystem}</li>
              <li><strong>Timezone:</strong> {selectedVisitor.timezone}</li>
              <li><strong>Referrer:</strong> {selectedVisitor.referrer}</li>
              <li><strong>Last Page Visited:</strong> {selectedVisitor.page}</li>
              <li><strong>Date:</strong> {formatDate(selectedVisitor.createdAt)}</li>
            </ul>
            <button className="close-btn" onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitorAdmin; 