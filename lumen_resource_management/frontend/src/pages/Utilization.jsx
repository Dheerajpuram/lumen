import { useState, useEffect } from 'react'
import { getUtilizationLogs } from '../services/api'

const Utilization = () => {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await getUtilizationLogs()
        setLogs(response.data)
      } catch (err) {
        setError('Failed to fetch utilization logs')
        console.error('Error fetching utilization logs:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchLogs()
  }, [])

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const getUsageColor = (usage) => {
    if (usage >= 80) return '#e74c3c' // Red
    if (usage >= 60) return '#f39c12' // Orange
    if (usage >= 40) return '#f1c40f' // Yellow
    return '#27ae60' // Green
  }

  if (loading) {
    return <div className="loading">Loading utilization logs...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  return (
    <div>
      <h1>Utilization Logs</h1>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Device</th>
              <th>Type</th>
              <th>Usage (%)</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td>{log.device_name}</td>
                <td>{log.device_type}</td>
                <td>
                  <span 
                    style={{ 
                      color: getUsageColor(log.usage),
                      fontWeight: 'bold'
                    }}
                  >
                    {log.usage}%
                  </span>
                </td>
                <td>{formatDateTime(log.timestamp)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Utilization