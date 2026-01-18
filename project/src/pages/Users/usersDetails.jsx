import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './user.modules.css'

const UsersDetailsPage = () => {
  const { index } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://swapi.info/api/people/${index}/`)
      .then(res => res.json())
      .then(data => {
        setUser(data)
        setLoading(false)
      })
  }, [index])

  if (loading) return <h2>Loading</h2>
  return (
    <div className="user-details">
      <h1>{user.name}</h1>
      <p>Height: {user.height}</p>
      <p>Mass: {user.mass}</p>
      <p>Hair color: {user.hair_color}</p>
      <p>Gender: {user.gender}</p>
      <p>Birth year: {user.birth_year}</p>
      <p>Eye color: {user.eye_color}</p>
    </div>
  )
}

export default UsersDetailsPage