import React from 'react';
import styles from "./CadDetails.module.css";

const CardDetails = ({title, list}) => {
  const data = Object.entries(list)
  return (
    <div className={styles['user-details']}>
      <h1 className={styles['user-details-title']}>{title}</h1>
      {
        data.map(([key, value]) => {
          const styledKey = `${key[0].toUpperCase() + key.slice(1)}`
          return (
            <p className={styles['user-details-info']}>{styledKey}: {value}</p>
          )
        })
      }
    </div>
  );
};

export default CardDetails;