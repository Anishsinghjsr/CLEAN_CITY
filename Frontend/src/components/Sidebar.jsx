import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";


function Sidebar(){

    const navigate = useNavigate();


    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");

    };


    return(

        <div className="sidebar">

            <h2 className="logo">
                Clean City
            </h2>


            <Link to="/dashboard">
                🏠 Dashboard
            </Link>


            <Link to="/raise-complaint">
                📝 Raise Complaint
            </Link>


            <Link to="/my-complaints">
                📋 My Complaints
            </Link>


            <Link to="/employee">
                👷 Employee Panel
            </Link>


            <Link to="/admin">
                👨‍💼 Admin Panel
            </Link>



            <button 
            className="logout-btn"
            onClick={logout}
            >

                🚪 Logout

            </button>


        </div>

    )

}


export default Sidebar;