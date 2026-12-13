import Navbar from './navbar'
import { Outlet } from 'react-router-dom'
import Footer from './footer'
import { useDispatch } from 'react-redux'
import { adduser } from '../utils/userslice.js'
import axios from 'axios'
import { BASE_URL } from '../utils/constants.js'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Body = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const userdata=useSelector( (store)=>store.user)

  const fetchuser =  async() =>{
 try 
 {  const res=await axios .get (BASE_URL +"/profile/view",
      {withCredentials:true})
      dispatch(adduser(res.data))
    
    
    }
      catch(err){
         if (err.response?.status === 401) {
    navigate('/login');
  }
console.log(err)
      }
  }
  useEffect(()=>{
       fetchuser()
  },[])
  // we did all this that ke  jab bhi reload kry to logout na ho jay jab tk token expire na ho jaye
  return (
    <div className="flex min-h-screen flex-col bg-base-100 text-base-content">
      <Navbar />
      <main className="flex flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Body
