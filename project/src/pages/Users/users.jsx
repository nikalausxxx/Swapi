import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './user.modules.css'

function Users() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('https://swapi.info/api/people')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div className="blok-user">
      {users.map((user, index) => (
        <Link key={user.name} to={`/characters/${index + 1}`} className="userclick" >
          <div className="user-card">
            <h3>Name: {user.name}</h3>
            <h3>Height: {user.height}</h3>
            <h3>Mass: {user.mass}</h3>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Users