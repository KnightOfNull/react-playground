import { useState } from "react";

export function ResetForm() {
    const [ username, setUsername ] = useState("")
    const [ bio, setBio ] = useState("")
    const [ usernameError, setUsernameError ] = useState("")
    const [ bioError, setBioError ] = useState("")

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if(username.length < 3) {
            setUsernameError('Username too short')
        } else {
            setUsernameError('')
        }

        if(bio.length < 10) {
            setBioError('Bio too short')
        } else {
            setBioError('')
        }

        if(!(username.length < 3) && !(bio.length < 10) ) {
            console.log({username, bio})
            setUsername('')
            setBio('')
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
            {usernameError && <p className="text-red-500">{usernameError}</p>}

            <input type="text" value={bio} onChange={(e) => setBio(e.target.value)} />
            {bioError && <p className="text-red-500">{bioError}</p>}

            <button type="submit">Update</button>
        </form>
    )
}