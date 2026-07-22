import { useEffect, useState } from "react";
import api from "../api/axios";
import "./AssignTask.css";


function AssignTask(){


const [complaints,setComplaints] = useState([]);
const [employees,setEmployees] = useState([]);

const [complaint,setComplaint] = useState("");
const [employee,setEmployee] = useState("");



useEffect(()=>{

loadComplaints();
loadEmployees();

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



const loadEmployees = async()=>{

try{

const res = await api.get("/employees/");

setEmployees(res.data);

}

catch(err){

console.log(err);

}

};




const assignTask = async(e)=>{

e.preventDefault();


if(!complaint || !employee){

alert("Select Complaint and Employee");

return;

}



try{


await api.post("/tasks/",{


complaint:complaint,

employee:employee,

status:"ASSIGNED"


});



alert("Task Assigned Successfully");


setComplaint("");

setEmployee("");


}

catch(err){

console.log(err.response?.data);

alert("Failed To Assign Task");

}



};



return(


<div className="assign-page">



<div className="assign-box">


<h1>
Assign Task
</h1>


<p>
Assign complaint work to available employee
</p>




<form onSubmit={assignTask}>


<label>
Select Complaint
</label>


<select

value={complaint}

onChange={
(e)=>setComplaint(e.target.value)
}

>


<option value="">
Choose Complaint
</option>



{

complaints.map(item=>(

<option
key={item.id}
value={item.id}
>

{item.title}

</option>


))

}



</select>





<label>
Select Employee
</label>


<select

value={employee}

onChange={
(e)=>setEmployee(e.target.value)
}

>



<option value="">
Choose Employee
</option>



{

employees.map(item=>(


<option

key={item.id}

value={item.id}

>


{item.user_name || item.username}


</option>


))

}



</select>





<button>

Assign Task

</button>




</form>



</div>



</div>



)


}



export default AssignTask;