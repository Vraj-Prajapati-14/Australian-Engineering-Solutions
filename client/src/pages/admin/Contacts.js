import React, { useState, useEffect } from 'react';
import { contactAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import './Contacts.css';

const statusOptions = ['all', 'new', 'contacted', 'in-progress', 'completed', 'archived'];

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [updateStatus, setUpdateStatus] = useState('');

  useEffect(() => {
    fetchContacts();
  }, [status, search]);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await contactAPI.getAll({ status, search });
      setContacts(res.data.contacts || []);
    } catch (err) {
      toast.error('Failed to fetch contacts');
    } finally {
      setLoading(false);
    }
  };

  const openDetails = (contact) => {
    setSelected(contact);
    setAdminNotes(contact.adminNotes || '');
    setUpdateStatus(contact.status || 'new');
  };

  const handleUpdate = async () => {
    try {
      await contactAPI.update(selected._id, { status: updateStatus, adminNotes });
      toast.success('Contact updated');
      setSelected(null);
      fetchContacts();
    } catch {
      toast.error('Update failed');
    }
  };

  return (
    <div className="contacts-admin-page">
      <h1>Contact Inquiries - Australian Engineering Solutions</h1>
      <div className="contacts-controls">
        <input placeholder="Search by name, email, subject, company..." value={search} onChange={e => setSearch(e.target.value)} />
        <select value={status} onChange={e => setStatus(e.target.value)}>
          {statusOptions.map(opt => <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>)}
        </select>
      </div>
      {loading ? <div>Loading...</div> : (
        <div className="contacts-table-wrapper">
          <table className="contacts-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
                <th>Subject</th>
                <th>Service</th>
                <th>Budget</th>
                <th>Timeline</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map(c => (
                <tr key={c._id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.company}</td>
                  <td>{c.subject}</td>
                  <td>{c.service}</td>
                  <td>{c.budget}</td>
                  <td>{c.timeline}</td>
                  <td>{c.status}</td>
                  <td>{new Date(c.createdAt).toLocaleString()}</td>
                  <td><button onClick={() => openDetails(c)}>View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selected && (
        <div className="contact-modal-overlay" onClick={() => setSelected(null)}>
          <div className="contact-modal" onClick={e => e.stopPropagation()}>
            <h2>Contact Details</h2>
            <ul>
              <li><strong>Name:</strong> {selected.name}</li>
              <li><strong>Email:</strong> {selected.email}</li>
              <li><strong>Phone:</strong> {selected.phone}</li>
              <li><strong>Company:</strong> {selected.company}</li>
              <li><strong>Subject:</strong> {selected.subject}</li>
              <li><strong>Service:</strong> {selected.service}</li>
              <li><strong>Budget:</strong> {selected.budget}</li>
              <li><strong>Timeline:</strong> {selected.timeline}</li>
              <li><strong>Status:</strong> {selected.status}</li>
              <li><strong>Admin Notes:</strong> <textarea value={adminNotes} onChange={e => setAdminNotes(e.target.value)} /></li>
              <li><strong>Replied By:</strong> {selected.repliedBy || '-'}</li>
              <li><strong>Replied At:</strong> {selected.repliedAt ? new Date(selected.repliedAt).toLocaleString() : '-'}</li>
              <li><strong>Created At:</strong> {new Date(selected.createdAt).toLocaleString()}</li>
              <li><strong>Updated At:</strong> {new Date(selected.updatedAt).toLocaleString()}</li>
            </ul>
            <div className="modal-actions">
              <select value={updateStatus} onChange={e => setUpdateStatus(e.target.value)}>
                {statusOptions.filter(opt => opt !== 'all').map(opt => <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>)}
              </select>
              <button onClick={handleUpdate}>Save</button>
              <button onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contacts; 