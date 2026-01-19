import React from 'react';
import {Link} from "react-router-dom";
import styles from './EntityCard.module.css'

// {
//   name: planets.name,
//   climate: planets.climate,
//   gravity: planets.gravity
// }
const EntityCard = ({list, link}) => {
  const data = Object.entries(list)
  return (
    <Link to={link}>
      <div className={styles.card}>
        {
          data.map(([key, value]) => {
            return (
              <div className={styles.card_row}>
                <div className={styles.card_row_key}>{key}:</div>
                <div className={styles.card_row_value}>{value}</div>
              </div>)
          })
        }
      </div>
    </Link>
  );
};

export default EntityCard;