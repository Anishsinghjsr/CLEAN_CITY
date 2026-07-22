import { useEffect, useState } from "react";
import api from "../api/axios";
import "./MyComplaints.css";


function MyComplaints(){


const [complaints,setComplaints]=useState([]);



useEffect(()=>{

loadComplaints();

},[]);



const loadComplaints=async()=>{


try{

const res=await api.get("/complaints/");

setComplaints(res.data);

}

catch(err){

console.log(err);

}


};




return(


<div className="complaints-page">


<h1>
My Complaints
</h1>



<div className="complaints-grid">



{

complaints.map((item)=>(



<div className="complaint-card" key={item.id}>


<h2>
{item.title}
</h2>


<p>

{item.description}

</p>



<div className="info">


<p>
<b>Category:</b> 
{item.category_name}
</p>


<p>
<b>Priority:</b>

<span className="priority">

{item.priority}

</span>

</p>



<p>
<b>Status:</b>

<span className={

item.status==="COMPLETED"

?

"status completed"

:

"status pending"

}>


{item.status}


</span>


</p>



<p>

<b>Date:</b>

{
new Date(item.created_at)
.toLocaleDateString()

}

</p>


</div>





{

item.after_image &&

<div>

<h4>
After Cleaning Image
</h4>


<img

src={item.after_image}

className="complaint-image"

/>

</div>


}





<div className="timeline">


<div className={

item.status==="PENDING"
||
item.status==="ASSIGNED"
||
item.status==="IN_PROGRESS"
||
item.status==="COMPLETED"

?

"step active"

:

"step"

}>

Pending

</div>



<div className={

item.status==="ASSIGNED"
||
item.status==="IN_PROGRESS"
||
item.status==="COMPLETED"

?

"step active"

:

"step"

}>

Assigned

</div>




<div className={

item.status==="IN_PROGRESS"
||
item.status==="COMPLETED"

?

"step active"

:

"step"

}>

In Progress

</div>





<div className={

item.status==="COMPLETED"

?

"step active"

:

"step"

}>

Completed

</div>



</div>




</div>



))


}



</div>



</div>


)


}


export default MyComplaints;