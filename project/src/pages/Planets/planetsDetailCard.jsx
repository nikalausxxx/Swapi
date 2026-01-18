import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './planets.modules.css'

const PlanetsDetailsPage = () => {
  const { index } = useParams()
  const [planets, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://swapi.info/api/planets/${index}/`)
      .then(res => res.json())
      .then(data => {
        setUser(data)
        setLoading(false)
      })
  }, [index])

  if (loading) return <h2>Loading</h2>
  return (
    <div className="user-details">
      <h1>{planets.name}</h1>
      <p>Rotation period: {planets.rotation_period}</p>
      <p>Orbital period: {planets.orbital_period}</p>
      <p>Diameter: {planets.diameter}</p>
      <p>Climate: {planets.climate}</p>
      <p>Gravity: {planets.gravity}</p>
      <p>Terrain: {planets.terrain}</p>
      <p>Surface_water: {planets.surface_water}</p>
      <p>Population: {planets.population}</p>
    </div>
  )
}

export default PlanetsDetailsPage