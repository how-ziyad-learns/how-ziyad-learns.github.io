// Liste des jeux du site. Pour en ajouter un : copie un bloc { ... }, colle-le à la suite et change les textes.
//
// android / windows :
//   { file: 'nom-du-fichier', size: '110 Mo' }   affiche un bouton de téléchargement
//   null                                         affiche « Bientôt »
// tag     : nom de la « Release » GitHub où le fichier est déposé
// images  : fichiers du dossier img ; la première est la plus grande

const GITHUB = 'https://github.com/how-ziyad-learns/how-ziyad-learns.github.io'

const GAMES = [
  {
    title: 'Circuit numérique 1',
    subject: 'Portes logiques, tables de vérité, Karnaugh',
    text: 'Za3tout, un chat très occupé à dormir, te trouve des clients. À toi de construire leurs circuits : distributeur de café, feu tricolore, ascenseur, parking qui sait compter.',
    points: ['15 missions, du ET tout simple à l’additionneur complet', 'Des indices qui regardent ton circuit, et des réponses en schémas', '19 succès et une boutique de chapeaux pour chat', 'En français et en anglais, sans connexion'],
    images: [['circuit.webp', 'Za3tout explique une porte du circuit'], ['bureau.webp', 'Le bureau de Za3tout'], ['cinematique.webp', 'Une cinématique : la porte du labo est bloquée'], ['karnaugh.webp', 'Un tableau de Karnaugh expliqué']],
    tag: 'circuit-numerique-1',
    windows: { file: 'How-Ziyad-Learns-Circuit-numerique-1.exe', size: '110 Mo' },
    android: { file: 'How-Ziyad-Learns-Circuit-numerique-1.apk', size: '3 Mo' },
  },
]
