import { useEffect, useState } from 'react';
import { fetchDestinations } from '../services/api';

/**
 * Hook personnalisé qui encapsule :
 * - le chargement des destinations (appel API),
 * - la gestion du state (loading, error, data).
 *  cette logique est isolée pour la réutiliser facilement dans plusieurs composants. 
 */
export function useDestinations() {
  // State pour la liste de destinations.
  const [destinations, setDestinations] = useState([]);
  // State pour savoir si les données sont en cours de chargement.
  const [loading, setLoading] = useState(true);
  // State pour stocker un éventuel message d'erreur.
  const [error, setError] = useState(null);

  useEffect(() => {
    // useEffect permet de lancer l'appel API après le premier rendu du composant. 
    async function load() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchDestinations();
        setDestinations(data);
      } catch (err) {
        // On capture l'erreur et on la stocke dans le state.
        setError(err.message || 'Erreur inconnue');
      } finally {
        // Qu'il y ait une erreur ou pas, on arrête l'état de chargement.
        setLoading(false);
      }
    }

    load();
    // Tableau de dépendances vide => l'effet ne se lance qu'au montage. 
  }, []);

  return { destinations, loading, error };
}

