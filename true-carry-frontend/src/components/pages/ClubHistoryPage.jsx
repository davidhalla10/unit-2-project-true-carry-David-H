import React from "react";
import { useState } from "react";
import { useParams } from "react-router";

function ClubHistoryPage() {
    const { clubId } = useParams();
    const [club, setClub] = useState(null);
    const [sessions, setSessions] = useState([]);

    return (
        <>
        </>
    )
}

export default ClubHistoryPage;