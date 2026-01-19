import React, { useEffect, useState } from 'react'
import EntityCard from "../../features/ui/EntityCard";

import './starships.modules.css'

function Starships() {
  const [starships, setUsers] = useState([])

  useEffect(() => {
    fetch('https://swapi.info/api/starships')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div className="row">
      {starships.map((starship, index) => (
        <EntityCard link={`/starships/${index + 1}`} list={{
          name: starship.name,
          'cost in credits': starship.cost_in_credits,
          manufacturer: starship.manufacturer
        }} />
      ))}
    </div>
  )
}
export default Starships