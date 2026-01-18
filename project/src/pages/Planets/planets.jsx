import { useEffect, useState } from 'react'
import {Link} from "react-router-dom"
import './planets.modules.css'

function Planets() {
  const [planets, setUsers] = useState([])

  useEffect(() => {
    fetch('https://swapi.info/api/planets')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div className="blok-user">
      {planets.map((planets, index) => (
        <Link key={planets.name} to={`/planets/${index + 1}`} className="userclick" >
          <div className="user-card">
            <h3>Name: {planets.name}</h3>
            <h3>Climate: {planets.climate}</h3>
            <h3>Gravity: {planets.gravity}</h3>
          </div>
        </Link>
      ))}
    </div>
  )
}
export default Planets