import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./CompleteTask.css";


function CompleteTask(){


const {id}=useParams();

const navigate=useNavigate();



const [remark,setRemark]=useState("");

const [image,setImage]=useState(null);





const submitTask=async(e)=>{


e.preventDefault();



const data=new FormData();


data.append(
"status",
"COMPLETED"
);


data.append(
"employee_remark",
remark
);



if(image){

data.append(
"after_image",
image
);

}



try{


await api.put(

`/tasks/${id}/`,

data,

{

headers:{

"Content-Type":"multipart/form-data"

}

}

);



alert("Task Completed Successfully");


navigate("/employee/tasks");



}

catch(err){

console.log(err.response?.data);

alert("Failed to complete task");


}


};





return(


<div className="complete-page">


<div className="complete-box">


<h1>
Complete Task
</h1>


<p>
Upload cleaning proof and submit remarks
</p>




<form onSubmit={submitTask}>


<label>
Employee Remark
</label>


<textarea

placeholder="Write work details..."

value={remark}

onChange={
(e)=>setRemark(e.target.value)
}

/>





<label>
Upload After Cleaning Image
</label>



<input

type="file"

accept="image/*"

onChange={
(e)=>setImage(e.target.files[0])
}

/>




<button>

Complete Task

</button>



</form>



</div>


</div>



)

}


export default CompleteTask;