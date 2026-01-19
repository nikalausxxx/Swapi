import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './starships.modules.css'
import CardDetails from "../../features/ui/CardDetails/index.js";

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
    <CardDetails title={starships.name} list={{
      'model': starships.model,
      'manufacturer': starships.manufacturer,
      'cost in credits': starships.cost_in_credits,
      length: starships.length,
      'max atmosphering speed': starships.max_atmosphering_speed,
      crew: starships.crew,
      passengers: starships.passengers,
      'cargo capacity': starships.cargo_capacity,
      consumables: starships.consumables,
      'hyperdrive rating': starships.hyperdrive_rating,
      MGLT: starships.MGLT,
      starship_class: starships.starship_class,
    }} />
  )
}
export default StarshipsDetailCard