import React, {useEffect, useState} from 'react';
import EntityCard from "../../features/ui/EntityCard";

const PlanetsPage = () => {
  const [planets, setUsers] = useState([])

  useEffect(() => {
    fetch('https://swapi.info/api/planets')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div className="row">
      {planets.map((planet, index) => (
        <div className="col-4">
          <EntityCard link={`/planets/${index + 1}`} list={{
            name: planet.name,
            climate: planet.climate,
            gravity: planet.gravity
          }}/>
        </div>
      ))}
    </div>
  );
};

export default PlanetsPage;