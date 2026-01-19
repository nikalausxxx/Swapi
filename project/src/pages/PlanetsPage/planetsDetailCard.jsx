import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import CardDetails from "../../features/ui/CardDetails";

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
    <CardDetails title={planets.name} list={{
      'rotation period': planets.rotation_period,
      'orbital period': planets.orbital_period,
      diameter: planets.diameter,
      climate: planets.climate,
      gravity: planets.gravity,
      terrain: planets.terrain,
      'surface water': planets.surface_water,
      population: planets.population
    }} />
  )
}

export default PlanetsDetailsPage