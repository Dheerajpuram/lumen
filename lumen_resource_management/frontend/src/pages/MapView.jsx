import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { getDevices } from '../services/api'

const MapView = () => {
  const { id } = useParams()
  
  const [devices, setDevices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [mapCenter, setMapCenter] = useState([40.7128, -74.0060])
  const [mapZoom, setMapZoom] = useState(10)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Show specific device only
        const response = await getDevices()
        const device = response.data.find(d => d.id === parseInt(id))
        if (device && device.latitude && device.longitude) {
          setMapCenter([device.latitude, device.longitude])
          setMapZoom(15)
          // Only show the specific device
          setDevices([{
            ...device,
            // Use only device-specific coordinates
            latitude: device.latitude,
            longitude: device.longitude
          }])
        }
      } catch (err) {
        setError('Failed to fetch map data')
        console.error('Error fetching map data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  if (loading) {
    return <div className="loading">Loading map...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  if (devices.length === 0) {
    return <div className="error">No devices with coordinates found</div>
  }

  return (
    <div>
      <h1>Map View</h1>
      <p>Showing device: {devices[0]?.name || 'Loading...'}</p>
      <div className="card">
        <div className="map-container">
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {devices.map((device, index) => (
              <Marker
                key={`${device.id}-${index}`}
                position={[device.latitude, device.longitude]}
              >
                <Popup>
                  <div>
                    <h3>{device.name}</h3>
                    <p><strong>Type:</strong> {device.type}</p>
                    <p><strong>Model:</strong> {device.model || 'N/A'}</p>
                    <p><strong>Status:</strong> {device.status}</p>
                    {device.location_name && (
                      <p><strong>Location:</strong> {device.location_name}</p>
                    )}
                    <p><strong>Coordinates:</strong> {device.latitude.toFixed(4)}, {device.longitude.toFixed(4)}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  )
}

export default MapView