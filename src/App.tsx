import { useEffect, useState } from 'react';

interface User {
  id: number,
  name: string, 
  email: string,
  username: string
}

interface ApiResponse<T> {
  success: boolean,
  data: T 
}

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState<string>("")

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await fetch('https://jsonplaceholder.typicode.com/users')
        if(!data.ok) throw new Error('User corrupted')
        const users = await data.json()
        setUsers(users)
      } catch(error) {
        setError('Failed to load user')
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [])

  const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <>
      {
        loading ? <p>Loading directory</p>
        : error ? <p className='text-red-500'>{error}</p>
        : <div>
          <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          {filteredUsers.map((user) => (
              <div key={user.id}>
                <p>{user.name}</p>
                <p>{user.email}</p>
              </div>
            ))}
        </div>
      }
    </>
  )
}

export default App;