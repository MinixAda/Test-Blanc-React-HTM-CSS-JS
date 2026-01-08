import { useMemo, useState } from 'react';
import styles from './Destinations.module.css';
import { useDestinations } from '../../hooks/useDestinations';
import DestinationFilter from '../../components/DestinationFilter/DestinationFilter';
import DestinationCard from '../../components/DestinationCard/DestinationCard';
import Loader from '../../components/Loader/Loader';

/**
 * Page qui affiche la liste des destinations.
 * - Récupère les données via le hook personnalisé (useDestinations).
 * - Permet de filtrer par texte et par pays.
 * - Affiche un loader lors du chargement et un message en cas d'erreur. [attached_file:file:1]
 */
function Destinations() {
  const { destinations, loading, error } = useDestinations();

  // State local pour les filtres.
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');

  // Liste des pays distincts pour le select de filtrage.
  const countries = useMemo(() => {
    const set = new Set(destinations.map((d) => d.country));
    return Array.from(set).sort();
  }, [destinations]);

  // Application des filtres (côté client).
  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const lowerSearch = search.toLowerCase();

      const matchesSearch =
        destination.name.toLowerCase().includes(lowerSearch) ||
        destination.shortDescription.toLowerCase().includes(lowerSearch);

      const matchesCountry =
        !country || destination.country.toLowerCase() === country.toLowerCase();

      return matchesSearch && matchesCountry;
    });
  }, [destinations, search, country]);

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <h1>Destinations</h1>
        <p>Parcourez la liste des destinations disponibles et utilisez les filtres si besoin.</p>
      </header>

      {/* Zone de filtres */}
      <DestinationFilter
        availableCountries={countries}
        search={search}
        country={country}
        onSearchChange={setSearch}
        onCountryChange={setCountry}
      />

      {/* Gestion des états : chargement, erreur, pas de donnée */}
      {loading && (
        <div className={styles.center}>
          <Loader message="Chargement des destinations..." />
        </div>
      )}

      {error && !loading && (
        <p className={styles.error}>
          Une erreur est survenue lors du chargement : {error}
        </p>
      )}

      {!loading && !error && filteredDestinations.length === 0 && (
        <p className={styles.empty}>Aucune destination ne correspond à votre recherche.</p>
      )}

      {/* Grille de cartes */}
      <div className={styles.grid}>
        {filteredDestinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </section>
  );
}

export default Destinations;