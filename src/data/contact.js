export const CONTACT = {
  email: 'dmamadoualpha915@gmail.com',
  location: 'Basé à Bordeaux — mobile dans toute la France',
  cvPath: '/CV_Mamadou_Alpha_Diallo.pdf',
}

// Laisser href vide pour masquer un lien (ex. LinkedIn tant que le profil n'est pas prêt).
export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/alpha-omega-diallo' },
  { label: 'LinkedIn', href: '' },
  { label: 'Email', href: `mailto:${CONTACT.email}` },
].filter((link) => link.href)
