import React, { useState, useEffect } from "react";

export const ControlledForm = ({ nameProp, ageProp, hairColorProp}) => {
    const [name, setName] = useState(nameProp || '');
    const [age, setAge] = useState(ageProp);
    const [hairColor, setHairColor] = useState(hairColorProp || '');

    const [nameError, setNameError] = useState('');

    useEffect(() => {
        if (name.length < 2) {
            setNameError('Name must have at least 2 chars long');
        } else {
            setNameError('');
        }
    }, [name]);

    const handleSubmit = e => {
        console.log(name);
        console.log(age);
        console.log(hairColor);
        e.preventDefault();
    };

    return (
        <form onSubmit={handleSubmit}>
            {nameError && <p>{nameError}</p>}
            <p>
                <input type="text" name="name" placeholder="Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </p>
            <p>
                <input type="age" name="number" placeholder="Age" 
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))} 
                />
            </p>
            <p>
                <input type="hairColor" name="name" placeholder="Hair Color" 
                    value={hairColor}
                    onChange={(e) => setHairColor(e.target.value)} 
                />
            </p>
            
            <p>
                <button>Submit</button>
            </p>
        </form>
    );
}