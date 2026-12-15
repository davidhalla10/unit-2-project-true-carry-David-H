import React from 'react';
import ClubList from "../ClubList";
import ClubForm from "../ClubForm";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { API_URL } from "../../api";



function BagPage () {

    const navigate = useNavigate();
    const [clubs, setClubs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Loads user's clubs from backend when page opens
    useEffect(() => {
        async function loadClubs() {
            try {
                const response = await fetch(`${API_URL}/clubs`);
                if (response.ok) {
                    const data = await response.json();
                    setClubs(data);
                } else {
                    setError("Could not load your clubs. Please try again.");
                }
            } catch (err) {
                setError("Could not connect to the server. Make sure the backend is running.");
            }
            setLoading(false);
        }
        loadClubs();
    }, []);

    function log (id) {
        navigate(`/log/${id}`);
    }

    // Posts new clubs from the form to the db
    async function handleAdd (values) {
        const newClub = {
            name: values.name,
            type: values.type,
            claimedYards: Number(values.claimedYards),
            inBag: values.inBag,
        };

    const response = await fetch(`${API_URL}/clubs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newClub),
    });

    const savedClub = await response.json();
    setClubs([...clubs, savedClub])
}

    async function handleDelete (id) {
        const response = await fetch (`${API_URL}/clubs/${id}`, {
            method: "DELETE",
        })
        if (response.ok) {
            setClubs(clubs.filter((club) => club.id !== id));
        };
    }

    async function handleUpdate (updatedClub) {
        const response = await fetch (`${API_URL}/clubs/${updatedClub.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedClub),
        });

        if (response.ok) {
            const savedClub = await response.json();

            const newClubs = clubs.map((club) => {
                if (club.id === savedClub.id) {
                    return savedClub;
                } else {
                    return club;
                }
            });
            setClubs(newClubs)
        }
    }

    return(
        <>
        <main>
            <h1>My Bag</h1>
            <p>Set what you think each club carries, then log a session to find out.</p>
            <ClubForm onAdd={handleAdd}/>
            {loading && <p>Loading your clubs...</p>}
            {error && <p className="error-message">{error}</p>}
            {!loading && !error && clubs.length === 0 && <p>Your bag is empty. Add your first club above.</p>}
            <ClubList clubs={clubs} onDelete={handleDelete} onLog={log} onUpdate={handleUpdate}/>
        </main>
        
        </>
    )
}

export default BagPage;