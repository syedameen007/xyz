import { useEffect, useState } from "react";
import axios from "../utils/axios";

export default function Round({ roundType, onComplete }) {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    axios.get(`/ai/${roundType}`).then(res => setQuestions(res.data));
  }, []);

  return (
    <div>
      {questions.map((q, i) => (
        <div key={i}>
          <p>{q.question || q}</p>
          {q.options && q.options.map((opt, idx) => (
            <div key={idx}>
              <input type="radio" name={`q${i}`} /> {opt}
            </div>
          ))}
        </div>
      ))}

      <button onClick={() => onComplete(80)}>Submit Round</button>
    </div>
  );
}
