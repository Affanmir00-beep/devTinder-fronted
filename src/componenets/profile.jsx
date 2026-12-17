import React from 'react'
import { useSelector } from 'react-redux'
import EditProfile from './editprofile.jsx'

const Profile = () => {
  const user=useSelector((state)=>state.user)
  if (!user) {
    return <p className="w-full p-8 text-center">Loading profile...</p>
  }

  return <EditProfile user={user} />
}

export default Profile
