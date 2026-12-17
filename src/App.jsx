

import { BrowserRouter ,Routes,Route} from "react-router-dom";
import Body from "./componenets/body.jsx";
import Login from "./componenets/login.jsx";
import Profile from "./componenets/profile.jsx";
import { Provider } from "react-redux";
import appstore from "./utils/appstore.js";
import Feed from "./componenets/feed.jsx";
import Connections from "./componenets/connections.jsx";
import RequestReceived from "./componenets/requestreceived.jsx";
function App() {
 

  return (
    <>

<Provider store={appstore}>
<BrowserRouter basename="/">
{/* // base name is where our application should route to 
// now we create multiple routes inside our browser router and we can use the link component to navigate between them to do that we have to use routes and route component from react-router-dom and we can use the link component to navigate between them. this routes component is just like a wrapper for differnt components inside our routes we can create small small single routes */}
<Routes>
  <Route path="/" element={<Body/>}>
    <Route path="/" element={<Feed />}/>
   <Route path="/Login" element={<Login/>}/>
    <Route path="/Profile" element={<Profile/>}/>
    <Route path="/connections" element={<Connections />}/>
     <Route path="/requestreceived" element={<RequestReceived />}/>
  </Route>
  {/* // this element will decide waht will render in this path */}
</Routes>

</BrowserRouter>

   {/* <h1 className="text-3xl font-bold">Hello world</h1>
  <button className="btn btn-primary">Button</button> */}
  </Provider>
    </>
   
  )
}

export default App
