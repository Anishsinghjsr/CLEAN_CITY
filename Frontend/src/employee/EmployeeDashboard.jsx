import { useEffect, useState } from "react";
import api from "../api/axios";

import Sidebar from "../components/Sidebar";

import "./EmployeeDashboard.css";


function EmployeeDashboard(){


    const [tasks,setTasks] = useState([]);



    useEffect(()=>{

        loadTasks();

    },[]);



    const loadTasks = async()=>{

        try{

            const res = await api.get("/tasks/");

            setTasks(res.data);

        }

        catch(err){

            console.log(err);

        }

    };



    const totalTasks = tasks.length;


    const completedTasks = tasks.filter(
        (task)=>task.status==="COMPLETED"
    ).length;



    const pendingTasks = tasks.filter(
        (task)=>task.status!=="COMPLETED"
    ).length;




    return(


        <div className="layout">


            <Sidebar/>




            <div className="employee-dashboard">



                <h1>
                    Employee Dashboard
                </h1>





                <div className="stats-grid">


                    <div className="stat-card blue">

                        <h2>
                            {totalTasks}
                        </h2>

                        <p>
                            Total Tasks
                        </p>

                    </div>





                    <div className="stat-card green">

                        <h2>
                            {completedTasks}
                        </h2>

                        <p>
                            Completed
                        </p>

                    </div>





                    <div className="stat-card orange">

                        <h2>
                            {pendingTasks}
                        </h2>

                        <p>
                            Pending
                        </p>

                    </div>



                </div>






                <h2 className="task-title">

                    Assigned Tasks

                </h2>





                <div className="task-container">



                {
                    tasks.length===0 ?

                    (

                        <p>
                            No Tasks Assigned
                        </p>

                    )

                    :

                    tasks.map((task)=>(



                        <div 
                        className="task-card"
                        key={task.id}
                        >



                            <h3>

                                {task.complaint_title}

                            </h3>



                            <p>
                                Employee : {task.employee_name}
                            </p>



                            <p>
                                Status : {task.status}
                            </p>



                            <p>
                                Assigned : {
                                    new Date(
                                        task.assigned_at
                                    ).toLocaleDateString()
                                }
                            </p>





                            {
                                task.completed_at &&

                                <p>
                                    Completed : {
                                    new Date(
                                    task.completed_at
                                    ).toLocaleDateString()
                                    }
                                </p>

                            }





                            {
                                task.after_image &&

                                <img
                                src={task.after_image}
                                className="task-image"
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


export default EmployeeDashboard;