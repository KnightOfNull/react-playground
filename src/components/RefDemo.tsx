import { useEffect, useRef, useState } from "react";


export function RefDemo() {
    const inputRef = useRef<HTMLInputElement>(null);
    const [ count, setCount ] = useState(0)

    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    return (
        <div>
            <input ref={inputRef} type="text" placeholder="I am focused!" />
            <button onClick={() => (
                inputRef.current?.value.length === 0 ?
                inputRef.current?.focus() :
                inputRef.current
            )}>Search</button> {/* I attempted a little modification of mine here */ }
            <button onClick={() => {
                if (inputRef.current) inputRef.current.value = "";
            }}>Clear</button>
            <button onClick={() => setCount(count + 1)}>Add to State</button>
            <p>State Count: {count}</p>
        </div>
    )
}
