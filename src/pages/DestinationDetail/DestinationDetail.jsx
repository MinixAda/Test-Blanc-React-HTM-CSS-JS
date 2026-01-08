import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import styles from './DestinationDetail.module.css';
import Loader from '../../components/Loader/Loader';
import { fetchDestinationById } from '../../services/api';

/**  * Page de détail d'une destination.
 * - Récupère le slug depuis l'URL (useParams).
 * - Charge la destination correspondante via l'API que j'ai mise ici : ../../services/api.
 * - Affiche toutes les infos disponibles (description, budget, périodes, etc.). 
 */
function DestinationDetail() {
  const { id } = useParams();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchDestinationById(id);

        if (!data) {
          setError('Destination introuvable');
          return;
        }

        setDestination(data);
      } catch (err) {
        setError(err.message || 'Erreur inconnue');
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  if (loading) {
    return (
      <div className={styles.center}>
        <Loader message="Chargement de la destination..." />
      </div>
    );
  }

  if (error) {
    return (
      <section className={styles.container}>
        <p className={styles.error}>{error}</p>
        <Link to="/destinations" className={styles.backLink}>
          Retour à la liste
        </Link>
      </section>
    );
  }

  const { name, fullDescription, country, estimatedBudget, imageUrl, travelPeriod } = destination;

  const budgetText =
    estimatedBudget?.max != null
      ? `${estimatedBudget.min}€ - ${estimatedBudget.max}€`
      : `À partir de ${estimatedBudget?.min}€`;

  return (
    <section className={styles.container}>
      <Link to="/destinations" className={styles.backLink}>
        ← Retour aux destinations
      </Link>

      <div className={styles.content}>
        <div className={styles.imageWrapper}>
          <img src={'http://localhost:8080'+imageUrl} alt={name} />
        </div>

        <div className={styles.details}>
          <h1 className={styles.title}>{name}</h1>
          <p className={styles.country}>{country}</p>
          <p className={styles.description}>{fullDescription}</p>

          <div className={styles.infoBox}>
            <h2>Budget estimé</h2>
            <p className={styles.budget}>{budgetText}</p>

            <h2>Périodes recommandées</h2>
            <ul className={styles.periodList}>
              {travelPeriod?.map((period, index) => (
                <li key={index}>
                  {period.start} → {period.end}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DestinationDetail;