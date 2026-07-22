import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Attendance.css";

function Attendance() {

    const [attendance, setAttendance] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadAttendance();
    }, []);

    const loadAttendance = async () => {

        try {

            const res = await api.get("attendance/");
            setAttendance(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    const filteredAttendance = attendance.filter(item =>
        item.employee_name
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    return (

        <div className="attendance">

            <div className="attendance-header">

                <h1>Attendance</h1>

                <input
                    type="text"
                    placeholder="Search Employee..."
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                />

            </div>

            <div className="table-box">

                <table>

                    <thead>

                        <tr>

                            <th>Employee</th>
                            <th>Employee ID</th>
                            <th>Department</th>
                            <th>Date</th>
                            <th>Check In</th>
                            <th>Check Out</th>
                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredAttendance.length===0 ?

                            (

                                <tr>

                                    <td
                                    colSpan="7"
                                    className="empty"
                                    >

                                        No Attendance Found

                                    </td>

                                </tr>

                            )

                            :

                            (

                                filteredAttendance.map(item=>(

                                    <tr key={item.id}>

                                        <td>{item.employee_name}</td>

                                        <td>{item.employee_id}</td>

                                        <td>{item.department}</td>

                                        <td>{item.date}</td>

                                        <td>{item.check_in}</td>

                                        <td>

                                            {item.check_out || "--"}

                                        </td>

                                        <td>

                                            <span
                                                className={`status ${item.status.toLowerCase()}`}
                                            >

                                                {item.status}

                                            </span>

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

export default Attendance;