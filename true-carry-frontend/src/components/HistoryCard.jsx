import React from "react";

function HistoryCard({ club, onHistory }) {
    return (
        <li className="club-card">
            <h3>{club.name}</h3>
            <p>{club.type}</p>
            <button className="btn-card" onClick={() => onHistory(club.id)}>History</button>
        </li>
    )
}

export default HistoryCard;