import { useEffect, useState } from "react"

export default function ApplicationQueuePage() {
  const [apps, setApps] = useState([])

  useEffect(() => {
    fetch("http://localhost:5000/applications")
      .then(res => res.json())
      .then(setApps)
  }, [])

  return (
    <div>
      <h2>Application Queue</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Trust</th>
            <th>Risk</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {apps.map(app => (
            <tr key={app.id}>
              <td>{app.name}</td>
              <td>{app.trustScore}</td>
              <td>{app.risk}</td>
              <td>{app.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
