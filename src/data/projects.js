export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'Tous' },
  { id: 'university', label: 'Universitaires' },
  { id: 'personal', label: 'Personnels' },
]

export const PROJECTS = [
  {
    title: 'UBGarden — Sauve le hérisson',
    category: 'university',
    context: 'Projet POO en binôme — Université de Bordeaux',
    description:
      "Jeu sur grille en Java : déplacement, collisions, bonus, ennemis, niveaux et cartes externes. Architecture orientée objet en trois hiérarchies (décor, bonus, personnages) et remplacement des instanceof par le patron double dispatch.",
    tags: ['Java', 'Gradle', 'POO', 'Double dispatch'],
  },
  {
    title: 'Tri rapide en assembleur',
    category: 'university',
    context: 'Architecture des ordinateurs — Université de Bordeaux',
    description:
      "Tri rapide récursif (quick-sort) écrit en assembleur Y86 : partitionnement autour d'un pivot par manipulation directe des registres et pointeurs, dans le respect des conventions d'appel de fonctions.",
    tags: ['Y86', 'Assembleur', 'Récursivité'],
  },
  {
    title: 'Dictionnaire distribué',
    category: 'university',
    context: 'Projet Réseaux — Université de Bordeaux',
    description:
      'Dictionnaire réparti entre clients, serveurs organisés en niveaux et administrateur à accès protégé, avec gestion des commandes GET, SET, DEL et PREF.',
    tags: ['Réseaux', 'Client/serveur', 'Sécurité'],
  },
  {
    title: 'Tents & Trees',
    category: 'university',
    context: 'Projet Technologique — Université de Bordeaux',
    description:
      'Jeu de logique sur une grille 8×8 fondé sur des contraintes de placement (vérification des positions, association arbres/tentes), avec interface console ou visuelle.',
    tags: ['Algorithmique', 'Contraintes', 'Jeu'],
  },
  {
    title: 'Portfolio',
    category: 'personal',
    context: 'Projet personnel',
    description:
      'Ce site : responsive, thème clair/sombre et animations au défilement, structuré en composants réutilisables et hooks personnalisés.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    links: [{ label: 'Code', href: 'https://github.com/alpha-omega-diallo/portfolio' }],
  },
  {
    title: 'Sokoban',
    category: 'personal',
    context: 'Projet personnel',
    description: 'Jeu de réflexion en C avec interface graphique et algorithmes de recherche de chemin (pathfinding).',
    tags: ['C', 'SFML', 'CMake', 'Pathfinding'],
  },
  {
    title: 'Agence de voyage',
    category: 'personal',
    context: 'Projet personnel',
    description: 'Site web complet avec système de réservation en ligne et base de données.',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
  },
  {
    title: 'Snake',
    category: 'personal',
    context: 'Projet personnel',
    description: 'Jeu Snake jouable dans le navigateur, avec gestion des collisions et du score.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
]

// Ajouter ici les certifications obtenues, par exemple :
// { title: '...', issuer: 'TryHackMe', date: '...', href: 'https://...' }
export const CERTIFICATIONS = []

export const LEARNING_PLATFORMS = ['TryHackMe', 'Root-Me', 'OpenClassroom', 'Hack the box']
