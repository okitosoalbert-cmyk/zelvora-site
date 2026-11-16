# Zelvora Enterprise : audit commercial et validation des prix

**Date :** 16 novembre 2026
**Périmètre :** site en ligne `zelvora-enterprise.netlify.app`, fichiers du projet (`index.html`, `merci.html`, `demos/`, `netlify.toml`, `README.md`), compte Netlify (lecture seule), 18 concurrents au Canada, en Europe et en Afrique.
**Documents liés :**
- `Zelvora_Competitor_Research.md` : concurrents, prix publiés et sources.
- `Zelvora_Recommended_Packages.md` : forfaits proposés en détail.
- `Zelvora_30_Day_Validation_Plan.md` : tests avec de vrais prospects.
- `Zelvora_Modele_Financier.xlsx` : modèle modifiable (heures, coûts, marges, scénarios).

**Ce que je n'ai pas fait :** aucune modification du site, aucun changement de prix, aucun achat, aucune nouvelle promesse faite à un client.

### Comment lire ce rapport

| Étiquette | Sens |
|---|---|
| **VÉRIFIÉ** | Lu sur le site de Zelvora, dans le projet, sur Netlify ou sur la page d'un concurrent, avec la source |
| **HYPOTHÈSE** | Estimation de travail (heures, volumes, certains frais). À remplacer par vos chiffres réels |
| **RECOMMANDATION** | Ma proposition. Rien n'est appliqué sans votre accord |

Zelvora n'a pas encore d'historique de projets clients visible. Les heures de production et les marges sont donc des **scénarios**, pas des mesures.

---

## A. Résumé

**Réponse courte à la question finale :** l'offre est **crédible et bien présentée**, et elle est **compétitive** sur le prix au Canada (milieu de marché), en Europe (bas de marché) et en Afrique (au-dessus des freelances locaux). En revanche, **avec les prix actuels, elle n'est probablement pas rentable de façon durable**, et le site **ne donne pas encore assez de raisons de faire confiance** à un studio qu'on ne connaît pas. Ce n'est pas un problème de concept, c'est un problème de **calibrage** et de **preuves**. Les deux se corrigent.

Les 8 constats les plus importants :

1. **Gain horaire trop bas (HYPOTHÈSE).** Avec une méthode de travail au cas par cas, le modèle estime un gain net d'environ **41 $/h pour Départ, 30 $/h pour Essentiel et 29 $/h pour Croissance**. C'est sous le taux de 50 $/h affiché pour le travail hors forfait, et bien sous le marché freelance québécois (65 à 110 $/h selon [DKITWEB](https://dkitweb.ca/blog/cout-site-web-quebec/)).
2. **Les prix actuels exigent un volume intenable.** Pour atteindre environ 37 000 $ de résultat avant impôt, il faudrait livrer **26 projets par an**, soit environ **112 % du temps de production disponible** d'une personne seule (onglet `Scénarios`).
3. **Départ est mal placé.** À 750 $ pour **une** page, c'est l'offre d'une page la plus chère du marché canadien relevé (399 $ et 500 $), et elle coûte plus que trois offres de **5 pages** (500 $, 599 $, 599 $). Croissance, à l'inverse, est sous-évaluée : la rédaction est incluse pour le même prix qu'un concurrent qui ne l'annonce pas (IntelTek, 2 497 $).
4. **Zelvora est bon marché en Europe.** Ses 500 €, 1 000 € et 1 700 € sont sous les prix d'entrée de Mathieu Mari (1 000 € HT), Adekoite (1 500 € HT) et Netio (2 000 € HT), et loin de la médiane française de 3 500 € ([La Fabrique du Net](https://www.lafabriquedunet.fr/creation-site-vitrine/articles/tarifs-moyens-creation-site-wordpress/)).
5. **Trois promesses ouvertes créent un risque :** l'entretien à 75 $/mois avec des « petites modifications chaque mois » **sans limite**, une **maquette gratuite avant engagement**, et des **séries de modifications** jamais définies.
6. **Risque technique sur l'hébergement (VÉRIFIÉ).** Le site est sur le plan gratuit de Netlify (300 crédits par mois pour tout le compte, 15 crédits par mise en production). Si un projet dépasse la limite, **tous les projets du compte sont mis en pause** ([netlify.com/pricing](https://www.netlify.com/pricing/)). Héberger des sites clients sur ce compte mettrait tous les clients à risque en même temps.
7. **Les signaux de confiance manquent (VÉRIFIÉ).** Aucun nom de personne, aucune photo, aucun courriel ni téléphone, aucune adresse, aucune politique de confidentialité, aucune condition générale, aucun projet client réel. Le badge **« Le plus choisi »** n'est pas vérifiable sans historique de ventes.
8. **Aucune donnée de conversion pour l'instant (VÉRIFIÉ).** Le formulaire `devis` existe depuis le 14 novembre 2026 et a reçu **1 envoi**. On ne peut rien conclure sur ce que les clients sont prêts à payer : il faut le tester (section H).

**Recommandation centrale :** stratégie **« prix équilibré »**. On garde les trois forfaits, on précise ce qu'ils contiennent, on monte les prix de façon mesurée (950 $, 1 950 $, dès 3 400 $), on plafonne l'entretien et on passe le taux horaire à 75 $. Tout cela **seulement après** le test de 30 jours. En parallèle, on ajoute des preuves de confiance réelles, sans rien inventer.

---

## B. L'offre actuelle de Zelvora

Source : `index.html` (lignes 591 à 911 et objet `prices` ligne 974), identique au site en ligne lu le 16 novembre 2026. Le déploiement Netlify en production est à l'état « ready ».

### B.1 Ce qui est vendu aujourd'hui (VÉRIFIÉ)

| Élément | Ce que dit le site |
|---|---|
| **Services annoncés** | Site vitrine sur mesure ; référencement Google (titres, descriptions, vitesse, fiche Google Business) ; rédaction des textes en français ou en anglais ; hébergement et entretien |
| **Forfaits** | Départ 750 $ ; Essentiel 1 500 $ ; Croissance à partir de 2 500 $ ; paiement unique |
| **Abonnement** | Entretien mensuel 75 $/mois : « hébergement, sécurité, mises à jour et petites modifications chaque mois. Annulable en tout temps. » |
| **Autres prix** | Travail hors forfait : 50 $/h. Domaine : « environ 15 à 35 $ par an », réservé au nom du client |
| **Devises** | CAD (par défaut), USD (550, 1 100, 1 850, 55/mois, 40/h), EUR (500, 1 000, 1 700, 50/mois, 35/h) |
| **Paiement** | 50 % au début, 50 % à la mise en ligne. Prix hors taxes. Moyen de paiement non précisé |
| **Délais** | Départ 1 à 2 semaines ; Essentiel 2 à 3 semaines ; Croissance 3 à 4 semaines ; « 2 à 3 semaines pour la plupart des sites » |
| **Révisions** | Départ : 1 série de modifications ; Essentiel et Croissance : 2 séries |
| **Hébergement et domaine** | Domaine au nom du client. Hébergement : mentionné seulement dans l'entretien |
| **Soutien** | « On vous montre comment l'utiliser et on reste disponible » ; entretien optionnel |
| **Processus de vente** | Formulaire → réponse sous 24 h ouvrables « avec une première idée de prix » → appel gratuit de 20 minutes → **maquette et devis à prix fixe sous 3 jours, sans engagement** → construction → mise en ligne |
| **Propriété** | « À la fin du projet, le site et son contenu sont à vous. » |
| **Portfolio** | 3 démos (restaurant, salon, rénovation), signalées comme fictives à 5 endroits sur la page d'accueil et sur chaque démo |

### B.2 Tableau d'audit

| Service | Prix actuel | Ce qui est inclus (selon le site) | Problèmes possibles | Recommandation |
|---|---|---|---|---|
| **Départ** | 750 $ (550 $ US, 500 €) | 1 page adaptée au mobile ; présentation, services, coordonnées ; formulaire ; 1 série de modifications ; 1 à 2 semaines | Le plus cher des sites d'une page relevés au Canada (Surrey 399 $, Eagle Rock 500 $) ; gain estimé ≈ 41 $/h ; textes : qui les écrit ? (non précisé) ; référencement de base non mentionné | Porter à **950 $** après test, préciser « textes fournis par le client », ajouter les bases du référencement et le bouton d'appel ou WhatsApp |
| **Essentiel** | 1 500 $ (1 100 $ US, 1 000 €) | 3 à 5 pages ; référencement de base ; formulaire et bouton d'appel ; réseaux sociaux ; 2 séries ; 2 à 3 semaines | Gain estimé ≈ 30 $/h ; « 3 à 5 pages » laisse le client choisir 5 ; badge « Le plus choisi » non vérifiable ; Google Business absent alors que c'est le levier principal d'un commerce local | **1 950 $**, « jusqu'à 5 pages », ajouter la fiche Google Business et 30 jours de soutien, retirer le badge ou le remplacer par « Recommandé » |
| **Croissance** | dès 2 500 $ (1 850 $ US, 1 700 €) | 5 à 8 pages ; rédaction incluse ; référencement avancé et fiche Google ; bilingue en option ; 2 séries ; 3 à 4 semaines | Rédaction de 8 pages comprise (environ 12 à 14 h) ; gain estimé ≈ 29 $/h ; « référencement avancé » non défini ; option bilingue sans prix ; « à partir de » sans dire ce qui fait monter le prix | **Dès 3 400 $**, définir le référencement, fixer le prix de la version anglaise (+900 $), lister ce qui fait passer en sur-mesure |
| **Entretien mensuel** | 75 $/mois (55 $ US, 50 €) | Hébergement, sécurité, mises à jour, petites modifications **chaque mois**, sans engagement | Aucune limite d'heures ; « mises à jour de sécurité » peu concrètes pour un site statique ; si Zelvora héberge les clients sur le plan gratuit Netlify, risque de suspension générale | Garder 75 $, **plafonner à 1 h par mois**, héberger sur un compte payant, dire ce que couvrent concrètement « sécurité » et « mises à jour » |
| **Travail hors forfait** | 50 $/h (40 $ US, 35 €) | Tout ce qui sort du forfait | Sous le marché (65 à 110 $/h au Québec, 60 €/h chez Netio) ; plus bas que le gain visé | **75 $/h** |
| **Maquette avant signature** | Gratuite, sous 3 jours | Maquette et devis « aucun engagement » | Travail non payé à chaque prospect qui ne signe pas (estimé de 2 à 4 h) | Remplacer par une **direction visuelle courte** (planche d'inspiration et croquis du haut de page, 30 à 60 min) ; maquette complète après l'acompte |
| **Rédaction des textes** (service affiché) | Incluse dans Croissance seulement | « On rédige des textes simples et convaincants » | La section Services la présente comme un service général. Un client de Départ peut croire qu'elle est incluse | Écrire « incluse dans Croissance, en option ailleurs » |
| **Référencement et fiche Google** (service affiché) | Partiellement inclus selon le forfait | « Titres, descriptions, vitesse, et fiche Google Business » | La fiche Google n'est incluse que dans Croissance, mais la section Services la promet sans condition | Inclure la fiche dès Essentiel et le dire clairement |
| **Hébergement** (service affiché) | Seulement via l'entretien | « Votre site reste en ligne, sécurisé et à jour » | **Non précisé :** où est hébergé le site d'un client sans entretien ? Qui paie ? | Écrire noir sur blanc : sans entretien, hébergement sur un compte au nom du client (gratuit) ; avec entretien, hébergement par Zelvora |
| **Domaine** | À la charge du client (≈ 15 à 35 $/an) | Zelvora aide à le choisir et à le réserver au nom du client | Bon point. Le prix d'un .ca est de 21,99 $ au renouvellement chez GoDaddy (vérifié le 16-11-2026), dans la fourchette annoncée | Garder |

### B.3 Incohérences et promesses à risque (VÉRIFIÉ dans le code)

1. **Délais contradictoires.** L'étape « On construit » annonce 1 à 3 semaines (ligne 845), alors que Croissance prend 3 à 4 semaines (ligne 819). Le site ne dit pas quand le délai commence (dès la signature ? quand le contenu est reçu ?).
2. **« Est-ce que je pourrai modifier mon site moi-même ? Oui, pour les changements simples »** (ligne 873). Les démos sont en HTML et CSS, sans outil de gestion de contenu. Si les sites clients sont faits de la même façon, un client ne pourra pas changer un texte sans connaissances techniques. La promesse risque de ne pas être tenue.
3. **Badge « Le plus choisi »** (ligne 792) : sans historique de ventes, l'affirmation n'est pas vérifiable. C'est un problème de crédibilité et, potentiellement, de publicité trompeuse.
4. **Les démos montrent des fonctions qu'aucun forfait ne promet.** « Réservation » (Chez Marguerite), « Choisissez votre service et votre heure en ligne » (Studio Noa), « Demande d'estimation » (Belair). Un client qui choisit Départ après avoir vu la démo du restaurant peut s'attendre à un système de réservation.
5. **Un domaine fictif appartient à quelqu'un.** La maquette du héros et les démos affichent `chezmarguerite.ca`. Ce domaine est **déjà enregistré** par un tiers (vérification GoDaddy du 16-11-2026). `studionoa.ca` et `renovationsbelair.ca` sont libres. Afficher le domaine réel d'un tiers dans une démo fictive peut prêter à confusion.
6. **La démo Rénovations Belair** affiche « Entrepreneur licencié et assuré » et « Travaux garantis deux ans ». La page est bien signalée comme fictive (bandeau et pied de page), donc c'est acceptable, mais à surveiller si elle est partagée sans contexte.
7. **Données structurées** (`areaServed`, ligne 44) : CA, US, FR, BE, CH. Aucun pays africain, alors que l'Afrique est un marché visé. `og:locale` est `fr_CA` et le site n'existe qu'en français, alors qu'il promet un service en anglais.
8. **« Prix hors taxes »** sans dire quelles taxes s'appliquent. À 42 700 $ de revenu ou plus (tous les scénarios du modèle), Zelvora dépasserait le seuil de petit fournisseur de 30 000 $. Selon des sources fiscales secondaires ([Barrett Tax Law](https://www.barretttaxlaw.com/blog/gsthst-small-supplier), [TaxTips](https://www.taxtips.ca/gst/gst-hst-taxable-and-exempt-goods-and-services.htm)), les ventes à l'exportation détaxées comptent dans ce seuil. **À confirmer avec un comptable** et sur canada.ca.
9. **Aucune politique de confidentialité, alors que le formulaire collecte nom, courriel, entreprise, pays et message.** Si Zelvora exerce au Québec (les démos se passent à Montréal et à Laval, mais le site ne le confirme pas), la Loi 25 exige une politique de confidentialité publiée et les coordonnées du responsable de la protection des renseignements personnels ([Usercentrics](https://usercentrics.com/fr/knowledge-hub/fr-ca-politique-de-confidentialite-loi-25/), [FCEI](https://www.cfib-fcei.ca/fr/ressources/loi-25-questions-frequentes) ; texte officiel à vérifier auprès de la Commission d'accès à l'information).

---

## C. Comparaison avec les concurrents (résumé)

18 prestataires réels, tous avec un prix publié sur leur propre page (détails et liens dans `Zelvora_Competitor_Research.md`).

| Région | Prestataires | Prix d'entrée relevés | Offre d'environ 5 pages | Où se place Zelvora |
|---|---|---|---|---|
| **Canada** | Surrey Web Designer, Eagle Rock, Cressoft, MarketingFlow, IntelTek, Radiko, Canada Web Pro | 399 $ à 1 800 $ | 500 $ à 2 900 $ ; médiane québécoise 2 800 $ (DKITWEB) | Départ : cher pour 1 page. Essentiel : milieu de marché. Croissance : bas pour ce qui est inclus |
| **Europe** | Netio, Mathieu Mari, Adekoite, ClickForest, Simplébo (abonnement) | 400 € + 60 €/mois (abonnement) ; 1 000 € à 3 995 € (paiement unique) | 1 000 € à 2 000 € HT ; médiane vitrine 3 500 € | **Bas de marché** : 500 €, 1 000 €, 1 700 € |
| **Afrique** | dakar.dev, El Hadji Dieng, Velch Digital, Sabma Digital, Pixl Studio, Achi Systems (Kenya) | 90 000 à 800 000 FCFA ; 25 000 KES | 150 000 à 800 000 FCFA | **Au-dessus** des freelances et de la plupart des agences ; **sous** l'agence premium (Pixl, 800 000 FCFA) |

Ce que fait la concurrence et que Zelvora ne fait pas encore :
- **Hébergement gratuit** sans abonnement (Eagle Rock) ou la 1re année (MarketingFlow, Velch, Pixl).
- **Références visibles** : « 48 projets livrés » (IntelTek), « plus de 200 projets » (Adekoite).
- **Révisions généreuses et cadrées** : 3 séries à chaque étape chez IntelTek.
- **Paiement étalé ou mensuel** (Mathieu Mari : 290 € HT puis 59 € HT/mois) et **Mobile Money** en Afrique.
- **Entretien plafonné et moins cher** : 50 $/mois pour environ 1 h (Eagle Rock).

Ce que Zelvora fait mieux ou différemment :
- Trois devises sur la même page, en français, pour trois continents. Je n'ai trouvé aucun concurrent qui le fasse.
- Une présentation soignée et des démos interactives de bonne qualité, avec une transparence exemplaire sur leur nature fictive.
- Une promesse de propriété claire (site et domaine au client), là où le marché québécois connaît des abus documentés (Radiko).

---

## D. Analyse des prix

### D.1 Position actuelle et prix proposés

| Forfait | Actuel CAD | Position au Canada | Position en Europe (EUR) | Position en Afrique (EUR → FCFA) | Proposé CAD | Proposé EUR |
|---|---|---|---|---|---|---|
| Départ | 750 $ | Haut pour 1 page | Bas (500 €) | 500 € ≈ 328 000 FCFA : au-dessus des vitrines locales | **950 $** | 600 € |
| Essentiel | 1 500 $ | Milieu | Très bas (1 000 €) | ≈ 656 000 FCFA : haut | **1 950 $** | 1 250 € |
| Croissance | dès 2 500 $ | Bas pour le contenu | Bas (1 700 €) | ≈ 1 115 000 FCFA : premium | **dès 3 400 $** | 2 150 € |
| Entretien | 75 $/mois | Milieu (50 à 100 $) | Milieu (40 à 60 €) | ≈ 33 000 FCFA : dans la fourchette (15 000 à 75 000) | **75 $ plafonné à 1 h** | 50 € |
| Heure hors forfait | 50 $ | Bas | Bas (35 €) | n/a | **75 $** | 50 € |

### D.2 Les trois stratégies

Résultats du modèle (onglet `Scénarios`). **Les volumes de ventes sont des hypothèses non validées.**

| | 1. Accessible (prix actuels) | 2. Équilibrée (recommandée) | 3. Haut de gamme |
|---|---|---|---|
| Prix | 750 $ / 1 500 $ / 2 500 $ | 950 $ / 1 950 $ / 3 400 $ | 3 000 $ / 5 000 $ / 8 000 $ |
| Projets par an (hypothèse) | 26 | 20 | 11 |
| Abonnés à l'entretien | 8 (sans plafond) | 10 (plafond 1 h) | 8 à 120 $/mois |
| Revenu total | 42 700 $ | 47 800 $ | 62 520 $ |
| Résultat avant impôt | ≈ 37 000 $ | ≈ 41 900 $ | ≈ 56 000 $ |
| Heures de production | ≈ 1 134 h | ≈ 717 h | ≈ 746 h |
| Occupation de la capacité (1 012 h/an) | **112 % : intenable** | 71 % | 74 % |
| Gain horaire net | ≈ 33 $/h | ≈ 58 $/h | ≈ 75 $/h |
| Client visé | Clients A, sensibles au prix | Clients A et B, entrée possible pour C | Clients C uniquement |
| Avantages | Facile à vendre ; prix d'entrée bas | Rentabilité correcte ; reste accessible ; garde de la marge pour monter | Meilleur gain horaire ; moins de clients à gérer |
| Risques | Épuisement ; impossible de tout livrer seul ; concurrence frontale avec des offres à 399 $ à 599 $ ; image « pas cher » en Europe | Un peu moins de ventes chez les clients A ; doit être justifié par un contenu plus clair | **Sans références réelles, le taux de conversion risque d'être très faible** ; contredit la promesse « accessible aux entrepreneurs qui démarrent » |
| Position | Concurrent des offres à bas prix (Surrey, MarketingFlow) | Comme IntelTek ou Eagle Rock au Canada, sous les freelances français | Comme une agence boutique (4 000 à 9 000 $ selon DKITWEB) |

**Pourquoi l'équilibrée et pas la haut de gamme ?** Un prix premium se justifie par des preuves : des projets livrés, des résultats mesurés, des avis réels. Zelvora n'en a pas encore. La stratégie haut de gamme est une **cible pour la 2e année**, une fois que 3 à 5 vrais projets peuvent être montrés.

**Pourquoi pas baisser les prix ?** La stratégie accessible demande plus d'heures qu'une personne n'en a, pour un gain horaire inférieur au taux affiché de 50 $/h. Baisser encore aggraverait le problème.

### D.3 Ce que les comparaisons ne prouvent pas

Les prix des concurrents montrent ce qui **existe**, pas ce que **vos** clients sont prêts à payer à **Zelvora**. Il reste à tester :
- le prix à partir duquel chaque profil (A, B, C) décroche ;
- l'effet du manque de références sur le prix accepté ;
- la réaction de l'Afrique et de l'Europe à une même grille en euros ;
- si afficher les prix attire des demandes qualifiées ou des demandes hors budget.

---

## E. Forfaits recommandés

Le détail complet (inclus, exclus, délais, options, règles) se trouve dans `Zelvora_Recommended_Packages.md`. En résumé :

| | Départ | Essentiel | Croissance | Entretien |
|---|---|---|---|---|
| Prix proposé | 950 $ | 1 950 $ | dès 3 400 $ | 75 $/mois |
| Pages | 1 longue (6 sections) | jusqu'à 5 | jusqu'à 8 | — |
| Textes | Fournis par le client, mis en forme | Fournis, corrigés | **Rédigés par Zelvora** | 1 h de modifications par mois |
| Google Business | — | **Inclus** | Inclus et optimisé | — |
| Référencement | Bases | Bases sur chaque page et Search Console | Mots-clés sur 8 pages au maximum | — |
| Révisions | 1 série | 2 séries | 2 séries, plus 1 sur les textes | — |
| Soutien après la mise en ligne | Formation de 15 min | 30 jours | 30 jours | Continu |
| Délai, à partir du contenu et de l'acompte | 1 à 2 semaines | 2 à 3 semaines | 3 à 5 semaines | — |
| Exclus | Rédaction, réservation, paiement, anglais | Rédaction complète, réservation, paiement | E-commerce sur mesure, espace client, photo, logo | Nouvelles pages, référencement mensuel |

Trois forfaits suffisent. Un forfait Premium publié serait prématuré : le sur-mesure reste **sur devis**.

---

## F. Rentabilité

### F.1 Coûts : ce qui est vérifié et ce qui est supposé

| Poste | Montant | Statut |
|---|---|---|
| Frais Stripe Canada | 2,9 % + 0,30 $ (carte canadienne) ; 3,7 % + 0,30 $ (carte étrangère) ; +2 % si conversion de devise | VÉRIFIÉ (divulgation Stripe Canada et Xero, voir `Zelvora_Competitor_Research.md`) |
| Taux moyen pondéré si 40 % des clients paient de l'étranger | ≈ 4,0 % | Calculé, avec une HYPOTHÈSE sur la part étrangère |
| Netlify Personal / Pro | 9 $ US / 20 $ US par mois (≈ 12,80 $ / 28,50 $ CA) | VÉRIFIÉ |
| Netlify gratuit | 0 $, 300 crédits/mois pour tout le compte, pause de tous les projets en cas de dépassement | VÉRIFIÉ |
| Domaine .ca | 21,99 $ CA au renouvellement (GoDaddy) | VÉRIFIÉ |
| Courriel, logiciels, comptabilité, assurance, marketing, téléphone, divers | ≈ 3 445 $ par an | HYPOTHÈSES (aucun prix vérifié) |
| **Total des frais fixes annuels** | **≈ 3 600 $** | Surtout des hypothèses |
| Capacité de production | 40 h × 46 semaines × 55 % = **1 012 h par an** | HYPOTHÈSE |

### F.2 Gain horaire par forfait (onglet `Forfaits`, avec 15 % d'imprévus)

| | Prix | Heures (avec imprévus) | Marge brute | Résultat après frais fixes | **Gain horaire net** | Prix pour atteindre 60 $/h |
|---|---|---|---|---|---|---|
| Départ actuel | 750 $ | 16,1 h | 719 $ (96 %) | 662 $ | **≈ 41 $/h** | ≈ 1 067 $ |
| Essentiel actuel | 1 500 $ | 42,6 h | 1 439 $ (96 %) | 1 288 $ | **≈ 30 $/h** | ≈ 2 818 $ |
| Croissance actuel | 2 500 $ | 73,6 h | 2 399 $ (96 %) | 2 137 $ | **≈ 29 $/h** | ≈ 4 874 $ |
| Départ proposé | 950 $ | 12,9 h | 911 $ | 865 $ | **≈ 67 $/h** | ≈ 857 $ |
| Essentiel proposé | 1 950 $ | 31,6 h | 1 871 $ | 1 759 $ | **≈ 56 $/h** | ≈ 2 095 $ |
| Croissance proposé | 3 400 $ | 55,2 h | 3 263 $ | 3 066 $ | **≈ 56 $/h** | ≈ 3 656 $ |

À retenir :
- **La marge brute de 96 % ne veut pas dire « très rentable ».** Les coûts directs sont faibles, mais le vrai coût est **votre temps**. C'est le gain horaire qui compte.
- **La moitié de l'amélioration vient de la méthode, pas du prix.** Le modèle suppose que les heures baissent de 20 à 26 % grâce à un questionnaire de départ, une bibliothèque de sections réutilisables, une maquette après l'acompte et des modifications regroupées. Sans ces changements, une hausse de prix seule ne suffit pas.
- Essentiel et Croissance proposés restent **un peu sous** l'objectif de 60 $/h (≈ 56 $/h). C'est un choix volontaire tant que Zelvora n'a pas de références. La variante haute (2 150 $, 3 650 $) atteint l'objectif : elle est prévue dans le plan de test.

### F.3 Entretien (onglet `Entretien`)

| | Sans plafond (actuel) | Plafond 1 h (proposé) |
|---|---|---|
| Heures par client et par mois (hypothèse) | 1,5 h + 0,25 h | 0,6 h + 0,25 h |
| Marge mensuelle par client | ≈ 69 $ | ≈ 69 $ |
| Gain horaire | **≈ 39 $/h** | **≈ 81 $/h** |

L'entretien peut devenir la partie la plus rentable et la plus stable de Zelvora (revenu récurrent), **à condition** d'être plafonné.

### F.4 Durabilité

- Les chiffres sont **avant impôt et avant cotisations** (RRQ/RPC). Ce qui reste réellement est plus bas.
- Un studio d'une personne n'a pas de marge pour la maladie, les creux de ventes ou la formation. Le modèle garde 45 % du temps hors production (prospection, administration), ce qui est une **hypothèse**.
- Revenu n'est pas profit : 47 800 $ de revenu dans le scénario équilibré donnent ≈ 41 900 $ de résultat avant impôt, sous l'objectif supposé de 45 000 $. Il faut donc aussi **plus d'abonnés à l'entretien** ou la variante haute.

---

## G. Améliorations du site (par ordre de priorité, à valider)

### G.1 Confiance et crédibilité (priorité 1)

1. **Montrer la personne derrière Zelvora** : prénom et nom, photo, parcours réel, ville. Le site promet « une seule personne à contacter » mais ne dit pas qui c'est.
2. **Ajouter un courriel professionnel et, si possible, un lien pour réserver un appel.** Aujourd'hui, le seul moyen de contact est le formulaire.
3. **Politique de confidentialité et conditions générales** (Loi 25 si vous êtes au Québec ; à faire relire).
4. **Retirer « Le plus choisi »** ou le remplacer par « Recommandé ».
5. **Remplacer `chezmarguerite.ca`** dans les maquettes par un domaine clairement fictif (par exemple `chez-marguerite.demo`), puisque le vrai domaine appartient à quelqu'un.
6. **Créer de vraies preuves, sans en inventer :** réaliser 1 à 3 projets pour de vraies entreprises (prix de lancement annoncé comme tel, en échange d'un avis réel et de l'autorisation de montrer le projet). Publier ensuite des études de cas avec des faits vérifiables.
7. **Garder** les mentions « démonstration » sur les démos. C'est bien fait.

### G.2 Clarté de l'offre (priorité 2)

8. Ajouter sous chaque forfait une ligne « **Non inclus** ».
9. Définir « série de modifications » et dire quand le délai commence.
10. Dire où est hébergé le site d'un client sans entretien.
11. Corriger le délai « 1 à 3 semaines » de l'étape « On construit » (Croissance prend jusqu'à 4 semaines).
12. Répondre honnêtement à « Pourrai-je modifier mon site moi-même ? ».
13. Préciser sous chaque démo quel forfait correspondrait et quelles fonctions demanderaient un outil tiers.
14. Indiquer les moyens de paiement acceptés.

### G.3 Parcours de vente (priorité 3)

15. Ajouter au formulaire un champ facultatif « Budget envisagé » (fourchettes) et « Échéance ». Cela qualifie les demandes sans décourager.
16. Remplacer « maquette gratuite sous 3 jours » par « direction visuelle et devis sous 3 jours ».
17. Indiquer le coût total de la 1re année (site + domaine + entretien facultatif). C'est un argument fort face aux abonnements à vie.
18. Version anglaise du site, au moins une page, si les marchés anglophones (Canada anglais, Kenya, Nigéria) sont visés.
19. Ajouter les pays africains visés dans `areaServed`.

### G.4 Où afficher les prix

- **Sur le site : oui, garder les prix affichés.** La transparence fait partie de la marque, la plupart des concurrents canadiens relevés affichent leurs prix, et le marché québécois souffre d'un manque de confiance sur les prix (Radiko). Afficher « dès … » avec ce qui est inclus et exclu filtre les demandes hors budget.
- **Ne pas mettre le prix en premier argument.** Le héros affiche aujourd'hui « Dès 750 $ » comme premier fait. Mieux vaut commencer par la qualité, la méthode et la relation humaine, puis donner le prix dans la section des forfaits.
- **Sur les réseaux sociaux :** montrer surtout les démos, la méthode et, plus tard, de vrais projets. Mentionner un prix seulement dans des publications dédiées (« Combien coûte un site ? »), et mesurer l'effet (plan de validation, expérience 4).

### G.5 Vérification technique (pas de changement fait)

L'accessibilité et l'affichage mobile n'ont pas été retestés dans cet audit, car rien n'a été modifié. Les historiques de commits montrent un travail récent sur l'accessibilité (cibles tactiles, `prefers-reduced-motion`, focus). À revérifier à 390 px et à 1 440 px quand les changements seront appliqués.

---

## H. Plan de validation de 30 jours (résumé)

Détail complet dans `Zelvora_30_Day_Validation_Plan.md`.

- **15 entrevues** (au moins 10) réparties entre les profils A, B et C et les trois régions, avec un questionnaire de 14 questions, dont 4 questions de prix de type Van Westendorp.
- **6 expériences** : compréhension des forfaits, fiche actuelle contre fiche proposée, prix proposés en devis réels, prix dans les publications sociales, test du marché africain, respect du délai de réponse de 24 h.
- **Seuils provisoires** : au moins 70 % de compréhension ; au moins 25 % de devis acceptés sur 8 devis ou plus ; moins de 8 devis = problème d'acquisition, pas de prix.
- **Garde-fous** : ne pas conclure sur moins de 8 devis, séparer les régions, une variable à la fois, ne jamais publier les réponses comme témoignages, ne pas modifier le site public pour les tests.

---

## I. Décision finale

| Garder | Changer | Retirer | Tester |
|---|---|---|---|
| Trois forfaits à prix publiés et leurs noms | Prix : 950 $, 1 950 $, dès 3 400 $ (après test) | Badge « Le plus choisi » | Variantes basse et haute des prix |
| Paiement 50/50 | Taux horaire : 50 $ → 75 $ | Maquette gratuite avant engagement | Grille en euros en Afrique, avec paiement en 3 fois |
| Domaine et site propriété du client | Entretien : plafond de 1 h par mois | Domaine `chezmarguerite.ca` dans les maquettes | Effet de l'affichage du prix sur les réseaux sociaux |
| Trois devises | Fiche Google Business dans Essentiel | | Compréhension des forfaits proposés |
| Démos clairement signalées comme fictives | Hébergement : compte du client, ou compte payant Zelvora pour l'entretien | | Besoin d'une version anglaise |
| Promesse de réponse sous 24 h (si tenue) | Délais : départ à la réception du contenu ; corriger 1 à 3 semaines | | Temps réels de production (chronométrer) |
| | Ajouter : identité, contact, politique de confidentialité, conditions, ligne « Non inclus » | | |

**Prochaine étape :** lancer le plan de validation (rien ne change sur le site pendant 30 jours). Quand vous aurez validé les recommandations, toutes les modifications du site pourront être faites **en un seul déploiement** pour économiser les crédits Netlify (15 crédits par mise en production sur 300).

---

## Réponse à la question finale

> *« Les services et les prix actuels de Zelvora Enterprise sont-ils compétitifs, rentables, crédibles et assez attrayants pour bâtir une entreprise internationale de création de sites web durable ? »*

| Critère | Verdict | Preuve principale |
|---|---|---|
| **Compétitifs** | **Oui, et même trop bas en Europe** | Milieu de marché au Canada pour Essentiel ; bas de marché en Europe (1 000 € contre 1 500 à 2 000 € HT chez les freelances relevés) ; au-dessus des freelances africains. Seule exception : Départ, cher pour une seule page au Canada |
| **Rentables** | **Non, pas de façon durable aux prix actuels** (selon des hypothèses d'heures à confirmer) | Gain estimé de 29 à 41 $/h, sous le taux de 50 $/h affiché ; 26 projets par an nécessaires, soit 112 % de la capacité d'une personne |
| **Crédibles** | **En partie** | Points forts : présentation soignée, transparence sur les démos, propriété du site. Points faibles : aucune identité, aucun contact direct, aucune politique de confidentialité, aucun projet réel, un badge non vérifiable |
| **Attrayants** | **Probablement pour les clients A et B, pas encore pour le client C**, et **non démontré** | Une seule demande reçue ; aucune donnée de conversion. Les clients C attendent des références que Zelvora n'a pas encore |

**Conclusion :** la base est bonne. Le positionnement (qualité soignée, relation humaine, prix connu d'avance, trois devises) est cohérent et rare sur le marché. Mais **en l'état, Zelvora vendrait beaucoup de travail pour trop peu de revenu**, avec des promesses ouvertes (entretien illimité, maquette gratuite, modifications non définies) qui feraient baisser encore la rentabilité en pratique. Une entreprise durable est réaliste si Zelvora : (1) **précise et plafonne** ce qu'elle promet, (2) **monte ses prix de façon mesurée et testée** plutôt que de les baisser, (3) **standardise sa méthode** pour réduire les heures, et (4) **construit de vraies preuves de confiance** avant de viser le haut de gamme. Aucune de ces conclusions ne remplace le test avec de vrais prospects : c'est lui qui doit trancher.
