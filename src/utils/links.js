// Attributs à ajouter aux liens externes (ouverture dans un nouvel onglet, sans fuite du referrer).
export function externalLinkProps(href) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
