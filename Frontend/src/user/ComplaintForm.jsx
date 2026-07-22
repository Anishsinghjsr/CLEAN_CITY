import { useState, useEffect } from "react";
import api from "../api/axios";
import "./ComplaintForm.css";


function ComplaintForm(){


const [categories,setCategories]=useState([]);

const [form,setForm]=useState({

title:"",
description:"",
category:"",
priority:"Medium",
location:"",
latitude:"",
longitude:""

});



useEffect(()=>{

getCategories();

},[]);



const getCategories=async()=>{

try{

const res=await api.get("/categories/");

setCategories(res.data);

}

catch(err){

console.log(err);

}

};




const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};





const submitComplaint=async(e)=>{

e.preventDefault();


try{


await api.post("/complaints/",form);


alert("Complaint Submitted Successfully");


setForm({

title:"",
description:"",
category:"",
priority:"Medium",
location:"",
latitude:"",
longitude:""

});


}

catch(err){

console.log(err.response?.data);

alert("Complaint Failed");

}


};





return(


<div className="complaint-page">



<div className="complaint-box">


<h1>
Raise Complaint
</h1>


<p>
Help us make the city cleaner
</p>




<form onSubmit={submitComplaint}>


<input

name="title"

placeholder="Complaint Title"

value={form.title}

onChange={handleChange}

/>





<textarea

name="description"

placeholder="Describe problem"

value={form.description}

onChange={handleChange}

/>





<select

name="category"

value={form.category}

onChange={handleChange}

>


<option value="">
Select Category
</option>


{

categories.map(item=>(


<option

key={item.id}

value={item.id}

>

{item.name}

</option>


))


}



</select>





<select

name="priority"

value={form.priority}

onChange={handleChange}

>


<option>
Low
</option>


<option>
Medium
</option>


<option>
High
</option>


</select>





<input

name="location"

placeholder="Location"

value={form.location}

onChange={handleChange}

/>





<input

name="latitude"

placeholder="Latitude"

value={form.latitude}

onChange={handleChange}

/>





<input

name="longitude"

placeholder="Longitude"

value={form.longitude}

onChange={handleChange}

/>





<button>

Submit Complaint

</button>



</form>


</div>


</div>


)

}


export default ComplaintForm;