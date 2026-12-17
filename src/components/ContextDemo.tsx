import { useState, createContext, useContext } from "react";

const ThemeContext = createContext('light')

function DeepChild() {
    const theme = useContext(ThemeContext);
    return (
        <div className={theme === 'light' ? 'bg-white min-h-screen text-black' : 'bg-gray-900 min-h-screen text-white'}>
            <p>Current Theme: {theme}</p>
        </div>
    )
}

function MiddleComponent() {
    return <DeepChild />
}

export function ContextDemo() {
    const [ theme, setTheme ] = useState('light')
    return (
        <ThemeContext.Provider value={theme}>
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>TOGGLE</button>
            <MiddleComponent />
        </ThemeContext.Provider>
    )
}