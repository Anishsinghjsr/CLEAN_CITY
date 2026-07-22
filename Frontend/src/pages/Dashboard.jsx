import { useEffect, useState } from "react";
import api from "../api/axios";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import "./Dashboard.css";

function Dashboard(){

    const [complaints,setComplaints]=useState([]);
    const [employees,setEmployees]=useState([]);

    useEffect(()=>{

        loadData();

    },[]);

    const loadData=async()=>{

        try{

            const complaintRes=await api.get("complaints/");
            const employeeRes=await api.get("employees/");

            setComplaints(complaintRes.data);
            setEmployees(employeeRes.data);

        }

        catch(error){

            console.log(error);

        }

    };

    const statusData=[

        {
            name:"Pending",
            value:complaints.filter(c=>c.status==="PENDING").length
        },

        {
            name:"Assigned",
            value:complaints.filter(c=>c.status==="ASSIGNED").length
        },

        {
            name:"In Progress",
            value:complaints.filter(c=>c.status==="IN_PROGRESS").length
        },

        {
            name:"Completed",
            value:complaints.filter(c=>c.status==="COMPLETED").length
        }

    ];

    const COLORS=[
        "#f97316",
        "#2563eb",
        "#facc15",
        "#22c55e"
    ];

    return(

        <div className="dashboard">

            <div className="dashboard-header">

                <div>

                    <h1>City Clean Dashboard</h1>

                    <p>
                        Monitor complaints and employees
                    </p>

                </div>

            </div>

            <div className="cards">

                <div className="card blue">

                    <h4>Total Complaints</h4>

                    <h2>{complaints.length}</h2>

                </div>

                <div className="card orange">

                    <h4>Pending</h4>

                    <h2>{statusData[0].value}</h2>

                </div>

                <div className="card green">

                    <h4>Completed</h4>

                    <h2>{statusData[3].value}</h2>

                </div>

                <div className="card purple">

                    <h4>Employees</h4>

                    <h2>{employees.length}</h2>

                </div>

            </div>

            <div className="dashboard-grid">

                <div className="chart-box">

                    <h2>Complaint Status</h2>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <PieChart>

                            <Pie
                                data={statusData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={110}
                            >

                                {

                                    statusData.map((item,index)=>(

                                        <Cell
                                            key={index}
                                            fill={COLORS[index]}
                                        />

                                    ))

                                }

                            </Pie>

                            <Tooltip/>

                            <Legend/>

                        </PieChart>

                    </ResponsiveContainer>

                </div>

                <div className="recent-box">

                    <h2>Recent Complaints</h2>

                    <table>

                        <thead>

                            <tr>

                                <th>Title</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                complaints.slice(0,5).map(item=>(

                                    <tr key={item.id}>

                                        <td>{item.title}</td>

                                        <td>

                                            <span className={`status ${item.status.toLowerCase()}`}>

                                                {item.status}

                                            </span>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;