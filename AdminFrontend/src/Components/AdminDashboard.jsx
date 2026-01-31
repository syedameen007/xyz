import { useEffect, useState } from "react";
import axios from "../utils/axios";

export default function AdminDashboard() {
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    axios.get("/admin/interviews").then(res => setInterviews(res.data));
  }, []);

  const decide = (id, decision) => {
    axios.post(`/admin/interviews/${id}`, { decision })
      .then(() => alert("Updated"));
  };

  return (
    <div>
      <h2>Admin Review</h2>

      {interviews.map(i => (
        <div key={i._id}>
          <p>{i.userId.email} - {i.role}</p>
          <button onClick={() => decide(i._id, "selected")}>Select</button>
          <button onClick={() => decide(i._id, "rejected")}>Reject</button>
        </div>
      ))}
    </div>
  );
}
