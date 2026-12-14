import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

function HistoryPage() {

    const navigate = useNavigate();
    const [clubs, setClubs] = useState([]);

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

        </main>
    );
}

export default HistoryPage;