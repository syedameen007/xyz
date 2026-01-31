import { useEffect, useState } from "react";
import axios from "../utils/axios";
import CameraRound from "./CameraRound";

export default function Interview() {
  const [interview, setInterview] = useState(null);

  useEffect(() => {
    axios.get("/interview").then((res) => setInterview(res.data));
  }, []);

  if (!interview) return <p>Loading...</p>;

  return (
    <div>
      <h2>Role: {interview.role}</h2>

      {interview.rounds.map((round) => (
        <div key={round.roundId}>
          <h4>{round.name}</h4>
          <p>Status: {round.status}</p>

          {/* START BUTTON */}
          {round.status === "pending" &&
            interview.currentRound === round.roundId && (
              <button>Start Round</button>
            )}

          {/* CAMERA ROUND */}
          {round.type === "camera" &&
            interview.currentRound === round.roundId && (
              <CameraRound />
            )}
        </div>
      ))}
    </div>
  );
}
