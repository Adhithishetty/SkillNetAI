import { useState } from "react";

const Match = () => {
  const [projectId, setProjectId] = useState("");
  const [matches, setMatches] = useState([]);

  const fetchMatch = async () => {
    try {
      const response = await fetch(
        `http://localhost:8000/match/${projectId}`
      );
      const data = await response.json();
      setMatches(data);
    } catch (error) {
      console.error("Error fetching match:", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Match Candidates</h1>

      <input
        type="number"
        placeholder="Enter Project ID"
        value={projectId}
        onChange={(e) => setProjectId(e.target.value)}
        className="border p-2 mr-2"
      />

      <button
        onClick={fetchMatch}
        className="bg-blue-500 text-white px-4 py-2"
      >
        Get Matches
      </button>

      <div className="mt-6">
        {matches.map((user) => (
          <div key={user.id} className="border p-4 mb-3 rounded">
            <h2 className="font-bold">{user.name}</h2>
            <p>Score: {user.score}%</p>
            <p>Matched Skills: {user.matched_skills?.join(", ")}</p>
            <p>Missing Skills: {user.missing_skills?.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Match;
