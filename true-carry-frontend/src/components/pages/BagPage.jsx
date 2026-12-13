import React from 'react';
import ClubList from "../ClubList";
import ClubForm from "../ClubForm";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { API_URL } from "../../api";



function BagPage () {

const navigate = useNavigate();
const [clubs, setClubs] = useState([]);

useEffect(() => {
    async function loadClubs() {
        const response = await fetch(`${API_URL}/clubs`);
        const data = await response.json();
        setClubs(data);
    }
    loadClubs();
}, []);

function log (id) {
    navigate(`/log/${id}`);
}

// Used Date.now() to generate a
// unique ID for each club.
function handleAdd (values) {
    const newClub = {
        id: Date.now(),
        name: values.name,
        type: values.type,
        claimedYards: Number(values.claimedYards),
        inBag: values.inBag,
    }
    setClubs([...clubs, newClub])
}

function handleDelete (id) {
    setClubs(clubs.filter((club) => club.id !== id))
}


    return(
        <>
        <main>
            <h1>My Bag</h1>
            <p>Set what you think each club carries, then log a session to find out.</p>
            <ClubForm onAdd={handleAdd}/>
            <ClubList clubs={clubs} onDelete={handleDelete} onLog={log}/>
        </main>
        
        </>
    )
}

export default BagPage;