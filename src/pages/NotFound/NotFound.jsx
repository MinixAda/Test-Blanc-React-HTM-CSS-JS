import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    <section className={styles.container}>
      <h1>Page introuvable</h1>
      <p>La ressource demandée n'existe pas ou plus.</p>
      <Link to="/" className={styles.link}>
        Retour à la page d'accueil
      </Link>
    </section>
  );
}

export default NotFound;