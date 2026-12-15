import React from "react";

export function validateClub (name, claimedYards) {
    const errors = {};

    if (name.trim() === "") {
        errors.name = "Please enter a club name.";
    } 

    if (claimedYards === "") {
        errors.claimedYards = "Please enter how far this club carries.";
    } else if (Number(claimedYards) < 1 || Number(claimedYards) > 400) {
        errors.claimedYards = "Carry must be between 1 and 400 yards";
    }

    return errors;
}