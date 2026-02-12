import { useEffect, useState } from "react";
import styles from "./Character.module.css";
import { Link } from "react-router";

function Character() {
  const [character, setCharacter] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => {
        setCharacter(data.results);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Err: ", err);
        setIsLoading(false);
        setIsError(true);
      });
  }, []);

  if (isLoading) {
    return <p>Ucitavam podatke...</p>;
  }

  if (isError) {
    return <p>Dogodila se greska...</p>;
  }

  return (
    <ul className={styles.list}>
      {character.map((user) => (
        <Link to={`/CharacterDetails/${user.id}`} key={user.id}>
          <li className={styles.card}>
            <p className={styles.name}>Name: {user.name}</p>
            <p className={styles.info}>Species: {user.species}</p>
            <p className={styles.info}>Gender: {user.gender}</p>
            <p className={styles.info}>Location: {user.location.name}</p>
          </li>
        </Link>
      ))}
    </ul>
  );
}

export default Character;
