import { Link } from 'react-router-dom';
import styles from './DestinationCard.module.css';

/** Affiche un résumé d'une destination dans une "carte".
 * La carte pointe vers la page de détail normalement via le slug. Mais ici à la demande du formateur (Aurélien) on passe par l'Id */
function DestinationCard({ destination }) {
  const {
    name,
    shortDescription,
    country,
    estimatedBudget,
    imageUrl,
        //remplacerment slug par id
    id,
 
  } = destination;

  
  // Formatage simple du budget (gestion du cas max null).
  const budgetText =
    estimatedBudget?.max != null
      ? `${estimatedBudget.min}€ - ${estimatedBudget.max}€`
      : `À partir de ${estimatedBudget?.min}€`;

  return (
    <article className={styles.card}>


    
        {/* Remplacer slug par id */}

     {/* <Link to={`/destinations/${slug}`} className={styles.cardLink}> */}
   <Link to={`/destinations/${id}`} className={styles.cardLink}> 
      



        <div className={styles.imageWrapper}>
          {/* L'image vient ici d'une URL distante (mock). */}
          <img src={'http://localhost:8080/public/'+ name + '.jpg'} alt={name} />
        </div>
        <div className={styles.content}>
          <header className={styles.header}>
            <h2 className={styles.title}>{name}</h2>
            <span className={styles.country}>{country}</span>
          </header>
          <p className={styles.description}>{shortDescription}</p>
          <p className={styles.budget}>{budgetText}</p>
        </div>
      </Link>
    </article>
  );
}

export default DestinationCard;