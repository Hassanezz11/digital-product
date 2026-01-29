import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          "welcome": "Welcome to our application!",
          "home": "Home",
          "products": "Products",
          "categories": "Categories",
          "about": "About",
          "contact": "Contact",
          "signIn": "Sign In",
          "getStarted": "Get Started",
          "dashboard": "Dashboard",
          "logout": "Logout",
          "loading": "Loading...",
          "search": "Search products...",
          "browseCategories": "Browse Categories",
          "viewAll": "View All",
          "lookingForSpecific": "Looking for something specific?",
          "searchThroughProducts": "Search through 500+ digital products",
          "browseAll": "Browse All"
        }
      },
      fr: {
        translation: {
          "welcome": "Bienvenue sur notre application !",
          "home": "Accueil",
          "products": "Produits",
          "categories": "Catégories",
          "about": "À propos",
          "contact": "Contact",
          "signIn": "Se connecter",
          "getStarted": "Commencer",
          "dashboard": "Tableau de bord",
          "logout": "Se déconnecter",
          "loading": "Chargement...",
          "search": "Rechercher des produits...",
          "browseCategories": "Parcourir les catégories",
          "viewAll": "Voir tout",
          "lookingForSpecific": "Vous cherchez quelque chose de spécifique ?",
          "searchThroughProducts": "Recherchez parmi plus de 500 produits numériques",
          "browseAll": "Tout parcourir"
        }
      }
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
