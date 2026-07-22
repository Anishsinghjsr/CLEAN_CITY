import "./Navbar.css";

function Navbar() {

    return (

        <div className="navbar">

            <div className="left">

                <h2>Dashboard</h2>

                <p>Welcome to City Clean Management System</p>

            </div>

            <div className="right">

                <button className="notify">

                    🔔

                </button>

                <div className="profile">

                    <div className="avatar">
                        A
                    </div>

                    <div>

                        <h4>Admin</h4>

                        <span>Administrator</span>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Navbar;