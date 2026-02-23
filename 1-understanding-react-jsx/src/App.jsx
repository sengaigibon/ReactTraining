import React from 'react'
// import './App.css'

export function HelloComponent() {
    return <h2>Hello, welcome to the React challenge!</h2>
}

function App() {
    return (
        <div className="App">
            <HelloComponent />
        </div>
    );
}

export default App
