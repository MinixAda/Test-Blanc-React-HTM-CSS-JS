import { Link } from 'react-router-dom';
import styles from './Home.module.css';

/**
 * HomePage
 * ici, présentation brève de l'objectif l'app et oriente le user vers la liste des destinations.
 */
function Home() {
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Bienvenue dans votre planificateur de voyages</h1>
      <p className={styles.lead}>
        Explorez des idées de voyages et consultez les périodes recommandées ainsi que les budgets estimés.
      </p>
      <Link to="/destinations" className={styles.cta}>
        Découvrir les destinations disponibles
      </Link>
    </section>

    
  );
}
export default Home;

/*div className={styles.imageWrapper}>
        
          <img src={'../../../public/'+ IMG_HMPG_jpg + '.jpg'} alt={IMG_HMPG_jpg} />
        </div>*/




/**
 * HomePage
 * ici, présentation brève de l'objectif l'app et oriente le user vers la liste des destinations.
 * <div className={styles.imageWrapper}>
        
          <img src={'http://localhost:8080/public/'+ name + '.jpg'} alt={name} />
        </div>
 *  <img src={'http://localhost:5173/public/'+ name + '.jpg'} alt={name} />
 * http://localhost:5173/public
 * 
 */