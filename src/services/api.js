//src/services/api.js

// URL de base de "l'API". Ici on utilise un JSON dans /public.
// En production, remplacer par une vraie URL de backend.
const API_BASE_URL = "http://localhost:8080/api/";

/**
 * Récup de la liste complète des destinations.
 * On utilise fetch (AJAX).
 */
export async function fetchDestinations() {
  const response = await fetch(API_BASE_URL + "destination");

  if (!response.ok) {
    // En cas d'erreur HTTP, on lève une exception pour que le composant affiche un message d'erreur.
    throw new Error("Impossible de charger les destinations");
  }

  // La réponse est au format JSON, on la parse.
  const data = await response.json();
  return data;
}

/**
 * Récupère une destination par son id.
 * On utilise la liste entière puis on filtre côté client.
 * Dans une vraie API, on ferait plutôt GET /destinations/:id.
 */
export async function fetchDestinationById(id) {
  // => à refaire avec un call vers la route "detail" de la WebAPI

  const response = await fetch(API_BASE_URL + `destination/${id}`);
  if (!response.ok) {
    // En cas d'erreur HTTP, on lève une exception pour que le composant affiche un message d'erreur.
    throw new Error("Impossible de charger la destination avec l'id" + id);
  }

  const data = await response.json();
  return data;
}
