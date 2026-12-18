/* ==========================================================================
   Données Liesliv : les 10 cartes (fiches + overlays) et le texte « À propos ».
   Tous les textes et liens sont repris de la maquette Figma « Interface Liesliv ».
   ========================================================================== */

window.LIESLIV = {
  /*
   * Champs d'une carte :
   *  slug      identifiant d'URL (#/carte/<slug>)
   *  title     titre (Homoneta) ; big = 40px au lieu de 36px dans la maquette
   *  tag       étiquette noire sur l'image (Figure / Lieu / Œuvre)
   *  image     photo de la fiche ; focus = object-position (recadrage Figma)
   *  card      visuel de la carte dans « Mes cartes »
   *  dates     dates affichées dans l'overlay
   *  bio       texte de l'overlay
   *  links     ressources : type, year, title, source, url
   */
  cards: [
    /* Ordre = ordre de la maquette (figures, lieux, œuvres).
       Cartes au format compact : ajoutées avec la grille « Page - Mes cartes » (node 354:952).
       Titre et texte recopiés du visuel de la carte ; photo = recadrage du visuel.
       dates et links : à compléter quand les fiches seront maquettées. */
    {
      slug: "claude-cahun",
      title: "Claude Cahun",
      tag: "Figure",
      image: "assets/img/claude-cahun.jpg",
      card: "assets/cards/claude-cahun.png",
      dates: "1894-1954",
      bio: "Photographe, sculpteur·rice, écrivain·e et militant·e français·e. Iel est connu·e pour ses œuvres emblématiques qui explorent l’identité de genre et la sexualité.",
      links: [
        { type: "Vidéo", year: "2023", title: "Claude Cahun, résistante\nsurréaliste", source: "France tv culture", url: "https://youtu.be/KBrO_D0dhxc?si=Ju_eyakcozPo99sv" },
        { type: "Vidéo", year: "2026", title: "The queer photographer who\nfought fascism", source: "Xtra Magazine", url: "https://xtramagazine.com/video/claude-cahun-queer-history-282243" },
        { type: "Page internet", year: "2024", title: "Claude Cahun", source: "Artnet", url: "https://www.artnet.com/artists/claude-cahun/" }
      ]
    },
    { slug: "marsha-p-johnson", title: "Marsha P. Johnson", tag: "Figure", image: "assets/img/marsha-p-johnson.jpg", card: "assets/cards/marsha-p-johnson.png", dates: "", links: [],
      bio: "Marsha P. Johnson était une militante LGBTQ américaine, travailleuse du sexe et artiste. Elle est notamment connu pour son implication dans les émeutes de Stonewall et de son plaidoyer pour les personnes atteintes du sida." },
    { slug: "nantene-traore", title: "Nanténé Traoré", tag: "Figure", image: "assets/img/nantene-traore.jpg", card: "assets/cards/nantene-traore.png", dates: "", links: [],
      bio: "Nanténé Traoré est un artiste et auteur qui vit et travaille entre Bruxelles et Paris. A travers ses projets photographiques, il offre un regard intimiste sur la vie des personnes queer, notamment trans, insistant sur le soin et l’entraide qui caractérisent ces communautés." },
    {
      slug: "paul-b-preciado",
      title: "Paul B. Preciado",
      tag: "Figure",
      image: "assets/img/paul-b-preciado.jpg",
      focus: "50% 15%",
      card: "assets/cards/paul-b-preciado.png",
      dates: "1970",
      bio: "Paul Beatriz Preciado est un chercheur, commissaire d'exposition, écrivain et réalisateur espagnol. Figure internationale de la théorie queer et des études de genre, il prolonge l'œuvre de Michel Foucault en développant le concept d'ère « pharmacopornographique ».",
      links: [
        { type: "Article", year: "2026", title: "Paul B. Preciado", source: "Mouvement", url: "https://www.mouvement.net/paul-b-preciado" },
        { type: "Podcast", year: "2026", title: "Paul B. Preciado : podcasts et\nactualités", source: "Radio France", url: "https://www.radiofrance.fr/personnes/paul-b-preciado" },
        { type: "Article", year: "2022", title: "Paul B. Preciado : Le philosophe", source: "Le Monde", url: "https://www.lemonde.fr/m-le-mag/article/2022/08/20/paul-b-preciado-philosophe-un-homme-qui-porte-une-jupe-ca-reste-encore-souvent-un-signe-de-pathologie_6138538_4500055.html" },
        { type: "Vidéo", year: "2026", title: "Paul B. Preciado: \"The body is a\nliving political archive\"", source: "France inter", url: "https://youtu.be/NBrqIYP7w2g?si=NGripK-goyOLyf5y" }
      ]
    },
    {
      slug: "edmond-ladoree",
      title: "Edmond Ladorée",
      tag: "Figure",
      image: "assets/img/edmond-ladoree.jpg",
      card: "assets/cards/edmond-ladoree.png",
      dates: "1999",
      bio: "DragKing & Boylesque de la côte ouest de la France, Edmond Ladorée est ravi de séduire vos yeux et votre cœur dans son univers ancien glamour et flirtant !",
      links: [
        { type: "Vidéo", year: "2026", title: "L’histoire du drag king. Racontée\npar Edmond Ladorée", source: "MIIC Talks", url: "https://youtu.be/GKi02tKsQ1A?si=0EuFdQQYx5_8Q2E1" },
        { type: "Podcast", year: "2024", title: "Edmond Ladorée, Drag King et\nBurlesque Boy", source: "Kick off my boss", url: "https://www.prun.net/emission/1moO-kick-off-my-boss/nX6W-edmond-ladoree-drag-king-et-burlesque-boy" }
      ]
    },
    {
      slug: "audre-lorde",
      title: "Audre Lorde",
      tag: "Figure",
      image: "assets/img/audre-lorde.jpg",
      card: "assets/cards/audre-lorde.png",
      dates: "1934-1992",
      bio: "Celle qui se présente comme « noire, lesbienne, mère, guerrière, poétesse » est devenue particulièrement célèbre pour son discours devenu un essai, « Le maître ne pourra jamais détruire la maison du maître avec les outils du maître », dans Sister Outsider.",
      links: [
        { type: "Podcast", year: "2026", title: "Philosopher avec Audre Lorde", source: "Radio France", url: "https://www.radiofrance.fr/personnes/audre-lorde" },
        { type: "Podcast", year: "2021", title: "Audre Lorde", source: "National Women's History Museum", url: "https://www.womenshistory.org/education-resources/biographies/audre-lorde" }
      ]
    },
    { slug: "monique-wittig", title: "Monique Wittig", tag: "Figure", image: "assets/img/monique-wittig.jpg", card: "assets/cards/monique-wittig.png", dates: "", links: [],
      bio: "Monique Wittig, est une romancière, philosophe, théoricienne et militante féministe lesbienne française. Elle a joué un rôle majeur dans le développement de la théorie féministe, notamment avec le concept de « contrat hétérosexuel »." },
    { slug: "coccinelle", title: "Coccinelle", tag: "Figure", image: "assets/img/coccinelle.jpg", card: "assets/cards/coccinelle.png", dates: "", links: [],
      bio: "Artiste française, danseuse, chanteuse et actrice, Coccinelle est le nom de scène de Jacqueline Charlotte Dufresnoy. Sa célébrité en tant que femme trans et la médiatisation de sa transition en font la première icône trans de France." },
    { slug: "zanele-muholi", title: "Zanele Muholi", tag: "Figure", image: "assets/img/zanele-muholi.jpg", card: "assets/cards/zanele-muholi.png", dates: "", links: [],
      bio: "Ses photographies mettent en scène des modèles féminins, dont elle-même, questionnant sans cesse le statut de femme noire et lesbienne au sein de la société sud-africaine. L’artiste qui revendique son art comme de l’« activisme visuel »." },
    { slug: "france-parsus", title: "France Parsus", tag: "Figure", image: "assets/img/france-parsus.jpg", card: "assets/cards/france-parsus.png", dates: "", links: [],
      bio: "“France Parsus fait converger formalisme esthétique et transformation sociale en empruntant essentiellement son vocabulaire plastique à la grammaire visuelle des mouvements de lutte, ou plutôt à ce qui dans la manifestation fait entrave à la vue.” Florian Gaité" },
    {
      slug: "plein-sud",
      title: "Plein Sud",
      tag: "Lieu",
      image: "assets/img/plein-sud.jpg",
      card: "assets/cards/plein-sud.png",
      dates: "1987-2024",
      bio: "Jean-Luc rencontre Didier et en 1987, le duo part pour Nantes pour reprendre ce café en face du château, entre les soirées qui finissent aux aurores et le joyeux bazar qu’offrent les nuits nantaises.",
      links: [
        { type: "Article", year: "2023", title: "Portrait de bar nantais : Le Plein Sud\nsur Nantes", source: "Grabuge Mag", url: "https://www.grabugemag.com/les-lieux-de-lete-le-plein-sud-a-nantes/" },
        { type: "Œuvre", year: "2026", title: "Installation 'journey' de France\nParsus", source: "Instagram", url: "https://www.instagram.com/p/DdTi-V_iHVw/?img_index=1" }
      ]
    },
    { slug: "la-mutinerie", title: "La Mutinerie", tag: "Lieu", image: "assets/img/la-mutinerie.jpg", card: "assets/cards/la-mutinerie.png", dates: "", links: [],
      bio: "La Mutinerie est un bar et un lieu queerféministe TBPG : par et pour les meufs, gouines, bies, queers, pédé·es et/ou personnes trans. Il accueille une programmation variée : concerts, conférences, DJ sets, …" },
    {
      slug: "nosig",
      title: "Nosig",
      big: true,
      tag: "Lieu",
      image: "assets/img/nosig.jpg",
      focus: "0% 50%",
      card: "assets/cards/nosig.png",
      dates: "1993",
      bio: "Depuis 30 ans, Nosig agit sur le territoire nantais pour accueillir, conseiller et orienter les personnes qui s'interrogent sur leur identité sexuelle ou de genre.",
      links: [
        { type: "Site officiel", year: "2023", title: "Nosig", source: "Nosig", url: "https://www.nosig.fr/page/2393804-agenda-de-la-semaine" },
        { type: "Vidéo", year: "2023", title: "Visite des locaux de Nosig, le centre\nLGBTQIA+ de Nantes", source: "Ville de Nantes", url: "https://youtu.be/9I_3hrrZxZE?si=fz4eXsi3cRNGN9VA" }
      ]
    },
    { slug: "les-vagues", title: "Les Vagues", tag: "Lieu", image: "assets/img/les-vagues.jpg", card: "assets/cards/les-vagues.png", dates: "", links: [],
      bio: "La librairie est engagée dans la défense et la mise en valeurs des minorités par le biais des littératures. On retrouve donc une classification habituelle (roman, essais, poésie, …) dans une perspective militante." },
    {
      slug: "la-gaite-lyrique",
      title: "La Gaîté Lyrique",
      big: true,
      tag: "Lieu",
      image: "assets/img/gaite-lyrique.jpg",
      card: "assets/cards/la-gaite-lyrique.png",
      dates: "2011",
      bio: "Lieu culturel de la Ville de Paris, la Gaîté Lyrique entend répondre à l’urgence culturelle, sociale, démocratique et climatique. Entre création et engagement, la Fabrique de l’époque invite à passer de l’idée à l’action.",
      links: [
        { type: "Site officiel", year: "2023", title: "La Gaîté Lyrique", source: "La Gaîté Lyrique", url: "https://www.gaite-lyrique.net/" },
        { type: "Réseau", year: "2026", title: "gaitelyrique", source: "Instagram", url: "https://www.instagram.com/gaitelyrique/" }
      ]
    },
    {
      slug: "cool-paper-zone",
      title: "Cool Paper Zone",
      big: true,
      tag: "Lieu",
      image: "assets/img/cool-paper-zone.jpg",
      card: "assets/cards/cool-paper-zone.png",
      dates: "2025",
      bio: "« Un matin, je me suis réveillée en me disant que j’avais très envie de faire quelque chose de plus humain autour du livre. » Cool Paper Zone naît de la conviction que la micro-édition mérite un lieu où elle peut vivre, circuler et se transmettre.",
      links: [
        { type: "Réseau", year: "2026", title: "cool_paper_zone", source: "Instagram", url: "https://www.instagram.com/cool_paper_zone/" },
        { type: "Article", year: "2026", title: "Cool Paper Zone : une boutique de\nlibrairie dédiée aux fanzines", source: "Urbanitas", url: "https://www.urbanitas.fr/c-559-cool-paper-zone-nantes-une-boutique-de-librairie-entierement-dediee-aux-fanzines.html" }
      ]
    },
    { slug: "bonus", title: "Bonus", tag: "Lieu", image: "assets/img/bonus.jpg", card: "assets/cards/bonus.png", dates: "", links: [],
      bio: "Le collectif Bonus propose des ateliers d’artistes, un espace d’exposition, un atelier de production tourné vers les pratiques d’impression et d’édition, des résidences d’artistes, des bureaux pour les associations et plus…" },
    { slug: "pol-n", title: "Pol-n", tag: "Lieu", image: "assets/img/pol-n.jpg", card: "assets/cards/pol-n.png", dates: "", links: [],
      bio: "pol—n accueille tous les ans au moins une quarantaine de propositions culturelles. Les associations qui composent pol—n sont issues de cosmos différents, de l’illustration au théâtre contemporain." },
    {
      slug: "untitled",
      title: "“Untitled”",
      big: true,
      tag: "Œuvre",
      image: "assets/img/untitled.jpg",
      focus: "50% 74%",
      card: "assets/cards/untitled.png",
      dates: "1991",
      bio: "À une heure inconnue, un danseur go-go grimpe sur une plateforme. Entourés de 48 ampoules, ils dansent pendant cinq minutes avant de disparaître à nouveau.",
      links: [
        { type: "Vidéo", year: "2025", title: "Humberto Moro on \"Untitled\" (Go-go\ndancing platform)", source: "Hauser & Wirth – Art Gallery", url: "https://youtu.be/ELxtDruXj70?si=a6u81-SpVOmHlR_I" },
        { type: "Article", year: "2025", title: "Felix Gonzalez-Torres: \"Untitled\"\n(Go-Go Dancing Platform)", source: "Felix Gonzalez-Torres Foundation", url: "https://www.felixgonzalez-torresfoundation.org/exhibitions/felix-gonzalez-torres-untitled-go-go-dancing-platform" },
        { type: "Article", year: "2026", title: "Felix Gonzalez-Torres – “Untitled”\n(Go-Go Dancing Platform)", source: "Hauser & Wirth", url: "https://www.hauserwirth.com/viewing-room/icons-felix-gonzalez-torres-untitled-go-go-dancing-platform/" }
      ]
    },
    {
      slug: "watermelon-woman",
      title: "Watermelon woman",
      big: true,
      tag: "Œuvre",
      image: "assets/img/watermelon-woman.jpg",
      card: "assets/cards/watermelon-woman.png",
      dates: "1996",
      bio: "Cheryl, une jeune femme noire travaillant dans un vidéoclub, réalise un documentaire sur une actrice noire obscure des années 1930 connue comme “The Watermelon Woman”.",
      links: [
        { type: "Article", year: "2026", title: "The Watermelon Woman", source: "Wikipédia", url: "https://fr.wikipedia.org/wiki/The_Watermelon_Woman" },
        { type: "Vidéo", year: "2026", title: "The Watermelon Woman (1997)", source: "Archive.org", url: "https://archive.org/details/the-watermelon-woman-1997?msockid=54f22c08d92411f1b3e9250caaf21170" },
        { type: "Article", year: "2026", title: "The Watermelon Woman (1997)", source: "Cinémathèque idéale des banlieues du monde", url: "https://cinematheque-ideale-des-banlieues-du-monde.com/films/the-watermelon-woman" }
      ]
    },
    { slug: "untitled-7-days-of-bloodworks", title: "“Untitled”", big: true, tag: "Œuvre", image: "assets/img/untitled-7-days-of-bloodworks.jpg", card: "assets/cards/untitled-7-days-of-bloodworks.png", dates: "", links: [],
      bio: "“Untitled” (7 Days of Bloodworks) par Felix Gonzalez-Torres, qui semble à première vue relever d’une démarche proche de l’art minimal, est le relevé, pendant une semaine, de la baisse inéluctable du taux de lymphocytes T dans le sang de l’artiste, infecté par le virus." },
    { slug: "orlando", title: "Orlando", tag: "Œuvre", image: "assets/img/orlando.jpg", card: "assets/cards/orlando.png", dates: "", links: [],
      bio: "Orlando suit un jeune noble androgyne, lié par une promesse à la reine Élisabeth I de ne jamais vieillir, qui traverse les siècles et les époques, changeant de sexe au fil de son voyage et confrontant les contraintes sociales et amoureuses." },
    { slug: "testo-junkie", title: "Testo junkie", tag: "Œuvre", image: "assets/img/testo-junkie.jpg", card: "assets/cards/testo-junkie.png", dates: "", links: [],
      bio: "Testo Junkie : sexe, drogue et biopolitique est un essai publié par Paul B. Preciado. Le genre du livre se situe entre un récit autopornographique et un essai philosophique analysant la production subjective d’un corps genré." },
    { slug: "todos-juntos-podemos-parar-el-sida", title: "Todos Juntos Podemos Parar el SIDA", tag: "Œuvre", image: "assets/img/todos-juntos-podemos-parar-el-sida.jpg", card: "assets/cards/todos-juntos-podemos-parar-el-sida.png", dates: "", links: [],
      bio: "Cette fresque mural a été réalisée par l’artiste et activiste social américain Keith Haring en 1989. Située à côté du musée du Museu d’Art Contemporani de Barcelona, elle a été peinte pour sensibiliser à l’épidémie de sida." },
    { slug: "paris-is-burning", title: "Paris Is Burning", tag: "Œuvre", image: "assets/img/paris-is-burning.jpg", card: "assets/cards/paris-is-burning.png", dates: "", links: [],
      bio: "Ce documentaire de 1991 explore la ball culture new-yorkaise des années 1980, scène animée par des communautés afro-américaines et latinos LGBTQ+. Le film met en lumière l’art, la résilience et les luttes face au racisme, à l’homophobie, à la transphobie et à la pauvreté." }
  ],

  about: [
    "Liesliv est un jeu de carte inspiré du Pouilleux, conçu comme un outil de médiation sur la culture queer. Le but est de former des paires pour se débarrasser de ses cartes, en évitant d’être le dernier à garder la carte perdante (celle qui n'a pas de double).",
    "Ici, le jeu est divisé en trois paquets couvrant trois thématiques : Les artistes, les œuvres et les lieux. La carte seule est une illustration de la ville dans laquelle le jeu est déployé. Les différents paquets sont à collecter dans des lieux partenaires, en lien avec chaque thématique.",
    "Chaque paire donne accès, via un QR code, à une bibliothèque de ressources documentaires sur son sujet et à une collection numérique des cartes scannées.",
    "Le graphisme a été pensé pour une impression en risographie afin de rendre chaque paquet unique."
  ]
};
