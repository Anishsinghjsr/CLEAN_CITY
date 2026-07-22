import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/axios";

import Sidebar from "../components/Sidebar";

import "./UserDashboard.css";


function UserDashboard(){


    const [complaints,setComplaints] = useState([]);



    useEffect(()=>{

        loadComplaints();

    },[]);



    const loadComplaints = async()=>{

        try{

            const res = await api.get("/complaints/");

            setComplaints(res.data);

        }

        catch(err){

            console.log(err);

        }

    };



    const total = complaints.length;


    const pending = complaints.filter(
        (item)=>item.status==="PENDING"
    ).length;



    const progress = complaints.filter(
        (item)=>item.status==="IN_PROGRESS"
    ).length;



    const completed = complaints.filter(
        (item)=>item.status==="COMPLETED"
    ).length;



    return(


        <div className="layout">


            <Sidebar/>




            <div className="user-dashboard">


                <h1>
                    User Dashboard
                </h1>





                <div className="stats-grid">



                    <div className="stat-card blue">

                        <h2>
                            {total}
                        </h2>

                        <p>
                            Total Complaints
                        </p>

                    </div>





                    <div className="stat-card orange">

                        <h2>
                            {pending}
                        </h2>

                        <p>
                            Pending
                        </p>

                    </div>





                    <div className="stat-card purple">

                        <h2>
                            {progress}
                        </h2>

                        <p>
                            In Progress
                        </p>

                    </div>





                    <div className="stat-card green">

                        <h2>
                            {completed}
                        </h2>

                        <p>
                            Completed
                        </p>

                    </div>



                </div>






                <div className="complaint-header">


                    <h2>
                        My Recent Complaints
                    </h2>



                    <Link to="/raise-complaint">

                        <button>
                            + Raise Complaint
                        </button>

                    </Link>


                </div>







                <div className="complaint-grid">



                {

                    complaints.length===0 ?

                    (

                        <p>
                            No complaints found
                        </p>

                    )

                    :

                    complaints.map((item)=>(


                        <div 
                        className="complaint-card"
                        key={item.id}
                        >


                            <h3>
                                {item.title}
                            </h3>



                            <p>
                                {item.description}
                            </p>



                            <p>
                                Status :
                                <b> {item.status}</b>
                            </p>



                            {
                                item.image &&

                                <img
                                src={item.image}
                                className="complaint-image"
                                />

                            }



                        </div>


                    ))

                }



                </div>



            </div>



        </div>


    )


}


export default UserDashboard;