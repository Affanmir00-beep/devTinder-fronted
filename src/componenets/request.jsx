import { useDispatch, useSelector } from 'react-redux'
import { addrequest } from '../utils/requestslice.js'
import axios from 'axios'
import { BASE_URL } from '../utils/constants.js'
import { useEffect } from 'react'


const Request = () => {
  const requests = useSelector((store) => store.request)
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/user/requests/received`, {
          withCredentials: true,
        })
        dispatch(addrequest(Array.isArray(res.data?.data) ? res.data.data : []))
      } catch (err) {
        console.error('Error fetching received requests:', err)
      }
    }

    fetchRequests()
  }, [dispatch])

  if (!requests.length) {
    return (
        
      <main  key={_id} className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="mb-6 text-3xl font-bold text-slate-950">Received Requests</h1>
        <p className="text-slate-600">You have no received requests.</p>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold text-slate-950">Received Requests</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {requests.map((request) => {
          const { photourl, firstname, lastname, age, gender, skills } = request.fromuserid

          return (
            <article key={request._id} className="card overflow-hidden border border-slate-200 bg-base-100 shadow-md">
              {photourl && (
                <img
                  src={photourl}
                  alt={`${firstname} ${lastname}`}
                  className="h-56 w-full object-cover"
                />
              )}
              <div className="card-body gap-2 p-5">
                <h2 className="card-title text-xl text-slate-950">
                  {firstname} {lastname}
                </h2>
                <p className="text-slate-600">Age: {age}</p>
                <p className="text-slate-600">Gender: {gender}</p>
                <p className="text-slate-600">
                  Skills: {skills?.length ? skills.join(', ') : 'None listed'}
                </p>
                <div className="card-actions mt-2 justify-end">
                  <button type="button" className="btn btn-success">
                    Accept
                  </button>
                  <button type="button" className="btn btn-outline btn-error">
                    Reject
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}

export default Request
