// Version TEXTE du menu — source de vérité : le menu papier
// (`public/images/menu-v2/*.png`), désigné par Cédric le 13/08/2026.
//
// Pourquoi ce fichier existe : le menu du site est un feuilletage d'images.
// Google n'en lit pas un mot, les lecteurs d'écran non plus, et personne ne
// peut chercher « grilled cheese Rosemont » et nous trouver. Option A validée
// par Cédric : on garde le feuilletage, on ajoute ce texte dessous.
//
// ⚠️ Quand le menu papier change, ce fichier change. Ne jamais le repeupler
// depuis le dump Koomi — il garde des références retirées de la vente.
// Prix TAXES INCLUSES (mention imprimée sur chaque page du menu).

export const MENU_SALE = {
  titre: 'Côté salé',
  chapeau: 'Plats du jour, grilled cheese, quiches et petits creux — viandes des Fermes Valens.',
  sections: [
    {
      titre: 'Plats du jour',
      note: 'Stocks limités · ou presque. SG = sans gluten · VG = végétarien · VGN = végane.',
      accompagnement: 'Salade verte 2,50 $ · demi-potage 5,00 $',
      jours: [
        { jour: 'Lundi', viande: 'Pas de plat du jour', vege: null },
        { jour: 'Mardi', viande: 'Risotto Viande (SG) 15,00 $', vege: 'Risotto VG (SG · VG) 12,50 $' },
        { jour: 'Mercredi', viande: 'Lasagne mexicaine au bœuf (SG) 16,00 $', vege: 'Lasagne mexicaine (SG · VG) 13,00 $' },
        { jour: 'Jeudi', viande: 'Poulet au beurre (SG) 16,50 $', vege: 'Tofu au beurre (SG · VG) 13,00 $' },
        { jour: 'Vendredi', viande: 'Lasagne bœuf-ricotta 16,50 $', vege: 'Lasagne aux légumes (SG · VG) 13,00 $' },
        { jour: 'Samedi et dimanche', viande: 'Focaccia poulet-bacon 12,50 $', vege: 'Focaccia végé (VG) 12,50 $' },
        { jour: 'Tous les jours', viande: 'Croissant déjeuner — œufs brouillés, épinards, cheddar, érable 9,50 $', vege: null },
      ],
    },
  ],
  grilledCheese: {
    titre: 'Grilled cheese',
    accompagnement: 'Salade verte 2,50 $ · demi-potage 5,00 $',
    items: [
      { nom: 'Cabane QC', tag: '100 % canadien', compo: 'Philadelphia · BBQ à l’érable · porc effiloché · oignons caramélisés · cheddar Île aux Grues · pain ciabatta', prix: '16,00 $' },
      { nom: 'STM', tag: 'Végé', compo: 'Shiitakés · créminis · estragon · cheddar fort · miso · pain 9 grains', prix: '12,50 $' },
      { nom: 'Croc QC', tag: '100 % canadien', compo: 'Jambon · tête dure · béchamel · cornichons · pain blanc', prix: '11,50 $' },
      { nom: 'Hameçon saumon', tag: 'Saumon', compo: 'Saumon fumé · brie · abricots · aneth · mozzarella · pain à l’avoine', prix: '11,50 $' },
      { nom: 'Bec QC', tag: '100 % canadien', compo: 'Bacon · beurre d’érable · cheddar · pain au quinoa', prix: '11,25 $' },
      { nom: 'Ti Brunch', tag: 'Végé', compo: 'Provolone · omelette · poivrons · paprika · mozzarella · érable', prix: '11,00 $' },
    ],
  },
  quiches: {
    titre: 'Quiches',
    prix: '11,50 $',
    accompagnement: 'Salade verte 2,50 $ · demi-potage 5,00 $',
    items: [
      { nom: 'Lorraine', tag: 'Bacon' },
      { nom: 'Poireaux-brie', tag: 'Végé' },
      { nom: 'Chèvre-épinards', tag: 'Végé' },
    ],
  },
  salades: {
    titre: 'Salades',
    repas: [
      { nom: 'Salade pois chiches', detail: 'Végane', prix: '11,00 $' },
      { nom: 'Salade de thon', prix: '11,00 $' },
    ],
    demies: [
      { nom: 'Demi-salade verte', detail: 'Seule', prix: '4,00 $' },
    ],
  },
  potages: {
    titre: 'Potages',
    items: [
      { nom: 'Potage du jour', detail: 'Végane', prix: null },
      { nom: 'Bol repas', prix: '11,00 $' },
      { nom: 'Demi-potage seul', prix: '6,00 $' },
      { nom: 'À emporter', prix: '11,00 $' },
    ],
  },
  nachos: {
    titre: 'Nachos, à partager',
    chapeau: 'Tortillas de maïs généreusement garnies — mozzarella · oignons · olives · poivrons · salsa à la mangue · crème sûre.',
    items: [
      { nom: 'La Brassée', detail: 'Pour une personne', prix: '11,50 $' },
      { nom: 'Double Brassée', detail: 'Pour deux', prix: '20,00 $' },
    ],
  },
}

export const MENU_BOISSONS_CHAUDES = {
  titre: 'Boissons chaudes',
  chapeau: 'Cafés, thés, lattés — les laits végétaux au même prix.',
  cafes: {
    titre: 'Cafés',
    notes: [
      'Décaféiné au même prix.',
      'Lait Henrietta, avoine, amande, coco, soya — aucun supplément.',
      'Sirop citrouille +1,00 $ · caramel salé +1,00 $.',
    ],
    items: [
      { nom: 'Espresso (double)', detail: 'Court ou allongé', prix: '3,60 $' },
      { nom: 'Américano', detail: 'Petit, moyen ou grand, même prix', prix: '3,90 $' },
      { nom: 'Macchiato', detail: 'Court ou allongé', prix: '4,25 $' },
      { nom: 'Cortado', detail: 'Court ou allongé', prix: '4,75 $' },
      { nom: 'Cappuccino', detail: 'Petit', prix: '5,00 $' },
      { nom: 'Latté', detail: 'Moyen 6,50 $ · grand', prix: '7,50 $' },
      { nom: 'Latté caramel', detail: 'Moyen 7,25 $ · grand', prix: '8,50 $' },
      { nom: 'Latté citrouille', detail: 'Moyen 7,25 $ · grand', prix: '8,50 $' },
      { nom: 'Flat white', detail: 'Moyen', prix: '6,50 $' },
      { nom: 'Mokaccino', detail: 'Moyen 7,00 $ · grand', prix: '8,00 $' },
      { nom: 'Chocolat chaud', detail: 'Moyen 6,25 $ · grand', prix: '7,25 $' },
      { nom: "Lait d'or", detail: 'Moyen 6,00 $ · grand', prix: '7,00 $' },
    ],
  },
  lattes: {
    titre: 'Lattés et infusions de thé',
    notes: ['Sirop de chocolat blanc sur le matcha +1,00 $.'],
    items: [
      { nom: 'Matcha latte', detail: 'Régulier · chaï · Earl Grey · mangue — 16 oz', prix: '7,50 $' },
      { nom: 'London Fog', detail: '16 oz', prix: '7,50 $' },
      { nom: 'Chaï latté', detail: '16 oz', prix: '7,50 $' },
      { nom: 'Dirty chaï latté', detail: '16 oz', prix: '8,50 $' },
    ],
  },
  formatsThe: {
    titre: 'Formats de thé',
    note: 'Pour une personne.',
    items: [
      { nom: 'Petite théière', detail: '10 oz', prix: '4,00 $' },
      { nom: 'Grande théière', detail: '20 oz', prix: '6,00 $' },
      { nom: 'Thé à emporter', detail: '16 oz', prix: '4,50 $' },
    ],
  },
  extras: {
    titre: 'Pour se gâter',
    items: [
      { nom: 'Extra gourmand', detail: 'Sirops 1883 · sirop citrouille · sirop caramel salé', prix: '+1,00 $' },
      { nom: 'Coureur des Bois Crème QC', detail: '1 oz — 18 ans et plus', prix: '+2,50 $' },
      { nom: 'Whisky Coureur des Bois QC', detail: '1 oz — 18 ans et plus', prix: '+3,00 $' },
    ],
  },
}

// Bières : source = la liste dictée par Cédric le 17/12/2026 (17h33-17h34), à tenir à jour à chaque
// changement de fût ou de canette (Cédric, 18/12 14h12-14h16 : « ca doit etre mis a jour aujourdhui »).
// Aucun prix ici : ceux de la caisse font loi, ils ne se copient pas dans ce fichier.
// 18/12 16h40 : Plutus a lu la caisse en direct (actif et visible) : Bella Vista (Pilsner italienne) est active, les 6 sans alcool aussi. Historique : « Bella Vista » (absente de la caisse) et les sans alcool de la dictée (noms absents de la caisse) retirés
// jusqu'à vérification sur les bouteilles ; « Noir corsé » = « Espresso corsé » (Wiltor), nom de la caisse.
export const MENU_BIERES = {
  titre: 'Bières',
  chapeau: 'Six fûts, quatre canettes et des bières sans alcool. La liste change : demande-nous ce qui coule aujourd’hui.',
  fut: {
    titre: 'En fût',
    items: [
      { nom: 'Stout à l’avoine', detail: 'À l’azote — Beauregard' },
      { nom: 'J’aime ta blonde', detail: 'Blonde — Beauregard' },
      { nom: 'Rousse allemande', detail: 'Altbier — Beauregard' },
      { nom: 'Porter baltique', detail: 'Beauregard' },
      { nom: 'Brume du jour', detail: 'India Pilsner — Gaspard' },
      { nom: 'Après la rosée', detail: 'Collaboration Dieu du Ciel et Gaspard · rosée d’hibiscus' },
    ],
  },
  canette: {
    titre: 'En canette',
    items: [
      { nom: 'Fusion', detail: 'India Pale Lager — Beauregard' },
      { nom: 'Bella Vista', detail: 'Pilsner italienne — Beauregard' },
      { nom: 'Épine dorée', detail: 'Beauregard' },
      { nom: 'Espresso corsé', detail: 'Wiltor' },
    ],
  },
  sansAlcool: {
    titre: 'Sans alcool',
    note: 'La sélection change : demande-nous celles du moment.',
    items: [
      { nom: 'Session IPA', detail: 'Sober Carpenter' },
      { nom: 'Pilsner', detail: 'Sober Carpenter' },
      { nom: 'Pale Ale', detail: 'Big Spruce' },
      { nom: 'Stout à l’avoine', detail: 'Big Spruce' },
      { nom: 'Blonde', detail: 'Le Castor' },
      { nom: 'Sûre aux framboises', detail: 'Shelton' },
    ],
  },
}
