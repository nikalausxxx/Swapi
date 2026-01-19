import React, { useEffect, useState } from 'react'
import './user.modules.css'
import EntityCard from "../../features/ui/EntityCard";

function Users() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('https://swapi.info/api/people')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div className="row">
      {users.map((user, index) => (
        <div className="col-4">
          <EntityCard link={`/characters/${index + 1}`} list={{
            name: user.name,
            height: user.height,
            mass: user.mass
          }} />
        </div>
      ))}
    </div>
  )
}

export default Users