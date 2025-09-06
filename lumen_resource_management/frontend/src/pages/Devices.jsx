import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getDevices } from '../services/api'

const Devices = () => {
  const [devices, setDevices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const response = await getDevices()
        setDevices(response.data)
      } catch (err) {
        setError('Failed to fetch devices')
        console.error('Error fetching devices:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchDevices()
  }, [])

  const getStatusClass = (status) => {
    return `status-badge status-${status.toLowerCase()}`
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString()
  }

  const handleCoordinatesClick = (device) => {
    if (device.latitude && device.longitude) {
      window.location.href = `/devices/${device.id}/map`
    }
  }

  if (loading) {
    return <div className="loading">Loading devices...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  return (
    <div>
      <h1>Devices</h1>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Model</th>
              <th>Status</th>
              <th>Location</th>
              <th>Coordinates</th>
              <th>Purchase Date</th>
              <th>EOL Date</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device) => (
              <tr key={device.id}>
                <td>{device.name}</td>
                <td>{device.type}</td>
                <td>{device.model || 'N/A'}</td>
                <td>
                  <span className={getStatusClass(device.status)}>
                    {device.status}
                  </span>
                </td>
                <td>
                  {device.location_name ? (
                    `${device.location_name} (${device.location_city}, ${device.location_region})`
                  ) : (
                    'No Location'
                  )}
                </td>
                <td>
                  {device.latitude && device.longitude ? (
                    <span 
                      className="coordinates-link"
                      onClick={() => handleCoordinatesClick(device)}
                    >
                      📍 {device.latitude.toFixed(4)}, {device.longitude.toFixed(4)}
                    </span>
                  ) : (
                    'N/A'
                  )}
                </td>
                <td>{formatDate(device.purchase_date)}</td>
                <td>{formatDate(device.eol_date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Devices