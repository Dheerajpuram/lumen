import { useState, useEffect } from 'react'
import { getAlerts } from '../services/api'

const Alerts = () => {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await getAlerts()
        setAlerts(response.data)
      } catch (err) {
        setError('Failed to fetch alerts')
        console.error('Error fetching alerts:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchAlerts()
  }, [])

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const getAlertTypeClass = (alertType) => {
    return alertType.toLowerCase().replace(' ', '-')
  }

  const getStatusClass = (status) => {
    return `status-badge status-${status.toLowerCase()}`
  }

  if (loading) {
    return <div className="loading">Loading alerts...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  return (
    <div>
      <h1>Alerts</h1>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Device</th>
              <th>Type</th>
              <th>Alert Type</th>
              <th>Status</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id}>
                <td>{alert.device_name}</td>
                <td>{alert.device_type}</td>
                <td>
                  <span className={`alert-type ${getAlertTypeClass(alert.alert_type)}`}>
                    {alert.alert_type}
                  </span>
                </td>
                <td>
                  <span className={getStatusClass(alert.status)}>
                    {alert.status}
                  </span>
                </td>
                <td>{formatDateTime(alert.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Alerts