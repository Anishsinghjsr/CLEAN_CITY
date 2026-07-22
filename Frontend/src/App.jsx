import { BrowserRouter, Routes, Route } from "react-router-dom";


// AUTH
import Login from "./pages/Login";
import Register from "./pages/Register";


// USER
import UserDashboard from "./user/UserDashboard";
import ComplaintForm from "./user/ComplaintForm";
import MyComplaints from "./user/MyComplaints";


// EMPLOYEE
import EmployeeDashboard from "./employee/EmployeeDashboard";
import EmployeeTasks from "./employee/EmployeeTasks";
import CompleteTask from "./employee/CompleteTask";


// ADMIN
import AdminDashboard from "./admin/AdminDashboard";
import AssignTask from "./admin/AssignTask";



function App(){


return(

<BrowserRouter>


<Routes>



{/* AUTH */}

<Route
path="/"
element={<Login/>}
/>


<Route
path="/register"
element={<Register/>}
/>




{/* USER PANEL */}

<Route
path="/dashboard"
element={<UserDashboard/>}
/>


<Route
path="/raise-complaint"
element={<ComplaintForm/>}
/>


<Route
path="/my-complaints"
element={<MyComplaints/>}
/>






{/* EMPLOYEE PANEL */}

<Route
path="/employee"
element={<EmployeeDashboard/>}
/>


<Route
path="/employee/tasks"
element={<EmployeeTasks/>}
/>


<Route
path="/employee/complete/:id"
element={<CompleteTask/>}
/>






{/* ADMIN PANEL */}

<Route
path="/admin"
element={<AdminDashboard/>}
/>


<Route
path="/admin/assign-task"
element={<AssignTask/>}
/>




</Routes>


</BrowserRouter>


)


}


export default App;