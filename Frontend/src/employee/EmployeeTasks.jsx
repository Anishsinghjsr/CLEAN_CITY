import { useEffect, useState } from "react";
import api from "../api/axios";
import "./EmployeeTasks.css";


function EmployeeTasks(){

    const [tasks,setTasks] = useState([]);


    useEffect(()=>{

        getTasks();

    },[]);



    const getTasks = async()=>{

        try{

            const res = await api.get("/tasks/");

            setTasks(res.data);

        }
        catch(error){

            console.log(error);

        }

    };



return(

<div className="employee-tasks">


<h1>
My Assigned Tasks
</h1>



<div className="task-list">


{
tasks.length===0 ?

<h3>No Tasks</h3>


:

tasks.map((task)=>(


<div className="task-box" key={task.id}>


<h2>
{task.complaint_title}
</h2>



<p>
Employee :
<b>{task.employee_name}</b>
</p>




<p>
Employee ID :
<b>
{task.employee || "N/A"}
</b>
</p>




<p>
Status :

<span className={
task.status==="COMPLETED"
?
"status completed"
:
"status pending"
}>

{task.status}

</span>

</p>




<p>
Assigned :

{
new Date(task.assigned_at)
.toLocaleDateString()
}

</p>



{
task.completed_at &&

<p>
Completed :

{
new Date(task.completed_at)
.toLocaleDateString()
}

</p>

}



{
task.after_image &&

<img
src={task.after_image}
alt="after"
/>

}



</div>


))


}


</div>



</div>

)


}


export default EmployeeTasks;