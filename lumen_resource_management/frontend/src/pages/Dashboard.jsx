import { useState, useEffect } from 'react'
import { getDashboardStats } from '../services/api'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getDashboardStats()
        setStats(response.data)
      } catch (err) {
        setError('Failed to fetch dashboard statistics')
        console.error('Error fetching stats:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return <div className="loading">Loading dashboard...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  const kpiCards = [
    { label: 'Total Devices', value: stats?.total_devices || 0, color: '#3498db' },
    { label: 'Active', value: stats?.active_devices || 0, color: '#27ae60' },
    { label: 'Maintenance', value: stats?.maintenance_devices || 0, color: '#f39c12' },
    { label: 'Faulty', value: stats?.faulty_devices || 0, color: '#e74c3c' },
    { label: 'Decommissioned', value: stats?.decommissioned_devices || 0, color: '#95a5a6' },
  ]

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="card-grid">
        {kpiCards.map((card, index) => (
          <div key={index} className="card kpi-card">
            <div 
              className="kpi-number" 
              style={{ color: card.color }}
            >
              {card.value}
            </div>
            <div className="kpi-label">{card.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard