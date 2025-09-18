import { Outlet,useNavigate,useLocation  } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { useEffect } from "react"



const Body = () => {
  const navigate = useNavigate()
   const location = useLocation();
  useEffect(()=>{
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if(!user && location.pathname !== "/signup"){
      navigate("/login")
    }
  },[])

  return (
    <>
        <Navbar />
        <Outlet />
        <Footer/>
    </>
)
}

export default Body