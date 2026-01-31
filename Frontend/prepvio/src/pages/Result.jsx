import { useEffect, useState } from "react";
import axios from "../utils/axios";

export default function Result() {
  const [result, setResult] = useState(null);

  useEffect(() => {
    axios.get("/result").then(res => setResult(res.data));
  }, []);

  if (!result) return <p>Loading...</p>;

  return (
    <div>
      <h2>Final Result</h2>
      <h3>Role: {result.role}</h3>

      {result.rounds.map(r => (
        <p key={r.roundId}>
          {r.name}: {r.score}
        </p>
      ))}

      <h2>Total Score: {result.totalScore}</h2>
    </div>
  );
}
