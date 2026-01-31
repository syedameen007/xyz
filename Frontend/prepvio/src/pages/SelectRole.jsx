import axios from "../utils/axios";
import { useNavigate } from "react-router-dom";

export default function SelectRole() {
  const navigate = useNavigate();

  const startInterview = async (role) => {
    await axios.post("/interview/start", { role });
    navigate("/interview");
  };

  return (
    <div>
      <h2>Select Role</h2>
      {["frontend", "backend", "fullstack", "hr"].map(role => (
        <button key={role} onClick={() => startInterview(role)}>
          {role.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
