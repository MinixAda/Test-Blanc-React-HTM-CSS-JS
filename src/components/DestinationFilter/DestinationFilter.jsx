import styles from './DestinationFilter.module.css';

/**
 * Composant de filtrage.
 * - search : texte saisi par l'utilisateur.
 * - country : pays sélectionné.
 * - onSearchChange / onCountryChange : callbacks vers le parent. 
 */
function DestinationFilter({
  availableCountries,
  search,
  country,
  onSearchChange,
  onCountryChange,
}) {
  return (
    <form className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="search">Recherche</label>
        <input
          id="search"
          type="text"
          placeholder="Nom ou description..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="country">Pays</label>
        <select
          id="country"
          value={country}
          onChange={(event) => onCountryChange(event.target.value)}
        >
          <option value="">Tous les pays</option>
          {availableCountries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </form>
  );
}

export default DestinationFilter;