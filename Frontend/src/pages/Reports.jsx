import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Reports.css";

function Reports() {

    const [report, setReport] = useState(null);

    useEffect(() => {
        loadReport();
    }, []);

    const loadReport = async () => {

        try {

            const res = await api.get("reports/");
            setReport(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    if (!report) {

        return <h2>Loading...</h2>;

    }

    return (

        <div className="reports">

            <h1>Reports Dashboard</h1>

            <div className="report-grid">

                <div className="report-card blue">
                    <h3>Total Complaints</h3>
                    <h2>{report.total_complaints}</h2>
                </div>

                <div className="report-card orange">
                    <h3>Pending Complaints</h3>
                    <h2>{report.pending_complaints}</h2>
                </div>

                <div className="report-card green">
                    <h3>Completed Complaints</h3>
                    <h2>{report.completed_complaints}</h2>
                </div>

                <div className="report-card purple">
                    <h3>Total Employees</h3>
                    <h2>{report.total_employees}</h2>
                </div>

                <div className="report-card dark">
                    <h3>Total Tasks</h3>
                    <h2>{report.total_tasks}</h2>
                </div>

                <div className="report-card pink">
                    <h3>Completed Tasks</h3>
                    <h2>{report.completed_tasks}</h2>
                </div>

                <div className="report-card teal">
                    <h3>Today's Attendance</h3>
                    <h2>{report.today_attendance}</h2>
                </div>

            </div>

        </div>

    );

}

export default Reports;