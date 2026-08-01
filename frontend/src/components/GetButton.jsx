import { useState } from "react";

function GetButton() {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Move the fetch logic into a standard function
  function fetchScores() {
    setLoading(true);
    fetch("http://localhost:8080/api/users")
      .then((res) => res.json())
      .then((data) => {
        setScores(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch scores:", err);
        setLoading(false);
      });
  }

  return (
    <div>
      {/* 2. Pass the function reference directly to onClick */}
      <button onClick={fetchScores} disabled={loading}>
        {loading ? "Fetching..." : "Fetch Scores"}
      </button>

      {/* 3. Render the list dynamically based on state */}
      {scores.length > 0 && (
        <ul>
          {scores.map((s) => (
            <li key={s.id}>
              {s.name}: {s.age}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GetButton;
