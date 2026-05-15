import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as authService from '../../services/authService';
import {
  FaUsers, FaSearch, FaUserShield, FaUser, FaTrash,
  FaEnvelope, FaCalendarAlt, FaSync, FaTimes,
  FaToggleOn, FaToggleOff,
} from 'react-icons/fa';

export default function AdminUsers() {
  const [users, setUsers]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await authService.getAllUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (e) { toast.error('Failed to load users'); }
    finally { setLoading(false); }
  };

  const toggleAdmin = async (user) => {
    const making = user.role !== 'admin';
    if (!window.confirm(`${making ? 'Grant admin to' : 'Remove admin from'} ${user.name}?`)) return;
    try {
      await authService.updateUser(user._id, { role: making ? 'admin' : 'user' });
      toast.success(`${user.name} is now ${making ? 'an admin' : 'a regular user'}`);
      setUsers(prev => prev.map(u => u._id === user._id ? { ...u, role: making ? 'admin' : 'user' } : u));
    } catch (e) { toast.error(e.response?.data?.message || 'Update failed'); }
  };

  const deleteUser = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await authService.deleteUser(id);
      toast.success('User deleted');
      setUsers(prev => prev.filter(u => u._id !== id));
    } catch (e) { toast.error(e.response?.data?.message || 'Delete failed'); }
    finally { setDeletingId(null); }
  };

  const filtered = users.filter(u => {
    const q = search.toLowerCase();
    return !q || u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q);
  });

  const adminCount = users.filter(u => u.role === 'admin').length;

  return (
    <div className="adm-body">
      {/* Toolbar */}
      <div className="adm-toolbar">
        <div className="adm-search-box">
          <FaSearch />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or email…"
            className="adm-search-input"
          />
          {search && <button onClick={() => setSearch('')} className="adm-clear-btn"><FaTimes /></button>}
        </div>
        <button onClick={fetchUsers} className="adm-icon-btn" title="Refresh"><FaSync /></button>
      </div>

      {/* Summary chips */}
      <div className="adm-chips">
        <span className="adm-chip"><FaUsers /> {users.length} Total</span>
        <span className="adm-chip accent"><FaUserShield /> {adminCount} Admins</span>
        <span className="adm-chip success"><FaUser /> {users.length - adminCount} Customers</span>
      </div>

      <p className="adm-count">{filtered.length} user{filtered.length !== 1 ? 's' : ''}</p>

      <div className="adm-card" style={{ padding: 0 }}>
        <div className="adm-table-wrap">
          {loading ? (
            <div className="adm-center"><div className="loading-spinner-lg" /></div>
          ) : (
            <table className="adm-table">
              <thead>
                <tr>
                  <th><FaUser /> User</th>
                  <th><FaEnvelope /> Email</th>
                  <th><FaCalendarAlt /> Joined</th>
                  <th>Role</th>
                  <th>Admin Access</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={6} className="adm-empty-cell">No users found</td></tr>
                ) : filtered.map(user => (
                  <tr key={user._id}>
                    <td>
                      <div className="adm-user-cell">
                        <div className="adm-user-avatar">{user.name?.charAt(0).toUpperCase()}</div>
                        <strong>{user.name}</strong>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>{new Date(user.createdAt).toLocaleDateString('en-GB')}</td>
                    <td>
                      <span className={`adm-badge ${user.role === 'admin' ? 'warning' : 'info'}`}>
                        {user.role === 'admin' ? <><FaUserShield /> Admin</> : <><FaUser /> Customer</>}
                      </span>
                    </td>
                    <td>
                      <button
                        className={`adm-toggle-btn ${user.role === 'admin' ? 'on' : 'off'}`}
                        onClick={() => toggleAdmin(user)}
                        title={user.role === 'admin' ? 'Remove admin' : 'Grant admin'}
                      >
                        {user.role === 'admin' ? <FaToggleOn /> : <FaToggleOff />}
                        <span>{user.role === 'admin' ? 'Admin' : 'User'}</span>
                      </button>
                    </td>
                    <td>
                      <div className="adm-actions">
                        <button
                          onClick={() => deleteUser(user._id, user.name)}
                          className="adm-btn del"
                          title="Delete user"
                          disabled={deletingId === user._id}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
