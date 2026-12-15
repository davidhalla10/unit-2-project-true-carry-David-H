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
            const response = await fetch(`${API_URL}/sessions`);
            const sessions = await response.json();

            const clubsWithSessions = [];
            for (const session of sessions) {
                const alreadyAdded = clubsWithSessions.find((club) => club.id === session.club.id);
                
                if (!alreadyAdded) {
                    clubsWithSessions.push(session.club);
                }
            }
            setClubs(clubsWithSessions);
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

            {clubs.length === 0 && <p>No Saved Sessions Yet. Log a session from My Bag</p>}

            <ul className="club-grid">
                {clubs.map((club) => (
                    <HistoryCard key={club.id} club={club} onHistory={showHistory} />
                ))}
            </ul>

        </main>
    );
}

export default HistoryPage;