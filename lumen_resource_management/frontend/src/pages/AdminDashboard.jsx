import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { authAPI } from '../services/api'

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsResponse, usersResponse] = await Promise.all([
          authAPI.getProfile().then(() => fetch('http://localhost:8000/api/admin/dashboard/').then(r => r.json())),
          authAPI.getProfile().then(() => fetch('http://localhost:8000/api/admin/users/').then(r => r.json()))
        ])
        
        setStats(statsResponse)
        setUsers(usersResponse)
      } catch (err) {
        setError('Failed to fetch admin data')
        console.error('Error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleLogout = () => {
    logout()
  }

  if (loading) {
    return <div className="loading">Loading admin dashboard...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  return (
    <div>
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-user-info">
          <span>Welcome, {user?.full_name || user?.username}</span>
          <button onClick={handleLogout} className="btn-secondary">Logout</button>
        </div>
      </div>

      <div className="admin-stats">
        <h2>Database Overview</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Devices</h3>
            <p className="stat-number">{stats?.total_devices || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Total Locations</h3>
            <p className="stat-number">{stats?.total_locations || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-number">{stats?.total_users || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Total Alerts</h3>
            <p className="stat-number">{stats?.total_alerts || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Utilization Logs</h3>
            <p className="stat-number">{stats?.total_utilization_logs || 0}</p>
          </div>
        </div>
      </div>

      <div className="admin-section">
        <h2>User Management</h2>
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>{user.full_name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`role-badge role-${user.role.toLowerCase()}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <select 
                      className="role-select"
                      defaultValue={user.role}
                      onChange={(e) => {
                        // Update user role
                        fetch(`http://localhost:8000/api/admin/users/${user.id}/role/`, {
                          method: 'PUT',
                          headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('access_token')}`
                          },
                          body: JSON.stringify({ role: e.target.value })
                        }).then(() => {
                          // Refresh users list
                          window.location.reload()
                        })
                      }}
                    >
                      <option value="Admin">Admin</option>
                      <option value="Manager">Manager</option>
                      <option value="Technician">Technician</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="admin-section">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button className="btn-primary">Add Device</button>
          <button className="btn-primary">Add Location</button>
          <button className="btn-primary">View All Devices</button>
          <button className="btn-primary">View All Locations</button>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard