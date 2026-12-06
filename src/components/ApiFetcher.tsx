import { useState, useEffect } from "react";
interface Todo {
    id: number,
    title: string, 
    completed: boolean
}

export function ApiFetcher() {
    const [todo, setTodo] = useState<Todo | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchTodo = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
                if(!res.ok) throw new Error('Failed to fetch')
                const data = await res.json()
                setTodo(data)
            } catch(error) {
                setError('Failed to load data')
            } finally {
                setLoading(false)
            }
        }
        fetchTodo()
    }, [])

    return (
        <div>
            {
                loading ? (
                    <p>Loading...</p>
                ) 
                : error ? (
                    <p className="text-red-500">{error}</p>
                )
                : (
                    <div>
                        <h2>{todo?.title}</h2>
                        <p>{todo?.completed ? 'Done' : 'Pending'}</p>
                    </div>
                )
            }
        </div>
    )
}