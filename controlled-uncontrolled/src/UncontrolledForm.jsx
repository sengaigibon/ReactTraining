import React from "react";

export const UncontrolledForm = () => {
    const nameInput = React.createRef();
    const ageInput = React.createRef();
    const hairColorInput = React.createRef();

    const handleSubmit = e => {
        console.log(nameInput.current.value);
        console.log(ageInput.current.value);
        console.log(hairColorInput.current.value);
        e.preventDefault();
    };

    return (
        <form onSubmit={handleSubmit}>
            <p><input type="text" name="name" placeholder="Name" ref={nameInput} /></p>
            <p><input type="age" name="number" placeholder="Agre" ref={ageInput} /></p>
            <p><input type="hairColor" name="name" placeholder="Hair Color" ref={hairColorInput} /></p>
            <p></p><input type="Submit" value="Submit" />
        </form>
    );
}