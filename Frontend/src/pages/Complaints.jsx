import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Complaints.css";

function Complaints() {

    const [complaints, setComplaints] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadComplaints();
    }, []);

    const loadComplaints = async () => {
        try {
            const res = await api.get("complaints/");
            setComplaints(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const filteredComplaints = complaints.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="complaints">

            <div className="page-header">

                <h1>Complaints</h1>

                <input
                    type="text"
                    placeholder="Search complaint..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="table-box">

                <table>

                    <thead>

                        <tr>

                            <th>Title</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Priority</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredComplaints.length === 0 ? (

                            <tr>

                                <td colSpan="4" className="empty">
                                    No Complaints Found
                                </td>

                            </tr>

                        ) : (

                            filteredComplaints.map((item) => (

                                <tr key={item.id}>

                                    <td>{item.title}</td>

                                    <td>
                                        {item.category_name || "-"}
                                    </td>

                                    <td>

                                        <span
                                            className={`status ${item.status.toLowerCase()}`}
                                        >
                                            {item.status}
                                        </span>

                                    </td>

                                    <td>{item.priority}</td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Complaints;