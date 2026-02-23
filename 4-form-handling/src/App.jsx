import React, { useState } from "react";
import styled from 'styled-components';
import './App.css';

const PrimaryButton = styled.button`
    background-color: darkblue;
    color: white;
    border: none;
    border-radius: 5px;
    cursos: pointer;

    &:hover {
        background-color: blue;
    }
`;

// export function NameForm() {
//     const [name, setName] = useState('');
//     const [submittedNames, setSubmittedNames] = useState([]);

//     const handleSubmit = () => {
//         if (name) {
//             setSubmittedNames([...submittedNames, name]);
//             setName('');
//         }
//     }

//     return (
//         <div>
//             <h3>Enter a name:</h3>

//             <input 
//                 type="text"
//                 placeholder="Type something"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//             />

//             <button onClick={handleSubmit}>Submit</button>

//             <ul>
//             {
//                 submittedNames.length > 0 && (
//                     submittedNames.map((aName, index) => (
//                         <li key={index}>{aName}</li> 
//                     ))
//                 )
//             }
//             </ul>
//         </div>
//     );
// }

export function ContactForm() {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [submittedMessages, setSubmittedMessages] = useState([]);

    const handleSubmit = () => {
        if (name && message) {
            let obj = {name, message};
            setSubmittedMessages([...submittedMessages, obj])
            setName("");
            setMessage("");
        }
    };

    return (
        <div>
            <h3>Contact Customer Support*</h3>
            
            <p><input id="name" type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)}></input></p>
            <p><textarea placeholder="Your Message" value={message} onChange={(e) => setMessage(e.target.value)}></textarea></p>


            <button onClick={handleSubmit}>Submit</button>
            <p>*Make sure you've tried turning it off and on again first.</p>

            {submittedMessages.length > 0 && (
                <div>
                    <h4>Received Messages</h4>
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Message</th>
                            </tr>
                        </thead>
                        <tbody>
                            {submittedMessages.map((msg, index) => (
                                <tr key={index}>
                                    <td>{msg.name}</td>
                                    <td>{msg.message}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export function SecretMessage() {
    const [isVisible, setVisibility] = useState(false);

    return (
        <>
            <div>
                <p>
                    <PrimaryButton onClick={() => setVisibility(!isVisible)}>Show</PrimaryButton>
                </p>
            </div>
            { isVisible && <p>The cake is a lie</p>}
        </>
    );
}

function App() {
    return (
        <div className="App">
            <ContactForm />
            <SecretMessage />
        </div>
    );
}

export default App;