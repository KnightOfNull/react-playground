import { useToggle } from "../hooks/useToggle";

export function ToggleDemo() {
    const { value, toggle } = useToggle(false)

    return (
        <div>
            <button onClick={toggle}>Toggle</button>
            <p>{value ? 'ON' : 'OFF'}</p>
        </div>
    )
}