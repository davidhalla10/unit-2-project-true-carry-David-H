import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { API_URL } from "../../api";

function ClubHistoryPage() {
    const { clubId } = useParams();
    const [club, setClub] = useState(null);
    const [sessions, setSessions] = useState([]);

    // Loads a club and its saved sessions once page opens
    useEffect(() => {
        async function loadHistory() {
            const clubResponse = await fetch(`${API_URL}/clubs/${clubId}`);
            const clubData = await clubResponse.json();
            setClub(clubData);

            const sessionResponse = await fetch(`${API_URL}/clubs/${clubId}/sessions`);
            const sessionData = await sessionReponse.json();
            setSessions(sessionData);
        }
        loadHistory();
    }, [clubId]);

    if (club === null) {
        return (
            <main>
                <p>Loading</p>
            </main>
        );
    }

    return (
        <main>
            <h1>{club.name} History</h1>
            <p>You said: {club.claimedYards} yds</p>

            {sessions.length === 0 && <p>No saved sessions for this club.</p>}
        </main>
    )
}

export default ClubHistoryPage;