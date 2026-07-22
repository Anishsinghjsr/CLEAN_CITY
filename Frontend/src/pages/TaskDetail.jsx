import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import "./TaskDetail.css";


function TaskDetail(){

    const {id}=useParams();

    const [task,setTask]=useState(null);
    const [complaint,setComplaint]=useState(null);


    useEffect(()=>{

        loadData();

    },[]);
    
    const completeTask = async()=>{

    try{

        await api.patch(
            `tasks/${id}/`,
            {
                status:"COMPLETED"
            }
        );


        alert("Task Completed");


        loadData();


    }
    catch(error){

        console.log(error);

        alert("Update Failed");

    }

};



    const loadData=async()=>{

        try{

            const taskRes =
            await api.get(`tasks/${id}/`);

            setTask(taskRes.data);



            const complaintRes =
            await api.get(
            `complaints/${taskRes.data.complaint}/`
            );


            setComplaint(
            complaintRes.data
            );


        }
        catch(error){

            console.log(error);

        }

    };



    if(!task || !complaint){

        return <h2>Loading...</h2>

    }



    return(

        <div className="task-detail">


            <h1>
                Task Details
            </h1>


            <div className="detail-card">


                <h2>
                    {complaint.title}
                </h2>


                <p>
                    <b>Description:</b>
                    <br/>
                    {complaint.description}
                </p>



                <p>
                    <b>Status:</b>
                    {task.status}
                </p>
                
                <button
onClick={completeTask}
className="complete-btn"
>
    Mark Completed
</button>


                <p>
                    <b>Location:</b>
                    <br/>

                    Latitude:
                    {complaint.latitude}

                    <br/>

                    Longitude:
                    {complaint.longitude}

                </p>



            </div>


        </div>

    )

}


export default TaskDetail;