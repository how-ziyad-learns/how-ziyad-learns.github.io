// Liste des jeux du site. Pour en ajouter un : copie un bloc { ... }, colle-le à la suite et change les textes.
//
// android / windows :
//   { file: 'nom-du-fichier', size: '110 MB' }   affiche un bouton de téléchargement
//   null                                         affiche « Coming soon »
// tag     : nom de la « Release » GitHub où le fichier est déposé
// note    : petite ligne sous les boutons de téléchargement
// images  : fichiers du dossier img ; la première est la plus grande

const GITHUB = 'https://github.com/how-ziyad-learns/how-ziyad-learns.github.io'

const GAMES = [
  {
    title: 'Digital Circuits 1',
    subject: 'Learn digital logic by building real circuits',
    text: 'Your goal: turn a client’s request into a circuit that works. Each mission is a real device, from a coffee machine to a 7-segment display. Work out its logic, place the gates, connect the wires, then run a test that checks every possible input. Short films show the problem first, then your circuit at work.',
    points: ['Use AND, OR, NOT, NAND, NOR and XOR gates', 'Read a truth table and write its equation', 'Simplify with Boolean algebra and Karnaugh maps', 'Do the same job with fewer gates', 'Go from a single gate to a full adder and a 7-segment decoder'],
    note: '26 missions, with hints and diagrams when you are stuck. Works offline. In English and French: change the language in Settings.',
    images: [['circuit.webp', 'Mission 4: a door security circuit, with its truth table on the right'], ['cinematique.webp', 'Mission 18 solved: one person pedals, the boat goes in circles, and the alarm warns the crew'], ['karnaugh.webp', 'Grouping the 1s in a Karnaugh map'], ['parking.webp', 'The last mission solved: the bakery sign shows the customer number']],
    tag: 'digital-circuits-1-v1.9.2',
    windows: { file: 'How-Ziyad-Learns-Circuit-numerique-1.exe', size: '112 MB' },
    android: { file: 'How-Ziyad-Learns-Circuit-numerique-1.apk', size: '6 MB' },
  },
]
