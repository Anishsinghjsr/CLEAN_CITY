import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Employees.css";

function Employees() {

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {

        try {

            const res = await api.get("employees/");
            setEmployees(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    const filteredEmployees = employees.filter((emp) => {

        const fullName = `${emp.first_name || ""} ${emp.last_name || ""}`;

        return (
            fullName.toLowerCase().includes(search.toLowerCase()) ||
            (emp.username || "").toLowerCase().includes(search.toLowerCase()) ||
            (emp.employee_id || "").toLowerCase().includes(search.toLowerCase()) ||
            (emp.department || "").toLowerCase().includes(search.toLowerCase())
        );

    });

    return (

        <div className="employees">

            <div className="employees-header">

                <h1>Employees</h1>

                <input
                    type="text"
                    placeholder="Search Employee..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="employee-grid">

                {
                    filteredEmployees.length === 0 ?

                        (

                            <div className="no-data">

                                No Employees Found

                            </div>

                        )

                        :

                        (

                            filteredEmployees.map((emp) => (

                                <div
                                    className="employee-card"
                                    key={emp.id}
                                >

                                    <div className="avatar">

                                        {
                                            emp.first_name
                                                ? emp.first_name.charAt(0).toUpperCase()
                                                : emp.username.charAt(0).toUpperCase()
                                        }

                                    </div>

                                    <h2>

                                        {
                                            emp.first_name
                                                ? `${emp.first_name} ${emp.last_name}`
                                                : emp.username
                                        }

                                    </h2>

                                    <p>

                                        <strong>ID :</strong>

                                        {emp.employee_id}

                                    </p>

                                    <p>

                                        <strong>Department :</strong>

                                        {emp.department}

                                    </p>

                                    <p>

                                        <strong>Email :</strong>

                                        {emp.email}

                                    </p>

                                    <div
                                        className={
                                            emp.is_available
                                                ? "available"
                                                : "busy"
                                        }
                                    >

                                        {
                                            emp.is_available
                                                ? "🟢 Available"
                                                : "🔴 Busy"
                                        }

                                    </div>

                                    <button>

                                        View Details

                                    </button>

                                </div>

                            ))

                        )

                }

            </div>

        </div>

    );

}

export default Employees;