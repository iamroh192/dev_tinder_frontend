
import { useNavigate,Link } from "react-router-dom";
import AuthLogout from "../mutationHooks/useAuthenticateLogout";

const Navbar = () => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const logoutMutate = AuthLogout()
    const navigate = useNavigate()

    const handleLogout = ()=>{
        logoutMutate.mutate()
    }

    const handleProfile = ()=>{
        navigate("/profile")
    }
  return (
    <div className="navbar bg-base-300 shadow-sm">
        <div className="flex-1">
            <p className="btn btn-ghost text-xl" onClick={()=>navigate("/feed")}>DevTinder</p>
        </div>

        {user && 
            <div className="flex">
                <div className="m-1 mr-4 text-xl">{user.firstName + " "+ user.lastName}</div>
                <div className="dropdown dropdown-end mr-3">

                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img
                            alt="Tailwind CSS Navbar component"
                            src={user?.photoURL} />
                        </div>
                    </div>
                    <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li onClick={handleProfile}>
                        <p className="justify-between">
                            Profile
                        </p>
                    </li>
                    <li onClick={()=>navigate("/connections")}><p>Connections</p></li>
                    <li  onClick={()=>navigate("/requests")}><p>Requests</p></li>
                    <li><p onClick={handleLogout}>Logout</p></li>
                    </ul>
                </div>
            </div>
        }
    </div>
)
}

export default Navbar