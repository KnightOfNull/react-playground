import { createContext, useContext, useState } from 'react'

const UserContext = createContext("")

function ProfileBadge() {
    const user = useContext(UserContext)

    return (
        <div className="border p-2 bg-blue-100">
            <p>Logged in as: {user}</p>
        </div>
    )
}

function Sidebar() {
    return (
        <div className="p-4 border">
            <h3>Sidebar</h3>
            <ProfileBadge />
        </div>
    )
}

function Layout() {
    return (
        <div className="p-4 border">
            <h2>Layout</h2>
            <Sidebar />
        </div>
    )
}

export function UserSystem() {
    const [user, setUser] = useState('Guest')

    return (
        <UserContext.Provider value={user}>
            <div className="space-y-4">
                <div className="flex gap-2">
                    <button onClick={() => setUser('Godwin')}>Login as Godwin</button>
                    <button onClick={() => setUser('Guest')}>Logout</button>
                </div>

                <Layout />
            </div>
        </UserContext.Provider>
    )
}