import styles from './Loader.module.css';

/**
 * Composant d'affichage d'un état de chargement.
 * Utile pour toute requête asynchrone (API, etc.). 
 */
function Loader({ message = 'Chargement en cours...' }) {
  return (
    <div className={styles.loader}>
      <div className={styles.spinner} />
      <span>{message}</span>
    </div>
  );
}

export default Loader;