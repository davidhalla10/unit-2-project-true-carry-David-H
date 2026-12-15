import React from "react";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { API_URL } from "../../api";

function ClubHistoryPage() {
    const { clubId } = useParams();
    const [club, setClub] = useState(null);
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Loads a club and its saved sessions once page opens
    useEffect(() => {
        async function loadHistory() {
            setLoading(true);
            setError("");

            try {
                const clubResponse = await fetch(`${API_URL}/clubs/${clubId}`);
                if (clubResponse.ok) {
                    const clubData = await clubResponse.json();
                    setClub(clubData);

                    const sessionResponse = await fetch(`${API_URL}/clubs/${clubId}/sessions`);
                    const sessionData = await sessionResponse.json();
                    setSessions(sessionData); 
                } else {
                    setError("We could not find that club.");
                } 
            } catch (err) {
                setError("Could not connect to the server. Make sure the backend is running");
            }
            setLoading(false);
        }
        loadHistory();
    }, [clubId]);

    async function handleDeleteSession(id) {
        const response = await fetch(`${API_URL}/sessions/${id}`, {
            method: "DELETE",
        });

        if (response.ok) {
            setSessions(sessions.filter((session) => session.id !== id));
        }
    }

    if (loading) {
        return (
            <main>
                <p>Loading</p>
            </main>
        );
    }

    if (error) {
        return (
            <main>
                <p className="error-message">{error}</p>
                <Link to="/history">Back To History</Link>
            </main>
        )
    }

    return (
        <main>
            <h1>{club.name} History</h1>
            <p>You said: {club.claimedYards} yds</p>

            {sessions.length === 0 && <p>No saved sessions for this club.</p>}

            <ul className="session-list">
                {sessions.map((session) => (
                    <li key={session.id} className="session-item">
                        <p>{session.date}</p>
                        <p>Target: {session.targetYards} yds</p>
                        <p>Average Carry: {session.averageCarry} yds</p>
                        <p>Shots: {session.shotCount}</p>
                        <button className="btn-card" onClick={() => handleDeleteSession(session.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </main>
    )
}

export default ClubHistoryPage;