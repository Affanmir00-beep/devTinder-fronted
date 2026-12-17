import { useEffect, useState } from 'react'
import axios from 'axios'
import { BASE_URL } from '../utils/constants.js'

const Connections = () => {
  const [connections, setConnections] = useState([])

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/user/connections`, {
          withCredentials: true,
        })
        setConnections(Array.isArray(res.data?.data) ? res.data.data : [])
      } catch (error) {
        console.error('Could not fetch connections:', error)
      }
    }

    fetchConnections()
  }, [])

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold text-slate-950">Your Connections</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {connections.map((connection) => (
          <article key={connection._id} className="card overflow-hidden border border-slate-200 bg-base-100 shadow-md">
            {connection.photourl && (
              <img
                src={connection.photourl}
                alt={`${connection.firstname} ${connection.lastname}`}
                className="h-56 w-full object-cover"
              />
            )}
            <div className="card-body gap-2 p-5">
              <h2 className="card-title text-xl text-slate-950">
                {connection.firstname} {connection.lastname}
              </h2>
              <p className="text-slate-600">Age: {connection.age}</p>
              <p className="text-slate-600">Gender: {connection.gender}</p>
              <p className="text-slate-600">
                Skills: {connection.skills?.length ? connection.skills.join(', ') : 'None listed'}
              </p>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Connections