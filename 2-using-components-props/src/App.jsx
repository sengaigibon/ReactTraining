import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

export function UserCard({name, email}) {
    return (
        <div className="user-card">
            <h3>{name}</h3>
            <p>Email: {email}</p>
        </div>
    );
}

function App() {
    return (
        <div className="App">
            <UserCard name="Maria Malin" email="maria@example.com" />
            <UserCard name="Simon Smith" email="simon@example.com" />
            <UserCard name="Zhang Liu" email="zhang@example.com" />
        </div>
    );
}

export default App
