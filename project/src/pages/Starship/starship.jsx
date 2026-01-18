import { useEffect, useState } from 'react'
import {Link} from "react-router-dom"
import './starships.modules.css'

function Starships() {
  const [starships, setUsers] = useState([])

  useEffect(() => {
    fetch('https://swapi.info/api/starships')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div className="blok-user">
      {starships.map((starships, index) => (
        <Link key={starships.name} to={`/starships/${index + 1}`} className="userclick" >
          <div className="user-card">
            <h3>Name: {starships.name}</h3>
            <h3>Cost in credits: {starships.cost_in_credits}</h3>
            <h3>Manufacturer: {starships.manufacturer}</h3>
          </div>
        </Link>
      ))}
    </div>
  )
}
export default Starships