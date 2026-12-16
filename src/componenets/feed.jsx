import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { BASE_URL } from '../utils/constants.js'
import { addfeed } from '../utils/feedslice.js'
import UserCard from './usercard.jsx'

const Feed = () => {
  const feed=useSelector((state) => state.feed);
  console.log("feed",feed)
  const dispatch=useDispatch();
  const getfeed=async()=>{
if(feed.length>0) return;
try{
       const res=await axios.get(BASE_URL+"/feed",{withCredentials:true})
       console.log("feed data",res.data?.data)
     dispatch(addfeed(res.data))
}
catch(err){
  console.error("Error fetching feed:", err);
}


  }
  useEffect(()=>{
getfeed()
  },[]);
  return feed?.length > 0 && (
    <div className='flex w-full justify-center my-10'>
       <UserCard user={feed[1]} />
       {/*here  in user card we are passing the first user from the feed array to the user card component and in user card component we are displaying the user details and we can also use this user details to show the user if the login is successful or not. */}
    </div>
  )
}

export default Feed
