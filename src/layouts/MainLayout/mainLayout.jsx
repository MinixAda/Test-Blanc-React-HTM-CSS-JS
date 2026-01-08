import { Link, NavLink } from 'react-router-dom';
import styles from './mainLayout.module.css';

/**  * Layout principal de l'application.
 * - Affiche un en-tête, un menu de navigation et une zone de contenu.
 * - Utilise des modules CSS pour un style isolé.  */
function MainLayout({ children }) {
  return (
    <div className={styles.appContainer}>
      <header className={styles.header}>
        {/* Link permet une navigation SPA sans rechargement complet de la page. */}
        <Link to="/" className={styles.logo}>
         Planificateur de voyages
        </Link>

        <nav className={styles.nav}>
          {/* NavLink ajoute une classe "active" quand la route est sélectionnée (voir CSS).*/}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
            }
          >
            Accueil
          </NavLink>
          <NavLink
            to="/destinations"
            className={({ isActive }) =>
              isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
            }
          >
            Destinations
          </NavLink>
        </nav>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <small>Planificateur de voyages - @2025-2026</small>
      </footer>
    </div>
  );
}

export default MainLayout;