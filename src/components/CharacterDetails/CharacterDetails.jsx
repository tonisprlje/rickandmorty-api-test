import { useParams, Link } from "react-router";
import usePost from "../hooks/usePost";
import styles from "./CharacterDetails.module.css";

function CharacterDetails() {
  const { id } = useParams();
  const { data, isLoading, isError } = usePost(
    `https://rickandmortyapi.com/api/character/${id}`,
  );

  if (isLoading) {
    return <p>Ucitava se...</p>;
  }

  if (isError) {
    return <p>Dogodila se greska...</p>;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <Link to="/" className={styles.back}>
          ← Back to full list
        </Link>

        <img src={data.image} alt={data.name} className={styles.image} />

        <h2 className={styles.name}>{data.name}</h2>

        <p className={styles.info}>
          <span className={styles.label}>Species:</span> {data.species}
        </p>
        <p className={styles.info}>
          <span className={styles.label}>Gender:</span> {data.gender}
        </p>
        <p className={styles.info}>
          <span className={styles.label}>Origin:</span> {data.origin.name}
        </p>
        <p className={styles.info}>
          <span className={styles.label}>Location:</span> {data.location.name}
        </p>
      </div>
    </div>
  );
}

export default CharacterDetails;
