import React from "react";
import { useState } from 'react';

const emptyForm = {
    name: '',
    type: "Iron",
    claimedYards: '',
    inBag: true,
}


function ClubForm ({ onAdd }) {

    const [values, setValues] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    function change (event) {
        const { name, value, type, checked } = event.target;

        let newValue;
        if (type === 'checkbox') {
            newValue = checked
        } else {
            newValue = value;
        }

        setValues({
            ...values,
            [name]: newValue,
        })
    }

    function validate() {
        const newErrors = {};

        if (values.name.trim() === "") {
            newErrors.name = "Please enter a club name.";
        }

        if (values.claimedYards === "") {
            newErrors.claimedYards = "Please enter how far this club carries.";
        } else if (Number(values.claimedYards) < 1 || Number(values.claimedYards) > 400) {
            newErrors.claimedYards = "Carry must be between 1 and 400 yards.";
        }
        return newErrors;
    }

    function handleSubmit (event) {
        event.preventDefault();

        const newErrors = validate();
        setErrors(newErrors);
        
        if (newErrors.name || newErrors.claimedYards) {
            return;
        }

        onAdd(values);
        setValues(emptyForm);
    }


    return(
        <>
        <form className="club-form" onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Club name</label>
                <input id="name" name="name" type="text" value={values.name} onChange={change}/>
                {errors.name && <p className="error-message">{errors.name}</p>}
            </div>
            <div>
                <label htmlFor="type">Club type</label>
                <select id="type" name="type" value={values.type} onChange={change}>
                <option value="Driver">Driver</option>
                <option value="Wood">Wood</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Iron">Iron</option>
                <option value="Wedge">Wedge</option>
                </select>

            </div>
            <div>
                <label htmlFor="claimedYards">Claimed Carry</label>
                <input id="claimedYards" name="claimedYards" type="number" value={values.claimedYards} onChange={change}/>
                {errors.claimedYards && <p className="error-message">{errors.claimedYards}</p>}
            </div>

            <button className="btn" type="submit">Add Club</button>
        </form>

        </>
    )
}


export default ClubForm;