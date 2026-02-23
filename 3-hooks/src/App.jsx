import React, { useState } from "react";

export function BirdCounter() {
    const [count, counter] = useState(0)
    return (
        <div>
            <h3>Bird Counter 🐦</h3>
            <p>Birds spotted: {count}</p>
            <button onClick={() => counter(count + 1)}>Add a Bird</button>
        </div>
    );
}

function App() {
    return (
        <div className="App">
            <BirdCounter />
        </div>
    );
}

export default App;