// Réponses proposées dans l'onglet « Liste ». Une ligne par lettre, réponses séparées par des virgules.
// Pour en ajouter, il suffit de les écrire ici : le site les range et les trie tout seul.
const IDEES = {
'Prénom': `
Adam, Adèle, Adrien, Agathe, Agnès, Alain, Alban, Albert, Alexandre, Alexis, Alice, Aline, Alix, Amandine, Ambre, Amélie, Anaïs, André, Angèle, Anne, Antoine, Apolline, Ariane, Armand, Arnaud, Arthur, Astrid, Aurélie, Aurélien, Axel
Baptiste, Barbara, Bastien, Baudouin, Béatrice, Benjamin, Benoît, Bérénice, Bernadette, Bernard, Bertrand, Blaise, Blanche, Boris, Brice, Brigitte, Bruno
Camille, Capucine, Carine, Carla, Caroline, Catherine, Cécile, Cédric, Céleste, Céline, Chantal, Charles, Charlotte, Chloé, Christian, Christine, Christophe, Claire, Clara, Claude, Clémence, Clément, Coline, Constance, Corentin, Cyril
Damien, Daniel, Danielle, Daphné, David, Déborah, Delphine, Denis, Denise, Diane, Didier, Dimitri, Dominique, Donatien, Dorian, Dorothée, Dylan
Édith, Édouard, Éléonore, Eliott, Élisabeth, Élise, Élodie, Éloïse, Elsa, Émilie, Emma, Emmanuel, Enzo, Éric, Ernest, Esteban, Estelle, Esther, Étienne, Eugène, Eva, Ewen
Fabien, Fabrice, Fanny, Fatima, Faustine, Félicie, Félix, Ferdinand, Fernand, Flavie, Fleur, Flora, Florence, Florent, Florian, Francis, Franck, François, Françoise, Frédéric
Gabin, Gabriel, Gabrielle, Gaël, Gaëtan, Garance, Gaspard, Gaston, Geneviève, Geoffroy, Georges, Gérard, Germaine, Ghislaine, Gilbert, Gilles, Gisèle, Grégoire, Grégory, Guillaume, Gustave, Guy
Habib, Hadrien, Hanna, Harry, Hector, Hélène, Héloïse, Henri, Henriette, Hermine, Hervé, Hippolyte, Honoré, Honorine, Hortense, Hubert, Hugo, Hugues
Ibrahim, Igor, Ilan, Iman, Inès, Ingrid, Irène, Iris, Isaac, Isabelle, Isaure, Isidore, Ismaël, Ivan
Jacqueline, Jacques, Jade, Jasmine, Jean, Jeanne, Jennifer, Jérémy, Jérôme, Jessica, Joël, Johanna, Jonathan, José, Joseph, Joséphine, Judith, Jules, Julie, Julien, Juliette, Justine
Kaïs, Karim, Karine, Katia, Kelly, Kenza, Kévin, Khadija, Killian, Kim, Klara, Kylian
Laetitia, Lara, Laura, Laure, Laurent, Léa, Léo, Léon, Léonie, Léopold, Liam, Lila, Lily, Lina, Lise, Loïc, Lola, Lou, Louane, Louis, Louise, Luc, Lucas, Lucie, Lucien, Ludovic, Lydie
Madeleine, Maël, Manon, Marc, Marcel, Margaux, Marguerite, Marie, Marine, Marion, Marius, Martin, Mathieu, Mathilde, Maud, Maurice, Maxime, Mélanie, Michel, Mila, Mohamed, Monique, Morgane, Muriel, Myriam
Nabil, Nadège, Nadia, Nadine, Naomi, Natacha, Nathalie, Nathan, Nicolas, Nicole, Nina, Ninon, Noa, Noé, Noël, Noémie, Norbert, Nour
Océane, Octave, Odette, Odile, Olga, Olive, Olivia, Olivier, Omar, Ophélie, Oriane, Oscar, Othilie, Owen
Pablo, Pascal, Pascale, Patrice, Patricia, Patrick, Paul, Paula, Pauline, Perrine, Philippe, Philomène, Pierre, Prosper, Prune
Quentin, Quitterie
Rachel, Rachid, Raphaël, Raymond, Rebecca, Régine, Régis, Rémi, Renaud, René, Richard, Robert, Robin, Rodrigue, Roger, Roland, Romain, Romane, Roméo, Rosalie, Rose, Roxane, Ryan
Sabine, Sabrina, Sacha, Salomé, Samia, Samuel, Sandra, Sandrine, Sarah, Sébastien, Serge, Séverine, Simon, Simone, Sofia, Solène, Sonia, Sophie, Stanislas, Stéphane, Stéphanie, Suzanne, Sylvain, Sylvie
Tanguy, Tatiana, Tess, Théa, Théo, Théodore, Thérèse, Thibault, Thierry, Thomas, Tiffany, Tim, Timothée, Tiphaine, Titouan, Tom, Tristan
Ugo, Ulysse, Urbain, Ursula, Uriel
Valentin, Valentine, Valérie, Vanessa, Vera, Véronique, Vianney, Victoire, Victor, Victoria, Vincent, Violette, Virginie, Viviane, Vladimir
Wafa, Walid, Walter, Wanda, Warren, Wassim, Wendy, Wilfried, William, Willy, Winnie
Xander, Xavier, Xavière, Xena, Ximena
Yacine, Yaël, Yanis, Yann, Yannick, Yasmine, Yohan, Yolande, Youssef, Yves, Yvette, Yvonne
Zacharie, Zakaria, Zara, Zélie, Zelda, Zineb, Zinedine, Zita, Zoé`,
'Pays': `
Afghanistan, Afrique du Sud, Albanie, Algérie, Allemagne, Andorre, Angola, Antigua-et-Barbuda, Arabie saoudite, Argentine, Arménie, Australie, Autriche, Azerbaïdjan
Bahamas, Bahreïn, Bangladesh, Barbade, Belgique, Belize, Bénin, Bhoutan, Biélorussie, Birmanie, Bolivie, Bosnie-Herzégovine, Botswana, Brésil, Brunei, Bulgarie, Burkina Faso, Burundi
Cambodge, Cameroun, Canada, Cap-Vert, Centrafrique, Chili, Chine, Chypre, Colombie, Comores, Congo, Corée du Nord, Corée du Sud, Costa Rica, Côte d'Ivoire, Croatie, Cuba
Danemark, Djibouti, Dominique
Égypte, Émirats arabes unis, Équateur, Érythrée, Espagne, Estonie, Eswatini, États-Unis, Éthiopie
Fidji, Finlande, France
Gabon, Gambie, Géorgie, Ghana, Grèce, Grenade, Guatemala, Guinée, Guinée équatoriale, Guinée-Bissau, Guyana
Haïti, Honduras, Hongrie
Îles Marshall, Îles Salomon, Inde, Indonésie, Irak, Iran, Irlande, Islande, Israël, Italie
Jamaïque, Japon, Jordanie
Kazakhstan, Kenya, Kirghizistan, Kiribati, Kosovo, Koweït
Laos, Lesotho, Lettonie, Liban, Liberia, Libye, Liechtenstein, Lituanie, Luxembourg
Macédoine du Nord, Madagascar, Malaisie, Malawi, Maldives, Mali, Malte, Maroc, Maurice, Mauritanie, Mexique, Micronésie, Moldavie, Monaco, Mongolie, Monténégro, Mozambique
Namibie, Nauru, Népal, Nicaragua, Niger, Nigeria, Norvège, Nouvelle-Zélande
Oman, Ouganda, Ouzbékistan
Pakistan, Palaos, Palestine, Panama, Papouasie-Nouvelle-Guinée, Paraguay, Pays-Bas, Pérou, Philippines, Pologne, Portugal
Qatar
République démocratique du Congo, République dominicaine, République tchèque, Roumanie, Royaume-Uni, Russie, Rwanda
Saint-Christophe-et-Niévès, Saint-Marin, Saint-Vincent-et-les-Grenadines, Sainte-Lucie, Salvador, Samoa, Sao Tomé-et-Principe, Sénégal, Serbie, Seychelles, Sierra Leone, Singapour, Slovaquie, Slovénie, Somalie, Soudan, Soudan du Sud, Sri Lanka, Suède, Suisse, Suriname, Syrie
Tadjikistan, Tanzanie, Tchad, Tchéquie, Thaïlande, Timor oriental, Togo, Tonga, Trinité-et-Tobago, Tunisie, Turkménistan, Turquie, Tuvalu
Ukraine, Uruguay
Vanuatu, Vatican, Venezuela, Viêt Nam
Yémen
Zambie, Zimbabwe`,
'Ville': `
Abidjan, Abou Dabi, Agen, Aix-en-Provence, Ajaccio, Albi, Alençon, Alger, Alicante, Amiens, Amsterdam, Angers, Angoulême, Ankara, Annecy, Antibes, Anvers, Arles, Arras, Athènes, Aurillac, Auxerre, Avignon
Bagdad, Bakou, Bamako, Bangkok, Barcelone, Bastia, Bayonne, Beauvais, Belfort, Berlin, Berne, Besançon, Beyrouth, Béziers, Biarritz, Blois, Bogota, Bologne, Bombay, Bordeaux, Boston, Brest, Bruges, Bruxelles, Bucarest, Budapest, Buenos Aires
Caen, Cahors, Calais, Cannes, Caracas, Carcassonne, Casablanca, Chambéry, Charleroi, Chartres, Châteauroux, Cherbourg, Chicago, Cholet, Clermont-Ferrand, Cologne, Colmar, Copenhague, Cordoue, Créteil
Dakar, Dallas, Damas, Dax, Deauville, Denver, Détroit, Dieppe, Digne, Dijon, Dinan, Dole, Dortmund, Douai, Doubaï, Dresde, Dublin, Dunkerque, Durban, Düsseldorf
Édimbourg, Eindhoven, Épernay, Épinal, Erevan, Étampes, Étretat, Évian, Évreux, Évry
Faro, Fès, Figeac, Flers, Florence, Foix, Fontainebleau, Forbach, Fougères, Francfort, Freetown, Fréjus, Fribourg
Gand, Gap, Gdansk, Gênes, Genève, Glasgow, Göteborg, Grasse, Graz, Grenoble, Guadalajara, Guérande, Guéret, Guingamp
Hambourg, Hanoï, Hanovre, Harare, Helsinki, Hiroshima, Honfleur, Hong Kong, Honolulu, Houston, Hyères
Ibiza, Innsbruck, Iquitos, Islamabad, Issoire, Issoudun, Issy-les-Moulineaux, Istanbul, Istres, Ivry-sur-Seine, Izmir
Jacksonville, Jaipur, Jakarta, Jérusalem, Jodhpur, Johannesburg, Joigny, Joué-lès-Tours, Juan-les-Pins
Kaboul, Kampala, Kansas City, Karachi, Katmandou, Khartoum, Kiev, Kigali, Kingston, Kinshasa, Kobe, Kuala Lumpur, Kyoto
La Rochelle, Lagos, Laval, Le Caire, Le Havre, Le Mans, Lens, Liège, Lille, Lima, Limoges, Lisbonne, Liverpool, Londres, Lorient, Los Angeles, Lourdes, Lyon
Mâcon, Madrid, Malaga, Manchester, Manille, Marrakech, Marseille, Melbourne, Menton, Metz, Mexico, Miami, Milan, Montauban, Montélimar, Montpellier, Montréal, Moscou, Mulhouse, Munich
Nairobi, Namur, Nancy, Nanterre, Nantes, Naples, Narbonne, Nashville, Nevers, New Delhi, New York, Nice, Nîmes, Niort, Nouméa, Nuremberg
Obernai, Odessa, Orange, Orlando, Orléans, Orly, Osaka, Oslo, Ostende, Ottawa, Ouagadougou, Oxford, Oyonnax
Palerme, Paris, Pau, Pékin, Périgueux, Perpignan, Perth, Philadelphie, Phoenix, Pise, Poitiers, Porto, Prague, Pretoria, Privas, Provins
Quarouble, Québec, Quetigny, Quiberon, Quimper, Quimperlé, Quito
Rabat, Rambouillet, Reims, Rennes, Reykjavik, Riga, Rio de Janeiro, Riyad, Roanne, Rochefort, Rodez, Rome, Rotterdam, Roubaix, Rouen, Royan
Saint-Denis, Saint-Étienne, Saint-Malo, Saint-Tropez, Salzbourg, San Francisco, Santiago, São Paulo, Sarajevo, Saumur, Séoul, Sète, Séville, Shanghai, Sofia, Stockholm, Strasbourg, Stuttgart, Sydney
Taipei, Tallinn, Tanger, Tarbes, Téhéran, Tel Aviv, Tokyo, Toronto, Toulon, Toulouse, Tourcoing, Tours, Trieste, Tripoli, Troyes, Tulle, Tunis, Turin
Uckange, Ulm, Uppsala, Ussel, Utrecht, Uzès
Valence, Valenciennes, Vancouver, Vannes, Varsovie, Venise, Verdun, Vérone, Versailles, Vesoul, Vichy, Vienne, Vierzon, Villeurbanne, Vilnius
Washington, Wasquehal, Waterloo, Wattrelos, Wellington, Winnipeg, Wissembourg, Wuhan
Xertigny, Xi'an, Xiamen
Yamoussoukro, Yaoundé, Yokohama, York, Ypres, Yssingeaux, Yvetot
Zagreb, Zanzibar, Zaporijia, Zermatt, Zurich`,
'Animal': `
Abeille, Agneau, Aigle, Albatros, Alligator, Alouette, Alpaga, Anaconda, Anchois, Âne, Anguille, Antilope, Ara, Araignée, Autruche
Babouin, Baleine, Bar, Barracuda, Beagle, Belette, Bélier, Bélouga, Biche, Bison, Blaireau, Boa, Bœuf, Bouc, Bouledogue, Bouquetin, Brebis, Brochet, Buffle, Buse
Cachalot, Caille, Caméléon, Canard, Capybara, Carpe, Castor, Cerf, Chameau, Chat, Chauve-souris, Cheval, Chèvre, Chien, Chimpanzé, Chouette, Cigale, Cigogne, Coccinelle, Cochon, Colibri, Coq, Corbeau, Coyote, Crabe, Crapaud, Crocodile, Cygne
Daim, Dalmatien, Dauphin, Dinde, Dindon, Dingo, Dodo, Dorade, Doryphore, Dragon de Komodo, Dromadaire
Écrevisse, Écureuil, Élan, Éléphant, Émeu, Épagneul, Éperlan, Épervier, Espadon, Escargot, Esturgeon, Étalon, Étoile de mer, Étourneau
Faisan, Faon, Faucon, Fauvette, Fennec, Flamant rose, Flétan, Fouine, Fourmi, Fourmilier, Frelon, Furet
Gardon, Gazelle, Gecko, Geai, Gerbille, Gibbon, Girafe, Gnou, Goéland, Gorille, Grenouille, Grillon, Grive, Grizzli, Guépard, Guêpe
Hamster, Hanneton, Hareng, Hérisson, Hermine, Héron, Hibou, Hippocampe, Hippopotame, Hirondelle, Homard, Huître, Huppe, Husky, Hyène
Ibis, Iguane, Impala, Insecte, Isard
Jaguar, Jars, Jument
Kakapo, Kangourou, Kinkajou, Kiwi, Koala, Kookaburra, Krill
Labrador, Lama, Lamantin, Langouste, Lapin, Lémurien, Léopard, Lévrier, Lézard, Libellule, Lièvre, Limace, Lion, Loir, Lotte, Loup, Loutre, Lynx
Macaque, Mammouth, Manchot, Mangouste, Maquereau, Marmotte, Martre, Méduse, Merle, Mérou, Mésange, Mille-pattes, Moineau, Morse, Mouche, Mouette, Mouffette, Moustique, Mouton, Mulet, Mulot, Mygale
Naja, Nandou, Narval, Nasique, Numbat
Ocelot, Oie, Okapi, Opossum, Orang-outan, Orignal, Ornithorynque, Orque, Orvet, Otarie, Ouistiti, Ours, Oursin
Panda, Pangolin, Panthère, Paon, Papillon, Paresseux, Pélican, Perroquet, Perruche, Phacochère, Phoque, Pie, Pieuvre, Pigeon, Pingouin, Pintade, Piranha, Poisson, Poney, Porc-épic, Poule, Poulpe, Puce, Puma, Putois, Python
Quetzal, Quokka
Ragondin, Raie, Rainette, Rat, Raton laveur, Renard, Renne, Requin, Rhinocéros, Roitelet, Rossignol, Rouge-gorge, Rouget
Salamandre, Sanglier, Sangsue, Sardine, Saumon, Sauterelle, Scarabée, Scorpion, Serpent, Singe, Sole, Souris, Suricate
Tamanoir, Tapir, Tarentule, Tatou, Taupe, Taureau, Teckel, Termite, Thon, Tigre, Tortue, Toucan, Tourterelle, Triton, Truie, Truite
Unau, Urubu
Vache, Vautour, Veau, Ver de terre, Vipère, Vison, Vive
Wallaby, Wapiti, Wombat
Xérus
Yack, Yorkshire
Zèbre, Zébu, Zibeline`,
'Fruit ou légume': `
Abricot, Ail, Airelle, Amande, Ananas, Arbouse, Artichaut, Asperge, Aubergine, Avocat
Banane, Baie de goji, Bergamote, Betterave, Blette, Brocoli, Brugnon, Butternut
Carambole, Carotte, Cassis, Céleri, Cerise, Châtaigne, Chicorée, Chou, Chou de Bruxelles, Chou-fleur, Ciboulette, Citron, Citrouille, Clémentine, Coing, Concombre, Corossol, Courge, Courgette, Cranberry, Cresson
Datte, Daïkon, Durian
Échalote, Edamame, Endive, Épinard
Fenouil, Feijoa, Fève, Figue, Figue de Barbarie, Fraise, Framboise, Fruit de la passion, Fruit du dragon
Gingembre, Girolle, Gombo, Goyave, Grenade, Griotte, Groseille
Haricot vert, Haricot rouge
Igname
Jacquier, Jujube
Kaki, Kale, Kiwano, Kiwi, Kumquat
Laitue, Lentille, Lime, Litchi, Longane
Mâche, Maïs, Mandarine, Mangoustan, Mangue, Manioc, Melon, Mirabelle, Mûre, Myrtille
Navet, Nectarine, Nèfle, Noisette, Noix, Noix de coco
Oignon, Olive, Orange, Oseille
Pamplemousse, Panais, Papaye, Pastèque, Patate douce, Pâtisson, Pêche, Petit pois, Physalis, Piment, Pissenlit, Poire, Poireau, Poivron, Pomelo, Pomme, Pomme de terre, Potimarron, Potiron, Prune, Pruneau
Quetsche
Radis, Raifort, Raisin, Ramboutan, Reine-claude, Rhubarbe, Roquette, Rutabaga
Salade, Salsifis, Scarole, Soja, Sureau
Tamarin, Tangerine, Tomate, Topinambour, Truffe
Ugli
Vitelotte
Wasabi
Yuzu
Zucchini`,
'Métier': `
Accordeur, Acteur, Agent immobilier, Agriculteur, Ambulancier, Animateur, Apiculteur, Archéologue, Architecte, Archiviste, Arbitre, Artisan, Assistante sociale, Assureur, Astronaute, Astronome, Avocat
Bagagiste, Baby-sitter, Banquier, Barman, Berger, Bibliothécaire, Bijoutier, Biologiste, Boucher, Boulanger, Brocanteur, Brodeur, Bûcheron, Bureaucrate
Caissier, Cardiologue, Carreleur, Cascadeur, Chanteur, Charcutier, Charpentier, Chauffeur, Chercheur, Chimiste, Chirurgien, Coiffeur, Comédien, Commerçant, Comptable, Concierge, Cordonnier, Couturier, Cuisinier
Danseur, Décorateur, Déménageur, Dentiste, Dermatologue, Designer, Dessinateur, Détective, Développeur, Diététicien, Diplomate, Directeur, Docker, Documentaliste, Douanier, Dresseur
Ébéniste, Éboueur, Éclairagiste, Économiste, Écrivain, Éditeur, Éducateur, Électricien, Éleveur, Enseignant, Entraîneur, Ergothérapeute, Esthéticienne
Facteur, Fermier, Ferronnier, Fleuriste, Footballeur, Forain, Forgeron, Fossoyeur, Fromager
Garagiste, Garde forestier, Gardien, Gendarme, Géographe, Géologue, Géomètre, Glacier, Graphiste, Greffier, Guide touristique, Gynécologue
Historien, Horloger, Horticulteur, Hôtelier, Hôtesse de l'air, Huissier, Humoriste
Illustrateur, Imprimeur, Infirmier, Informaticien, Infographiste, Ingénieur, Inspecteur, Instituteur, Interprète
Jardinier, Joaillier, Jockey, Jongleur, Journaliste, Juge, Juriste
Karatéka, Kinésithérapeute, Kiosquier
Laborantin, Laveur de vitres, Libraire, Linguiste, Livreur, Logisticien, Luthier
Maçon, Magicien, Magistrat, Maire, Maître-nageur, Mannequin, Maquilleur, Maraîcher, Marin, Masseur, Mathématicien, Mécanicien, Médecin, Menuisier, Météorologue, Militaire, Mineur, Musicien
Navigateur, Négociant, Neurologue, Notaire, Nourrice, Nutritionniste
Océanographe, Œnologue, Officier, Oncologue, Ophtalmologue, Opticien, Orfèvre, Orthodontiste, Orthophoniste, Ostéopathe, Ostréiculteur, Ouvrier
Pâtissier, Paysagiste, Pêcheur, Pédiatre, Peintre, Pharmacien, Philosophe, Photographe, Pilote, Plombier, Podologue, Policier, Pompier, Postier, Potier, Présentateur, Procureur, Professeur, Psychologue, Puériculteur
Qualiticien, Quincaillier
Radiologue, Ramoneur, Réalisateur, Réceptionniste, Rédacteur, Relieur, Reporter, Restaurateur, Romancier, Routier
Sage-femme, Scénariste, Sculpteur, Secrétaire, Sénateur, Serrurier, Serveur, Sociologue, Soldat, Sommelier, Soudeur, Souffleur de verre, Standardiste, Styliste, Surveillant
Tailleur, Tapissier, Tatoueur, Taxidermiste, Technicien, Télévendeur, Toiletteur, Topographe, Torréfacteur, Tourneur, Trader, Traducteur, Traiteur
Urbaniste, Urgentiste, Urologue, Usineur
Vendeur, Verrier, Vétérinaire, Vigile, Vigneron, Viticulteur, Vitrier, Voiturier, Volcanologue
Webdesigner, Webmaster
Xylographe, Xylophoniste
Youtubeur
Zingueur, Zoologiste, Zoologue`,
'Objet': `
Affiche, Agenda, Agrafeuse, Aiguille, Aimant, Allumette, Ampoule, Ancre, Anneau, Antenne, Appareil photo, Aquarium, Armoire, Arrosoir, Aspirateur, Assiette
Bague, Baignoire, Balai, Balance, Ballon, Bassine, Batterie, Bavoir, Béquille, Bibliothèque, Boîte, Bol, Bougie, Bouilloire, Boulon, Boussole, Bouteille, Bracelet, Briquet, Brosse, Bureau
Cadenas, Cadre, Cafetière, Cahier, Caisse, Calculatrice, Canapé, Canif, Carafe, Carte, Casque, Casserole, Ceinture, Chaise, Chandelier, Chapeau, Chaussure, Ciseaux, Clavier, Clé, Clou, Collier, Commode, Compas, Couteau, Crayon, Cuillère
Dé, Dé à coudre, Décapsuleur, Déguisement, Dentier, Dentifrice, Déodorant, Diadème, Dictionnaire, Disque, Dominos, Douche, Drap, Drapeau, Drone
Écharpe, Échelle, Écouteurs, Écran, Écrou, Élastique, Enceinte, Enclume, Enveloppe, Éponge, Épingle, Équerre, Étagère, Étiquette, Étui, Éventail, Extincteur
Fauteuil, Fer à repasser, Feuille, Feutre, Ficelle, Fil, Filet, Flacon, Flèche, Flûte, Foulard, Four, Fourchette, Frigo, Fronde, Fusil
Gant, Gilet, Glacière, Globe, Gobelet, Gomme, Gouache, Gourde, Gourmette, Grelot, Grille-pain, Guirlande, Guitare
Hache, Hachoir, Haltère, Hamac, Hameçon, Harmonica, Harpe, Haut-parleur, Hélice, Horloge, Housse, Hublot
Icône, Imperméable, Imprimante, Instrument, Interphone, Interrupteur
Jante, Jarre, Javelot, Jean, Jerrican, Jeton, Jeu de cartes, Joystick, Jumelles, Jupe
Kaléidoscope, Karaoké, Kayak, Képi, Kimono, Kit, Klaxon
Lacet, Laisse, Lampadaire, Lampe, Lance, Lanterne, Lave-linge, Lavabo, Lime, Lit, Livre, Loupe, Luge, Lunettes, Lustre
Machine à laver, Manette, Manteau, Marmite, Marteau, Masque, Matelas, Médaille, Micro, Micro-ondes, Miroir, Mixeur, Montre, Moto, Mouchoir, Moule, Moulin à café, Mug
Nappe, Navette, Niche, Nœud papillon, Notice, Nounours
Oreiller, Ordinateur, Orgue, Ouvre-boîte, Ouvre-bouteille
Panier, Papier, Parapluie, Parasol, Passoire, Peigne, Peinture, Pelle, Pendule, Perceuse, Pile, Pinceau, Pince, Pipe, Plante, Plateau, Poêle, Porte-clés, Portefeuille, Poubelle, Poupée, Punaise, Puzzle
Quad, Quille, Quenouille
Radiateur, Radio, Rallonge, Râpe, Raquette, Rasoir, Râteau, Réfrigérateur, Règle, Réveil, Rideau, Robinet, Robot, Roue, Rouleau, Ruban
Sablier, Sac, Saladier, Savon, Scie, Seau, Sécateur, Serrure, Serviette, Sifflet, Skateboard, Souris, Stylo, Surligneur
Tabouret, Tablette, Tableau, Tambour, Tapis, Tasse, Téléphone, Télescope, Télévision, Tente, Théière, Thermomètre, Tire-bouchon, Tiroir, Tondeuse, Torche, Tournevis, Trombone, Trottinette, Trousse
Uniforme, Urne, Ustensile
Vaisselle, Valise, Vase, Veilleuse, Vélo, Ventilateur, Verre, Veste, Violon, Vis, Volant
Wagon, Walkman, Webcam, Wok
Xylophone
Yacht, Yaourtière, Yo-yo
Zapette, Zip`,
'Marque': `
Acer, Adidas, Adobe, Airbnb, Airbus, Aldi, Alfa Romeo, Allianz, Amazon, American Express, Apple, Ariel, Asics, Asus, Atari, Auchan, Audi, Axa
Babybel, Balenciaga, Barbie, Barilla, BIC, Birkenstock, Blédina, BMW, Boeing, Bonduelle, Bosch, Bose, Boulanger, Bouygues, Brandt, Bugatti, Burberry, Burger King
Cacharel, Calvin Klein, Canon, Carrefour, Cartier, Casio, Castorama, Celio, Chanel, Chevrolet, Citroën, Coca-Cola, Colgate, Converse, Crocs
Dacia, Damart, Danette, Danone, Darty, Decathlon, Delacre, Dell, Deezer, Delonghi, Dior, Disney, Dolce & Gabbana, Doritos, Dove, Dunlop, Durex, Dyson
Eastpak, EasyJet, eBay, EDF, Elle & Vire, Engie, Epson, Ericsson, Esprit, Etam, Evian
Facebook, Fanta, Fendi, Ferrari, Ferrero, Fiat, Fila, Fisher-Price, Fnac, Ford, Franprix, Fujifilm
Galeries Lafayette, Garmin, Garnier, Gap, Gifi, Gillette, Givenchy, Google, GoPro, Gucci, Guerlain, Guess
H&M, Häagen-Dazs, Haribo, Harley-Davidson, Hasbro, Heineken, Heinz, Hermès, Hollister, Honda, Hoover, HP, Huawei, Hugo Boss, Hyundai
IBM, Ibis, Ikea, Indesit, Innocent, Instagram, Intel, Interflora, Intermarché, Isuzu
Jaguar, JBL, Jeep, Jennyfer, Jules, Justin Bridou
Kärcher, Kawasaki, Kellogg's, Kenwood, Kenzo, KFC, Kia, Kiabi, Kinder, Kindle, Kiri, KitKat, Kleenex, Knorr, Kodak
Lacoste, Lamborghini, Lancôme, Land Rover, Leclerc, Lego, Lenovo, Leroy Merlin, Levi's, Lexus, LG, Lidl, Lindt, Lipton, Logitech, Longchamp, L'Oréal, Lotus, Louis Vuitton, LU
Maggi, Maille, Mango, Marvel, Maserati, Mastercard, Mattel, Mazda, McDonald's, Mercedes, Michelin, Microsoft, Miele, Milka, Monoprix, Motorola, Moulinex
Nescafé, Nespresso, Nesquik, Nestlé, Netflix, New Balance, Nike, Nikon, Nintendo, Nissan, Nivea, Nokia, Nutella
Oasis, Oakley, Omega, Opel, Oral-B, Orange, Orangina, Oreo, Orlane
Panasonic, Pampers, Panzani, Paypal, Pepsi, Perrier, Petit Bateau, Peugeot, Philips, Picard, Playmobil, PlayStation, Porsche, Prada, Primark, Pringles, Puma
Quechua, Quick, Quiksilver
Ralph Lauren, Ray-Ban, Red Bull, Reebok, Renault, Ricard, Rolex, Rolls-Royce, Rossignol, Rowenta, Royal Canin, Ryanair
Samsonite, Samsung, Seat, Seiko, Sephora, SFR, Shell, Siemens, Skoda, Snapchat, Snickers, Sony, Spotify, Sprite, Starbucks, Subaru, Subway, Suzuki, Swarovski, Swatch
Tefal, Tesla, TikTok, Timberland, Tissot, Toblerone, Tommy Hilfiger, Total, Toyota, Tropicana, Tupperware, Twix
Uber, Ubisoft, Uncle Ben's, Under Armour, Unilever, Uniqlo, UPS
Valentino, Vans, Veja, Versace, Vichy, Vinted, Visa, Vittel, Volkswagen, Volvo, Volvic
Walmart, WhatsApp, Whirlpool, Whiskas, Wikipédia, Wilkinson, Wilson, Wrangler
Xbox, Xerox, Xiaomi
Yahoo, Yamaha, Yoplait, YouTube, Yves Rocher, Yves Saint Laurent
Zadig & Voltaire, Zalando, Zara, Zippo, Zoom`,
};
