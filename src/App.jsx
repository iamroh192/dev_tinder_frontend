import Body from "./components/Body"
import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom"
import Login from "./components/Login"
import Feed from "./components/Feed"
import Signup from "./components/Signup"
import Profile from "./components/Profile"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {

  return (
    <>
      <BrowserRouter basename="/">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route element={<Body/>} >
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/feed" element={<Feed/>}/>
              <Route path="/profile" element={<Profile />}/>
            </Route>

          </Routes>
      </BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  )
}

export default App
