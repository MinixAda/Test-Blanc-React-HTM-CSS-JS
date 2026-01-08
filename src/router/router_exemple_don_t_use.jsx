import { createBrowserRouter } from 'react-router-dom';
import App from '../App_0';
import Home from '../pages/Home/Home';
import Destinations from '../pages/Destinations/Destinations';
import DestinationDetail from '../pages/DestinationDetail/DestinationDetail';
import NotFound from '../pages/NotFound/NotFound';

/**
 * Définition de toutes les routes de l'application.
 * On utilise une route par page principale, et une route dynamique pour le détail. [attached_file:file:1]
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />, // Route affichée si l'URL ne correspond à rien.
    children: [
      {
        index: true, // Route par défaut "/"
        element: <Home />,
      },
      {
        path: 'destinations',
        element: <Destinations />,
      },
      {
        // Route dynamique (:slug) => permet d'afficher le détail d'une destination.
        path: 'destinations/:slug',
        element: <DestinationDetail />,
      },
    ],
  },
]);

