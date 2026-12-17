import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { BASE_URL } from '../utils/constants.js'
import { addfeed } from '../utils/feedslice.js'
import UserCard from './usercard.jsx'

const Feed = () => {
  const feed = useSelector((state) => state.feed)
  const dispatch = useDispatch()

  const getfeed = async () => {
    if (feed.length > 0) return

    try {
      const res = await axios.get(`${BASE_URL}/feed`, { withCredentials: true })
      console.log('feed data', res.data?.data)
      dispatch(addfeed(res.data))
    } catch (err) {
      console.error('Error fetching feed:', err)
    }
  }

  useEffect(() => {
    getfeed()
  }, [])

  return feed?.length > 0 && (
    <main className="mx-auto flex w-full max-w-7xl flex-col items-center px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 w-full max-w-3xl border-b border-slate-200 pb-5 text-center">
        <p className="text-xs font-bold uppercase text-indigo-700">Discover</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-950">People in your community</h1>
        <p className="mt-2 text-sm text-slate-600">Profiles selected for you.</p>
      </header>
      <div className="w-full max-w-[22rem]">
        <UserCard user={feed[2]} />
      </div>
    </main>
  )
}

export default Feed
