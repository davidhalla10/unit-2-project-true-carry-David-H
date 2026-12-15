import React from "react";
import { useState } from "react";
import { validateClub } from "../validation";

function ClubCard({ club, onDelete, onLog, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(club.name);
    const [editYards, setEditYards] = useState(club.claimedYards);
    const [errors, setErrors] = useState({});

    // Send whole club with edits made
    function handleSave () {
        const newErrors = validateClub(editName, editYards);
        setErrors(newErrors);

        if (newErrors.name || newErrors.claimedYards) {
            return;
        }

        onUpdate({
            ...club,
            name: editName,
            claimedYards: Number(editYards),
        });
        setIsEditing(false);
    }

    // Go back to normal view
    function handleCancel () {
        setEditName(club.name);
        setEditYards(club.claimedYards);
        setErrors({});
        setIsEditing(false);
    }

    if (isEditing) {
        return (
            <li className="club-card">
                <label>
                    Club name
                    <input type="text" value={editName} onChange={(event) => setEditName(event.target.value)}/>
                </label>
                {errors.name && <p className="error-message">{errors.name}</p>}

                <label>
                    Claimed carry
                    <input type="number" value={editYards} onChange={(event) => setEditYards(event.target.value)}/>
                </label>
                {errors.claimedYards && <p className="error-message">{errors.claimedYards}</p>}
                <button className="btn-card" onClick={handleSave}>Save</button>
                <button className="btn-card" onClick={handleCancel}>Cancel</button>
            </li>
        );
    }

    return(
        <>
        <li className="club-card">
            <h3>{club.name}</h3>
            <p>{club.type}</p>
            <p>You said: {club.claimedYards} yds</p>
            <button className="btn-card" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="btn-card" onClick={() => onDelete(club.id)}>Delete</button>
            <button className="btn-card" onClick={() => onLog(club.id)}>Get Distance</button>
        </li>

        </>
    )
}

export default ClubCard;