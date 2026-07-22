import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Tasks.css";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {

        try {

            const res = await api.get("tasks/");
            setTasks(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    const filteredTasks = tasks.filter(task =>
        task.complaint_title
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    return (

        <div className="tasks">

            <div className="tasks-header">

                <h1>Tasks</h1>

                <input
                    type="text"
                    placeholder="Search Task..."
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                />

            </div>

            <div className="table-box">

                <table>

                    <thead>

                        <tr>

                            <th>Complaint</th>

                            <th>Employee</th>

                            <th>Employee ID</th>

                            <th>Status</th>

                            <th>Assigned</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredTasks.length===0 ?

                            (

                                <tr>

                                    <td
                                    colSpan="5"
                                    className="empty"
                                    >

                                        No Tasks Found

                                    </td>

                                </tr>

                            )

                            :

                            (

                                filteredTasks.map(task=>(

                                    <tr key={task.id}>

                                        <td>

                                            {task.complaint_title}

                                        </td>

                                        <td>

                                            {task.employee_name}

                                        </td>

                                        <td>

                                            {task.employee_id}

                                        </td>

                                        <td>

                                            <span
                                            className={`status ${task.status.toLowerCase()}`}
                                            >

                                                {task.status}

                                            </span>

                                        </td>

                                        <td>

                                            {
                                                new Date(task.assigned_at)
                                                .toLocaleDateString()
                                            }

                                        </td>

                                    </tr>

                                ))

                            )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Tasks;