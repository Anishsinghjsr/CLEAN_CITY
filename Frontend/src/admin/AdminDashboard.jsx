import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/axios";

import Sidebar from "../components/Sidebar";

import "./AdminDashboard.css";


function AdminDashboard(){


    const [dashboard,setDashboard] = useState({

        total_complaints:0,

        pending_complaints:0,

        in_progress_complaints:0,

        completed_complaints:0,

        total_employees:0,

        total_tasks:0

    });



    useEffect(()=>{

        loadDashboard();

    },[]);



    const loadDashboard = async()=>{

        try{

            const res = await api.get("/dashboard/admin/");

            setDashboard(res.data);

        }

        catch(err){

            console.log(err);

        }

    };



    return(

        <div className="layout">


            <Sidebar/>



            <div className="admin-dashboard">


                <h1>
                    Admin Dashboard
                </h1>



                <div className="card-grid">



                    <div className="card blue">

                        <h2>
                            {dashboard.total_complaints}
                        </h2>

                        <p>
                            Total Complaints
                        </p>

                    </div>




                    <div className="card orange">

                        <h2>
                            {dashboard.pending_complaints}
                        </h2>

                        <p>
                            Pending
                        </p>

                    </div>





                    <div className="card purple">

                        <h2>
                            {dashboard.in_progress_complaints}
                        </h2>

                        <p>
                            In Progress
                        </p>

                    </div>





                    <div className="card green">

                        <h2>
                            {dashboard.completed_complaints}
                        </h2>

                        <p>
                            Completed
                        </p>

                    </div>





                    <div className="card dark">

                        <h2>
                            {dashboard.total_employees}
                        </h2>

                        <p>
                            Employees
                        </p>

                    </div>





                    <div className="card pink">

                        <h2>
                            {dashboard.total_tasks}
                        </h2>

                        <p>
                            Total Tasks
                        </p>

                    </div>



                </div>





                <div className="admin-buttons">


                    <Link to="/admin/assign-task">


                        <button>

                            Assign Task

                        </button>


                    </Link>


                </div>



            </div>



        </div>


    );

}


export default AdminDashboard;