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
    text: 'Your goal: turn a client’s request into a circuit that works. Each mission is a real device, from a coffee machine to an elevator. Work out its logic, place the gates, connect the wires, then run a test that checks every possible input.',
    points: ['Use AND, OR, NOT, NAND, NOR and XOR gates', 'Read a truth table and write its equation', 'Simplify with Boolean algebra and Karnaugh maps', 'Do the same job with fewer gates', 'Go from a single gate to a full adder'],
    note: '15 missions, with hints and diagrams when you are stuck. Works offline. The game opens in French: for English, open “Paramètres”, then choose English under “Langue”.',
    images: [['circuit.webp', 'Mission 4: a door security circuit, with its truth table on the right'], ['karnaugh.webp', 'Grouping the 1s in a Karnaugh map'], ['cinematique.webp', 'The problem to solve: the lab door will not open'], ['parking.webp', 'The last mission: a parking counter built as a full adder']],
    tag: 'circuit-numerique-1',
    windows: { file: 'How-Ziyad-Learns-Circuit-numerique-1.exe', size: '110 MB' },
    android: { file: 'How-Ziyad-Learns-Circuit-numerique-1.apk', size: '3 MB' },
  },
]
