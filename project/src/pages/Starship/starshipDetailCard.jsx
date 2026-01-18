import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './starships.modules.css'

const StarshipsDetailCard = () => {
  const { index } = useParams()
  const [starships, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://swapi.info/api/starships/${index}/`)
      .then(res => res.json())
      .then(data => {
        setUser(data)
        setLoading(false)
      })
  }, [index])

  if (loading) return <h2>Loading</h2>
  return (
    <div className="user-details">
      <h1>{starships.name}</h1>
      <p>Model:  {starships.model}</p>
      <p>Manufacturer:  {starships.manufacturer}</p>
      <p>Cost in credits:  {starships.cost_in_credits}</p>
      <p>Length:  {starships.length}</p>
      <p>Max atmosphering speed:  {starships.max_atmosphering_speed}</p>
      <p>Crew:  {starships.crew}</p>
      <p>Passengers:  {starships.passengers}</p>
      <p>Cargo_capacity: {starships.cargo_capacity}</p>
      <p>Consumables: {starships.consumables}</p>
      <p>Hyperdrive rating: {starships.hyperdrive_rating}</p>
      <p>MGLT: {starships.MGLT}</p>
      <p>Starship class: {starships.starship_class}</p>
    </div>
  )
}
export default StarshipsDetailCard