import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { API_URL } from "../../api";
import HistoryCard from "../HistoryCard";

function HistoryPage() {

    const navigate = useNavigate();
    const [clubs, setClubs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Loads all sessions, keeps each club that has a session only once 
    useEffect(() => {
        async function loadClubsWithSessions() {
            try {
                const response = await fetch(`${API_URL}/sessions`);
                if (response.ok) {
                    const sessions = await response.json();
                    const clubsWithSessions = [];
                    for (const session of sessions) {
                        const alreadyAdded = clubsWithSessions.find((club) => club.id === session.club.id);
                        if (!alreadyAdded) {
                            clubsWithSessions.push(session.club);
                        }
                    }
                    setClubs(clubsWithSessions);
                } else {
                    setError("Could not load your history. Please try again.");
                }
            } catch (err) {
                setError("Could not connect to the server. Make sure the backend is running.");
            }
            setLoading(false);
        }
        loadClubsWithSessions();
    }, []);

    function showHistory(id) {
        navigate(`/history/${id}`);
    }

    return (
        <main>
            <h1>History</h1>
            <p>Pick a club to see how its carry has changed over time</p>

            {loading && <p>Loading your history...</p>}
            {error && <p className="error-message">{error}</p>}
            {!loading && !error && clubs.length === 0 && <p>No saved sessions yet. Log a session from My Bag.</p>}

            <ul className="club-grid">
                {clubs.map((club) => (
                    <HistoryCard key={club.id} club={club} onHistory={showHistory} />
                ))}
            </ul>

        </main>
    );
}

export default HistoryPage;