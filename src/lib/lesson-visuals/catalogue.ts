import type { LessonDiagramSpec } from "./registry";

export const CATALOGUE_DIAGRAMS = [
  {
    id: "minorContractPapers",
    title: "Le mineur, l’acte et son représentant",
    paths: [
      "/droit-et-justice/droit-prive/droit-civil/pourquoi-un-enfant-ne-peut-il-pas-signer-seul-tous-les-contrats",
    ],
    steps: [
      {
        label: "Un acte de la vie courante",
        caption: "Certains actes usuels peuvent être faits seul à des conditions normales.",
        detail:
          "L’achat ordinaire dans cette scène illustre la notion d’acte courant. Le contexte compte.",
      },
      {
        label: "Un engagement plus important",
        caption: "D’autres contrats supposent l’intervention du représentant légal.",
        detail:
          "Le document long implique des engagements futurs. Le rôle du représentant dépend de l’acte et du régime juridique.",
      },
      {
        label: "Contester un acte",
        caption: "Un acte signé seul peut parfois être contesté.",
        detail:
          "Le second regard sur le dossier représente l’examen du contrat. Les conséquences varient selon la situation.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Légifrance — Code civil et capacité à contracter",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070721/LEGISCTA000006118032/",
    },
  },
  {
    id: "platformResponsibility",
    title: "Où intervient la plateforme ?",
    paths: [
      "/droit-et-justice/droit-prive/droit-civil/une-plateforme-est-elle-responsable-des-contenus-que-ses-utilisateurs-publient",
    ],
    steps: [
      {
        label: "Mettre en ligne",
        caption: "Une personne peut publier un contenu sur un service qui l’héberge.",
        detail: "Les points de départ distinguent utilisateur, contenu et plateforme.",
      },
      {
        label: "Signaler",
        caption:
          "Un signalement peut porter à la connaissance du service un contenu que l’on estime illicite.",
        detail:
          "La fiche va vers l’équipe de traitement. Le rôle et les conditions prévues par le droit comptent.",
      },
      {
        label: "Expliquer une décision",
        caption: "Une décision de modération peut être motivée et contestée dans les cas prévus.",
        detail:
          "Les deux flèches distinguent la décision et le recours éventuel. Elles ne préjugent pas de la responsabilité.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "EUR-Lex — Règlement sur les services numériques",
      url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj?locale=fr",
    },
  },
  {
    id: "deathPenaltyAbolition",
    title: "Deux textes ont changé la règle",
    paths: ["/droit-et-justice/droit-prive/droit-penal/abolition-peine-de-mort-france-1981"],
    steps: [
      {
        label: "La loi de 1981",
        caption: "La loi du 9 octobre 1981 abolit la peine de mort en France.",
        detail:
          "La planche figure la parution du texte après le vote, sans représenter une exécution.",
      },
      {
        label: "La Constitution en 2007",
        caption: "L’interdiction figure depuis 2007 dans la Constitution française.",
        detail:
          "Les documents sont à deux niveaux pour montrer la différence entre une loi et une disposition constitutionnelle.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Ministère de la Justice — Histoire de l’abolition de la peine de mort",
      url: "https://www.justice.gouv.fr/actualites/actualite/peine-mort-histoire-penitentiaire",
    },
  },
  {
    id: "lawfulDefenseEvidence",
    title: "Comment les faits sont examinés",
    paths: [
      "/droit-et-justice/droit-prive/droit-penal/comment-la-loi-decide-t-elle-qu-on-avait-le-droit-de-se-defendre",
    ],
    steps: [
      {
        label: "Replacer les faits",
        caption: "L’examen tient compte de la réalité et de l’actualité de l’atteinte.",
        detail:
          "Des horodatages remettent des observations dans l’ordre. Le dessin ne représente aucun geste de défense.",
      },
      {
        label: "Examiner la réponse",
        caption: "L’autorité examine notamment les conditions de nécessité et de proportionnalité.",
        detail:
          "Un même dossier relie les circonstances à la réponse. L’illustration ne détermine pas l’issue d’un cas.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Justice.fr — Légitime défense",
      url: "https://www.justice.fr/fiche/legitime-defense",
    },
  },
  {
    id: "limitationTimeline",
    title: "Le délai dépend de la procédure",
    paths: ["/droit-et-justice/droit-prive/droit-penal/prescription-en-matiere-penale"],
    steps: [
      {
        label: "Un point de départ",
        caption: "La loi définit le point de départ du délai et prévoit des règles particulières.",
        detail:
          "La frise ne représente aucune durée applicable. Elle sert à distinguer un fait et le début du calcul.",
      },
      {
        label: "Un événement de procédure",
        caption:
          "Certains événements interrompent ou suspendent le délai selon les règles prévues.",
        detail: "Les deux traits distinguent un arrêt temporaire du décompte et un nouveau départ.",
      },
      {
        label: "Vérifier l’ensemble du dossier",
        caption:
          "La qualification des faits et leur chronologie déterminent les règles à examiner.",
        detail: "Trois pièces du dossier illustrent les informations à rapprocher.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Service Public — Délais de prescription",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36493",
    },
  },
  {
    id: "offenceClassification",
    title: "De la conduite visée à la qualification",
    paths: ["/droit-et-justice/droit-prive/droit-penal/principes-du-droit-penal"],
    steps: [
      {
        label: "Ce que décrit le texte",
        caption: "Le droit pénal désigne des comportements et leur attache des sanctions.",
        detail: "La ligne mise en évidence figure la définition d’une infraction.",
      },
      {
        label: "Classer l’infraction",
        caption: "Contravention, délit et crime sont trois catégories légales.",
        detail:
          "Les trois dossiers ont des places distinctes. La classification dépend notamment de la peine prévue.",
      },
      {
        label: "Orienter la procédure",
        caption:
          "La catégorie de l’infraction participe au choix de la juridiction et de la procédure.",
        detail:
          "Les itinéraires partent des dossiers, sans fixer ici un tribunal pour tous les cas.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Service Public — Contravention, délit et crime",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1157",
    },
  },
  {
    id: "custodySafeguards",
    title: "Les droits pendant une garde à vue",
    paths: [
      "/droit-et-justice/droit-prive/procedure-et-preuve/garde-a-vue-et-droits-de-la-defense",
    ],
    steps: [
      {
        label: "Recevoir les informations",
        caption:
          "La personne doit être informée de la mesure et de ses droits selon les règles applicables.",
        detail: "Le dossier sur la table représente la notification remise au début de la mesure.",
      },
      {
        label: "Demander un avocat",
        caption:
          "La personne peut demander à être assistée par un avocat selon les conditions prévues.",
        detail:
          "La deuxième chaise figure sa présence possible. Elle ne se confond pas avec le rôle de l’enquêteur.",
      },
      {
        label: "Entendre et consigner",
        caption:
          "La personne peut choisir de garder le silence, sous réserve des informations d’identité à donner.",
        detail:
          "Le relevé sépare les questions et le déroulement de l’audition. La garde à vue ne décide pas de la culpabilité.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Service Public — Garde à vue",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14837",
    },
  },
  {
    id: "constitutionWorkshop",
    title: "Ce qu’organise un texte constitutionnel",
    paths: ["/droit-et-justice/droit-public/droit-constitutionnel/ecrire-constitution"],
    steps: [
      {
        label: "Répartir des fonctions",
        caption:
          "Une constitution peut répartir les fonctions de décision, d’exécution et de jugement.",
        detail:
          "Le plan sépare les lieux où s’exercent ces fonctions. Les institutions varient selon le pays.",
      },
      {
        label: "Prévoir des contrepoids",
        caption: "Des institutions peuvent se contrôler ou se limiter mutuellement.",
        detail: "Des flèches dans les deux sens représentent des mécanismes de contrôle.",
      },
      {
        label: "Prévoir une révision",
        caption:
          "Modifier la constitution suit une procédure distincte de celle d’une loi ordinaire.",
        detail:
          "La double chemise distingue les textes et leurs procédures. Le cas français est détaillé par la source.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Vie publique — Les révisions de la Constitution",
      url: "https://vie-publique.fr/dossier/267859-les-revisions-de-la-constitution-sous-la-ve-republique",
    },
  },
  {
    id: "aiDisclosureLayers",
    title: "Où se voit l’information sur l’IA ?",
    paths: [
      "/droit-et-justice/droit-public/droit-international/un-contenu-fabrique-par-une-ia-doit-il-etre-signale-comme-tel",
    ],
    steps: [
      {
        label: "Pendant un échange",
        caption: "Certains systèmes doivent permettre de savoir que l’on échange avec une IA.",
        detail: "L’indication apparaît dans la fenêtre de conversation au moment de l’échange.",
      },
      {
        label: "Dans un fichier",
        caption: "Certaines règles prévoient un marquage détectable par machine.",
        detail:
          "Le repère est dans une couche du fichier. Il peut être différent d’une indication visible.",
      },
      {
        label: "Auprès du public",
        caption:
          "Certaines publications, dont des hypertrucages, sont soumises à des obligations de transparence avec des exceptions.",
        detail:
          "La mention est placée près du contenu représenté. Le règlement distingue le rôle des acteurs et le type de contenu.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "EUR-Lex — Règlement européen sur l’intelligence artificielle",
      url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=fr",
    },
  },
  {
    id: "jurySeats",
    title: "Comment se compose le jugement d’assises",
    paths: [
      "/droit-et-justice/justice-et-institutions/organisation-judiciaire/comment-des-citoyens-tires-au-sort-jugent-ils-les-crimes",
    ],
    steps: [
      {
        label: "Tirer au sort",
        caption:
          "Des citoyens sont tirés au sort selon la procédure, puis une sélection a lieu à l’audience.",
        detail:
          "Les bulletins représentent la sélection. La planche ne reproduit aucun résultat réel.",
      },
      {
        label: "Deux rôles à l’audience",
        caption:
          "Dans une cour d’assises avec jury en premier ressort, trois magistrats siègent avec six jurés.",
        detail:
          "Les rangées identifient les deux groupes. Un autre cadre peut avoir une composition différente.",
      },
      {
        label: "Délibérer",
        caption: "Magistrats et jurés délibèrent suivant des règles de vote.",
        detail:
          "La table rassemble les participants. Elle montre la différence entre l’audience publique et la délibération.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Ministère de la Justice — Le juré d’assises",
      url: "https://www.justice.gouv.fr/justice-france/acteurs-justice/juges-non-professionnels/jure-dassises",
    },
  },
  {
    id: "youthJusticeTwoTimes",
    title: "Pourquoi le procès peut être en deux temps",
    paths: [
      "/droit-et-justice/justice-et-institutions/organisation-judiciaire/comment-juge-t-on-un-mineur-qui-a-commis-une-infraction",
    ],
    steps: [
      {
        label: "Examiner les faits",
        caption:
          "Une première décision peut porter sur la culpabilité et la responsabilité civile.",
        detail:
          "Le premier dossier se concentre sur les faits et sur le jugement de la culpabilité.",
      },
      {
        label: "Observer la période éducative",
        caption: "Un accompagnement peut être mis en place avant la décision sur la sanction.",
        detail: "La frise montre des points de suivi distincts d’une privation de liberté.",
      },
      {
        label: "Prendre une décision",
        caption:
          "Le juge tient compte des faits et de l’évolution du mineur selon la procédure applicable.",
        detail:
          "Les dossiers se rejoignent. Il existe aussi des procédures et des audiences différentes.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Ministère de la Justice — Justice pénale des mineurs",
      url: "https://www.justice.gouv.fr/justice-france/justice-mineurs/justice-penale-mineurs",
    },
  },
  {
    id: "bleedingPressure",
    title: "Pourquoi la pression arrête le saignement",
    paths: ["/corps-humain-et-sante/anatomie/systeme-cardiovasculaire/arreter-hemorragie"],
    steps: [
      {
        label: "Un vaisseau ouvert",
        caption: "Le sang s’échappe par un vaisseau abîmé.",
        detail:
          "La coupe montre la différence entre le sang qui circule dans le vaisseau et celui qui sort par la plaie.",
      },
      {
        label: "Une pression continue",
        caption: "Une pression directe et maintenue aide à limiter le saignement.",
        detail:
          "La compresse transmet la pression vers le point qui saigne. En cas de saignement important, alerte les secours.",
      },
      {
        label: "Attendre les secours",
        caption: "La pression reste maintenue selon les consignes des secours.",
        detail:
          "Les deux flèches figurent une pression continue. Elles montrent pourquoi il faut éviter de soulever la compresse pour regarder.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Croix-Rouge française — Hémorragie",
      url: "https://www.croix-rouge.fr/actualite/les-tutos-croix-rouge-francaise-hemorragie",
    },
  },
  {
    id: "tourniquetScope",
    title: "Ce qui distingue garrot et compression",
    paths: [
      "/corps-humain-et-sante/anatomie/systeme-cardiovasculaire/le-garrot-comment-et-quand-l-utiliser",
    ],
    steps: [
      {
        label: "Compression locale",
        caption: "La pression directe agit à l’endroit de la plaie.",
        detail:
          "Dans la coupe, le contact est local. L’alerte et la protection font partie de la prise en charge.",
      },
      {
        label: "Garrot de membre",
        caption:
          "Un garrot peut être nécessaire pour une hémorragie grave d’un membre dans certaines situations.",
        detail:
          "La bande représente l’interruption de la circulation en amont de la plaie. Les secours ou une formation guident le geste.",
      },
      {
        label: "Informer les secours",
        caption: "Les secours doivent savoir qu’un garrot a été posé et quand.",
        detail:
          "Le carnet rappelle de transmettre l’heure. Une fois le garrot posé, suis les consignes des secours.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Croix-Rouge américaine — Saignement externe grave",
      url: "https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external",
    },
  },
  {
    id: "chestCompression",
    title: "Ce que font les compressions thoraciques",
    paths: ["/corps-humain-et-sante/anatomie/systeme-cardiovasculaire/massage-cardiaque"],
    steps: [
      {
        label: "Le thorax au repos",
        caption: "Le sternum protège les structures du thorax, dont le cœur.",
        detail:
          "Le dessin est une coupe simplifiée. Une absence de respiration normale chez une personne qui ne répond pas nécessite d’alerter sans attendre.",
      },
      {
        label: "Comprimer et relâcher",
        caption: "Les compressions puis le relâchement aident le sang à circuler.",
        detail:
          "Les flèches montrent l’aller-retour de la paroi thoracique. Suis les consignes de la personne qui te guide au téléphone.",
      },
      {
        label: "Le rôle du défibrillateur",
        caption: "Le défibrillateur analyse le rythme et indique si un choc est nécessaire.",
        detail: "Il complète les compressions. L’appareil donne des consignes à suivre.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Croix-Rouge française — Arrêt cardiaque",
      url: "https://www.croix-rouge.fr/les-gestes-de-premiers-secours/arret-cardiaque",
    },
  },
  {
    id: "nutrientUses",
    title: "Ce que le corps fait des nutriments",
    paths: ["/corps-humain-et-sante/anatomie/systeme-digestif/besoins-nutritionnels-base"],
    steps: [
      {
        label: "Fournir de l’énergie",
        caption: "Les glucides et les lipides peuvent contribuer à l’apport d’énergie.",
        detail:
          "La nourriture est représentée à l’entrée. L’activité de l’organisme figure à droite.",
      },
      {
        label: "Entretenir les tissus",
        caption:
          "Les protéines fournissent des acides aminés dont le corps se sert notamment pour renouveler les tissus.",
        detail: "La coupe montre un réseau de fibres, avec des éléments apportés séparément.",
      },
      {
        label: "Aider les réactions",
        caption: "Les vitamines et minéraux interviennent dans plusieurs fonctions.",
        detail:
          "La petite pièce du schéma représente un cofacteur. Les micronutriments ne fournissent pas d’énergie.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "OMS — Alimentation saine",
      url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
    },
  },
  {
    id: "rehydrationUptake",
    title: "Réhydratation orale, de l’intestin au sang",
    paths: [
      "/corps-humain-et-sante/anatomie/systeme-digestif/la-rehydratation-orale-en-cas-de-diarrhee-severe",
    ],
    steps: [
      {
        label: "Ce qui est perdu",
        caption: "Une diarrhée peut entraîner une perte d’eau et de sels.",
        detail:
          "Les flèches sortent de l’intestin. Une déshydratation grave demande une prise en charge urgente.",
      },
      {
        label: "Ce qui est absorbé",
        caption:
          "L’équilibre en sels et glucose d’une solution de réhydratation aide l’intestin à absorber l’eau.",
        detail:
          "Les flèches de la coupe changent de sens. En pratique, utilise un sachet préparé exactement selon sa notice lorsqu’il est disponible.",
      },
      {
        label: "Quand l’aide devient urgente",
        caption: "Une personne confuse ou incapable de boire a besoin d’une aide médicale urgente.",
        detail:
          "Le dessin distingue une prise orale possible d’une situation nécessitant des soins rapides.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "OMS — Maladies diarrhéiques",
      url: "https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease",
    },
  },
  {
    id: "coldFluPatterns",
    title: "Rhume et grippe, comparer des profils",
    paths: [
      "/corps-humain-et-sante/anatomie/systeme-respiratoire/comment-faire-la-difference-entre-un-rhume-et-une-grippe",
    ],
    steps: [
      {
        label: "Observer le début",
        caption: "La grippe commence souvent plus brusquement qu’un rhume.",
        detail:
          "Les courbes représentent deux tendances. Des symptômes seuls ne permettent pas toujours de les distinguer.",
      },
      {
        label: "Regarder l’ensemble du corps",
        caption: "La grippe s’accompagne plus souvent de fièvre et de courbatures.",
        detail:
          "Les zones sont des repères fréquents, avec des recouvrements d’une maladie à l’autre.",
      },
      {
        label: "Une autre cause possible",
        caption: "Plusieurs virus peuvent donner des symptômes proches.",
        detail:
          "Les courbes se croisent afin de montrer pourquoi le contexte, et parfois des tests, comptent.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Gouvernement du Québec — Différences entre la grippe et le rhume",
      url: "https://www.quebec.ca/sante/problemes-de-sante/grippe-rhume-et-gastro/differences-entre-la-grippe-et-le-rhume",
    },
  },
  {
    id: "airwayObstruction",
    title: "Un obstacle dans les voies respiratoires",
    paths: ["/corps-humain-et-sante/anatomie/systeme-respiratoire/degager-voies-respiratoires"],
    steps: [
      {
        label: "De l’air peut encore passer",
        caption: "Une toux efficace montre que de l’air peut encore circuler.",
        detail:
          "Le trait bleu passe dans l’espace resté ouvert. On encourage la personne à tousser et on surveille.",
      },
      {
        label: "L’air ne passe plus",
        caption:
          "Une obstruction grave peut empêcher de parler, de tousser efficacement ou de respirer.",
        detail:
          "L’objet bouche le conduit dans la coupe. Demande de l’aide immédiatement et suis les consignes des secours.",
      },
      {
        label: "Les gestes varient",
        caption: "L’âge et l’état de conscience changent les gestes appropriés.",
        detail:
          "Les deux silhouettes servent à situer les différences. Les gestes pour un nourrisson et pour un adulte diffèrent.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Mayo Clinic — Obstruction des voies respiratoires",
      url: "https://www.mayoclinic.org/first-aid/first-aid-choking/basics/art-20056637",
    },
  },
  {
    id: "obesityIndicators",
    title: "Lire un indicateur de population",
    paths: ["/corps-humain-et-sante/maladies/maladies-chroniques/obesite-dans-le-monde-oms"],
    steps: [
      {
        label: "Compter dans un groupe",
        caption: "Les chiffres de l’OMS concernent ici des populations adultes.",
        detail:
          "Chaque silhouette représente le même poids statistique dans ce petit exemple fictif.",
      },
      {
        label: "Rapporter à la taille du groupe",
        caption: "Le pourcentage dépend du nombre de personnes comparé à l’ensemble du groupe.",
        detail:
          "Les deux grilles sont fictives. Un même nombre peut représenter des proportions différentes.",
      },
      {
        label: "De nombreux facteurs",
        caption: "L’alimentation, l’environnement, l’activité et la biologie influencent la santé.",
        detail:
          "Le dessin relie plusieurs facteurs autour d’un territoire. Il ne permet aucun diagnostic individuel.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "OMS — Surpoids et obésité",
      url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
    },
  },
  {
    id: "choleraWaterRoute",
    canvasHeight: 230,
    title: "Une source, plusieurs foyers",
    paths: ["/corps-humain-et-sante/maladies/maladies-infectieuses/cholera-eau-contaminee"],
    steps: [
      {
        label: "Une contamination en amont",
        caption: "Le choléra peut se transmettre par l’ingestion d’eau contaminée.",
        detail: "La flèche symbolise une contamination de la ressource en eau.",
      },
      {
        label: "Le même point d’eau",
        caption: "Plusieurs foyers peuvent s’approvisionner au même point d’eau.",
        detail: "La carte est fictive. Les trajets convergent vers une source commune.",
      },
      {
        label: "Séparer les circuits",
        caption: "Eau sûre et assainissement contribuent à interrompre la transmission.",
        detail:
          "Deux réseaux sont séparés dans la coupe. La surveillance et les soins sont également essentiels.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "OMS — Choléra",
      url: "https://www.who.int/news-room/fact-sheets/detail/cholera",
    },
  },
  {
    id: "tetanusSignal",
    title: "De la plaie au signal musculaire",
    paths: [
      "/corps-humain-et-sante/maladies/maladies-infectieuses/comment-une-simple-echarde-peut-elle-donner-le-tetanos",
    ],
    steps: [
      {
        label: "Une brèche dans la peau",
        caption: "Des spores présentes dans l’environnement peuvent entrer par une plaie.",
        detail: "La coupe montre une écharde et la profondeur d’une petite plaie.",
      },
      {
        label: "Un signal nerveux perturbé",
        caption:
          "La maladie est liée à une toxine qui perturbe le contrôle de la contraction musculaire.",
        detail:
          "La ligne représente un circuit nerveux. La planche suit le signal à sa sortie, sans représenter la propagation.",
      },
      {
        label: "Protéger en amont",
        caption:
          "La vaccination et la prise en charge adaptée des plaies contribuent à prévenir le tétanos.",
        detail:
          "Le carnet et le pansement représentent deux occasions d’agir. Un professionnel évalue le risque d’une plaie.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "OMS — Tétanos",
      url: "https://www.who.int/news-room/fact-sheets/detail/tetanus",
    },
  },
  {
    id: "drinkingWaterNetwork",
    title: "Les protections du réseau d’eau potable",
    paths: [
      "/corps-humain-et-sante/maladies/maladies-infectieuses/la-desinfection-de-l-eau-en-situation-d-epidemie",
    ],
    steps: [
      {
        label: "Protéger la ressource",
        caption: "Prévenir la contamination commence avant le captage.",
        detail:
          "Dans la coupe, l’eau s’infiltre vers la ressource. Le périmètre protège l’entrée du réseau.",
      },
      {
        label: "Traiter et distribuer",
        caption:
          "Le traitement et un réseau bien entretenu constituent des protections complémentaires.",
        detail:
          "La coupe sépare la station qui traite l’eau et la conduite qui l’achemine aux habitants.",
      },
      {
        label: "Vérifier au robinet",
        caption: "Des prélèvements contrôlent la qualité jusqu’au point d’usage.",
        detail:
          "La fiole représente un échantillon. Une eau transparente peut encore nécessiter un contrôle.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "OMS — Eau potable",
      url: "https://www.who.int/news-room/fact-sheets/detail/drinking-water",
    },
  },
  {
    id: "woundBarrier",
    title: "La peau blessée et la protection de la plaie",
    paths: [
      "/corps-humain-et-sante/maladies/maladies-infectieuses/la-gestion-d-une-plaie-pour-eviter-une-infection",
    ],
    steps: [
      {
        label: "La barrière est ouverte",
        caption: "Une plaie rompt la surface de la peau.",
        detail:
          "La coupe montre la couche superficielle de la peau et la zone exposée par la plaie.",
      },
      {
        label: "Rincer une petite plaie",
        caption: "Le rinçage aide à éliminer des saletés d’une plaie superficielle.",
        detail:
          "Le courant suit la surface de la peau. Une plaie profonde ou souillée nécessite une attention adaptée.",
      },
      {
        label: "Protéger et observer",
        caption: "Un pansement protège la zone pendant la cicatrisation.",
        detail:
          "La coupe distingue le pansement de la peau. Une douleur ou rougeur qui progresse demande un avis.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Assurance Maladie — Soigner une plaie",
      url: "https://www.ameli.fr/node/1262",
    },
  },
  {
    id: "foodWaterRoutes",
    title: "Trois jonctions où agir sur la transmission",
    paths: [
      "/corps-humain-et-sante/maladies/maladies-infectieuses/maladies-transmises-eau-aliments",
    ],
    steps: [
      {
        label: "Le captage",
        caption: "Une ressource d’eau peut être contaminée avant son arrivée au robinet.",
        detail: "Le tracé remonte du verre vers la ressource et aide à situer le contrôle.",
      },
      {
        label: "Les mains et les surfaces",
        caption: "Une main ou une surface peut transporter des agents infectieux vers un aliment.",
        detail:
          "La flèche passe d’une planche à un plat puis s’arrête devant la barrière d’hygiène.",
      },
      {
        label: "Le repas",
        caption: "Une exposition peut se produire quand un aliment contaminé est consommé.",
        detail:
          "L’heure de repas et l’apparition des symptômes aident à enquêter, avec des délais variables.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Anses — Toxi-infections alimentaires",
      url: "https://www.anses.fr/fr/article/toxi-infections-alimentaires-quels-sont-les-risques-et-comment-les-prevenir",
    },
  },
  {
    id: "latentVaricella",
    title: "De la varicelle au zona, le trajet d’un nerf",
    paths: [
      "/corps-humain-et-sante/maladies/maladies-infectieuses/pourquoi-le-virus-de-la-varicelle-reste-t-il-cache-dans-le-corps-apres-la-guerison",
    ],
    steps: [
      {
        label: "L’épisode de varicelle",
        caption: "La varicelle provoque notamment une éruption cutanée.",
        detail:
          "Les repères sur la peau figurent l’épisode initial et restent délibérément schématiques.",
      },
      {
        label: "Latence dans un ganglion",
        caption: "Après la varicelle, le virus peut rester latent dans des ganglions nerveux.",
        detail:
          "La coupe rapproche la peau, le nerf et le ganglion. La peau est dessinée sans éruption.",
      },
      {
        label: "Réactivation",
        caption: "Une réactivation peut provoquer une éruption sur la zone desservie par un nerf.",
        detail:
          "La zone colorée suit un seul trajet nerveux. Elle ne suffit pas à poser un diagnostic.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Assurance Maladie — Réactivation du virus de la varicelle",
      url: "https://www.ameli.fr/assure/sante/themes/zona/reconnaitre-zona",
    },
  },
  {
    id: "antibioticSelection",
    title: "L’effet différent d’un antibiotique sur deux groupes",
    paths: ["/corps-humain-et-sante/maladies/maladies-infectieuses/resistance-aux-antimicrobiens"],
    steps: [
      {
        label: "Deux sensibilités",
        caption: "Au sein d’une population, certaines bactéries peuvent être résistantes.",
        detail:
          "Les formes proches et les couleurs distinctes représentent deux sensibilités dans cet exemple.",
      },
      {
        label: "Après traitement",
        caption: "Les bactéries sensibles sont davantage affectées dans le modèle.",
        detail:
          "Il reste proportionnellement plus de bactéries résistantes. Le dessin illustre une sélection.",
      },
      {
        label: "Une population qui change",
        caption: "Les bactéries résistantes peuvent se multiplier.",
        detail:
          "La comparaison porte sur les proportions dans la population, sans représenter une conduite de traitement.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "OMS — Résistance aux antimicrobiens",
      url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance",
    },
  },
  {
    id: "transmissionRoutes",
    title: "Les voies de transmission et leurs barrières",
    paths: [
      "/corps-humain-et-sante/maladies/maladies-infectieuses/transmission-des-maladies-infectieuses",
    ],
    steps: [
      {
        label: "Passer par l’air",
        caption: "Selon l’agent, une transmission peut passer par des particules respiratoires.",
        detail:
          "Les trajectoires courtes et les particules dispersées illustrent des comportements différents.",
      },
      {
        label: "Passer par un contact",
        caption: "Des contacts directs ou indirects peuvent être en cause selon l’infection.",
        detail:
          "La surface est une étape intermédiaire possible. Cette voie n’a pas le même rôle pour tous les agents.",
      },
      {
        label: "Placer une barrière",
        caption: "Les protections se choisissent en fonction de la voie de transmission.",
        detail:
          "La coupe de pièce illustre l’aération. Le lavage des mains répond à d’autres situations.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "OMS — Maladies infectieuses",
      url: "https://www.who.int/health-topics/infectious-diseases",
    },
  },
  {
    id: "lowGradeInflammation",
    title: "Observer l’intensité et la durée",
    paths: [
      "/corps-humain-et-sante/physiologie/immunite/pourquoi-parle-t-on-d-inflammation-de-bas-grade",
    ],
    steps: [
      {
        label: "Réponse aiguë",
        caption: "Après une lésion, certains marqueurs peuvent monter rapidement puis diminuer.",
        detail: "La courbe représente une réponse courte et stylisée à une lésion.",
      },
      {
        label: "Faible mais durable",
        caption: "Une inflammation de bas grade décrit une réponse moins intense qui persiste.",
        detail:
          "Les deux courbes partagent la même échelle fictive pour rendre la durée comparable.",
      },
      {
        label: "Un résultat à interpréter",
        caption: "Des marqueurs inflammatoires ont plusieurs causes possibles.",
        detail:
          "Le relevé isolé est mis en regard d’autres mesures. Le dessin ne permet pas de diagnostiquer une maladie.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Inflammation de bas grade et microbiote intestinal",
      url: "https://www.em-consulte.com/article/1648846/inflammation-de-bas-grade-et-microbiote-intestinal",
    },
  },
  {
    id: "antibioticsGutCommunity",
    title: "Avant et après un antibiotique, le microbiote",
    paths: ["/corps-humain-et-sante/physiologie/microbiote/antibiotiques-et-microbiote"],
    steps: [
      {
        label: "Une communauté diverse",
        caption: "Le microbiote intestinal rassemble de nombreux types de micro-organismes.",
        detail: "Les formes et couleurs représentent plusieurs types présents au même endroit.",
      },
      {
        label: "Une perturbation",
        caption:
          "Un antibiotique peut aussi toucher des bactéries de la communauté qui ne causent pas l’infection.",
        detail:
          "Plusieurs types baissent dans cet exemple. Les effets varient selon l’antibiotique et la situation.",
      },
      {
        label: "Une récupération variable",
        caption: "La composition peut évoluer après le traitement.",
        detail:
          "De nouveaux équilibres sont possibles. Le dessin ne prédit pas une durée de récupération.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Inserm — Microbiote intestinal",
      url: "https://www.inserm.fr/dossier/microbiote-intestinal-flore-intestinale/",
    },
  },
  {
    id: "infantGutCommunity",
    title: "Les changements du microbiote au début de la vie",
    paths: [
      "/corps-humain-et-sante/physiologie/microbiote/comment-le-microbiote-d-un-bebe-se-met-il-en-place-apres-la-naissance",
    ],
    steps: [
      {
        label: "Les premières rencontres",
        caption: "L’environnement du nourrisson contribue à la mise en place de son microbiote.",
        detail:
          "Les flèches figurent plusieurs influences. Le dessin ne classe pas les modes de naissance.",
      },
      {
        label: "Les premiers apports",
        caption: "Le lait et les autres apports contribuent à modeler l’écosystème intestinal.",
        detail: "Un changement d’alimentation modifie aussi ce que les microbes peuvent utiliser.",
      },
      {
        label: "Diversification progressive",
        caption: "La composition évolue avec le temps et les aliments rencontrés.",
        detail:
          "Les repères de la frise sont qualitatifs et la chronologie varie selon les personnes.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Inserm — Microbiote intestinal",
      url: "https://www.inserm.fr/dossier/microbiote-intestinal-flore-intestinale/",
    },
  },
  {
    id: "gutEcosystem",
    title: "Le microbiote à l’interface de l’intestin",
    paths: ["/corps-humain-et-sante/physiologie/microbiote/microbiote-intestinal-physiologie"],
    steps: [
      {
        label: "Dans la lumière intestinale",
        caption: "De nombreuses communautés microbiennes occupent la lumière du côlon.",
        detail: "La bande du haut est la lumière du côlon. La bande du bas représente la paroi.",
      },
      {
        label: "Transformer des fibres",
        caption: "Des microbes peuvent transformer certaines fibres en petites molécules.",
        detail:
          "Les grains sont des fibres. Les points symbolisent des produits de leur dégradation.",
      },
      {
        label: "Une interface protectrice",
        caption: "Mucus, cellules de la paroi et microbiote interagissent.",
        detail:
          "La couche claire représente le mucus. Le dessin ne suppose pas une barrière totalement imperméable.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Inserm — Microbiote intestinal",
      url: "https://www.inserm.fr/dossier/microbiote-intestinal-flore-intestinale/",
    },
  },
  {
    id: "screeningJourney",
    title: "Du dépistage au diagnostic",
    paths: [
      "/corps-humain-et-sante/prevention-et-sante-publique/depistage/comment-fonctionne-le-depistage-organise-des-cancers-en-france",
    ],
    steps: [
      {
        label: "Proposer un dépistage",
        caption: "Les programmes organisés invitent les personnes selon leur situation.",
        detail: "L’enveloppe représente l’invitation. Les critères varient selon le dépistage.",
      },
      {
        label: "Faire un test",
        caption: "Le test recherche des signes précoces chez des personnes du groupe ciblé.",
        detail:
          "L’échantillon représente un type de test. Les différents cancers n’utilisent pas le même examen.",
      },
      {
        label: "Un résultat à approfondir",
        caption: "Un résultat anormal peut conduire à des examens complémentaires.",
        detail:
          "La bifurcation sépare le suivi habituel d’une investigation. Le dépistage ne pose pas à lui seul le diagnostic.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Assurance Maladie — Dépistages organisés des cancers",
      url: "https://www.ameli.fr/assure/sante/assurance-maladie/prevention-depistages/depistages-organises-cancer",
    },
  },
  {
    id: "emergencyKitContents",
    title: "Construire un kit utilisable pendant une coupure",
    paths: ["/corps-humain-et-sante/prevention-et-sante-publique/kit-urgence-72-heures"],
    steps: [
      {
        label: "Boire et manger",
        caption: "Le matériel de première nécessité doit rester accessible.",
        detail: "La gourde et les aliments représentent une partie du contenu prévu pour le foyer.",
      },
      {
        label: "S’éclairer et s’informer",
        caption: "Une lampe et une radio autonomes peuvent servir pendant une panne.",
        detail: "La coupe montre des appareils qui n’exigent pas une prise secteur.",
      },
      {
        label: "Adapter au foyer",
        caption: "Les besoins de chacun changent ce qu’il faut mettre dans le sac.",
        detail:
          "Les médicaments habituels et les documents sont localisés séparément pour rester accessibles.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Géorisques — Mon kit d’urgence 72 h",
      url: "https://www.georisques.gouv.fr/me-preparer-me-proteger/mon-kit-durgence-72h",
    },
  },
  {
    id: "emergencyPriorities",
    title: "Les priorités dépendent du danger présent",
    paths: ["/corps-humain-et-sante/prevention-et-sante-publique/regle-des-trois-priorites-survie"],
    steps: [
      {
        label: "Une menace immédiate",
        caption: "Une menace immédiate oblige à se protéger et à alerter.",
        detail: "La carte situe la menace, une position plus sûre et la communication.",
      },
      {
        label: "Le milieu change la priorité",
        caption: "La météo, l’état des personnes et les ressources disponibles comptent.",
        detail:
          "Le vent et l’humidité changent les conditions. Les pictogrammes décrivent un scénario fictif.",
      },
      {
        label: "Réévaluer la situation",
        caption: "Une priorité peut changer après la mise en sécurité.",
        detail:
          "Les flèches repartent du point atteint vers l’eau ou l’abri selon les circonstances.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Croix-Rouge française — Protéger, alerter, secourir",
      url: "https://www.croix-rouge.fr/les-gestes-de-premiers-secours/4-etapes-pour-porter-secours",
    },
  },
  {
    id: "smallpoxFieldResponse",
    title: "Comment le dernier foyer s’interrompt",
    paths: [
      "/corps-humain-et-sante/prevention-et-sante-publique/vaccination/comment-la-variole-a-t-elle-disparu-de-la-planete",
    ],
    steps: [
      {
        label: "Repérer un cas",
        caption: "Des équipes recherchaient et documentaient les cas de variole.",
        detail: "La carte de terrain est fictive et montre une enquête de santé publique.",
      },
      {
        label: "Entourer le foyer",
        caption: "Autour des cas, des contacts étaient repérés et pouvaient être vaccinés.",
        detail:
          "Le cercle figure le suivi des contacts, dans le cadre historique de l’éradication.",
      },
      {
        label: "Confirmer l’interruption",
        caption:
          "Une surveillance prolongée a permis de vérifier la fin de la transmission naturelle.",
        detail: "La frise sépare la dernière détection et la certification mondiale.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "CDC — Histoire de l’éradication de la variole",
      url: "https://www.cdc.gov/smallpox/about/history.html",
    },
  },
  {
    id: "vaccineRecord",
    title: "Comment lire un carnet de vaccination",
    paths: [
      "/corps-humain-et-sante/prevention-et-sante-publique/vaccination/le-calendrier-vaccinal-recommande-selon-les-ages-de-la-vie",
    ],
    steps: [
      {
        label: "Situer un âge",
        caption: "Les recommandations du calendrier français varient selon l’âge et la situation.",
        detail:
          "La frise représente le début de vie, l’âge adulte et l’âge avancé, sans présenter les échéances.",
      },
      {
        label: "Retrouver les doses reçues",
        caption: "Le carnet garde les dates réellement enregistrées.",
        detail: "Les traits bruns du carnet représentent des rendez-vous passés.",
      },
      {
        label: "Vérifier le calendrier en cours",
        caption:
          "Un professionnel rapproche l’historique des recommandations actuelles et de la situation de la personne.",
        detail: "La planche montre la comparaison entre un carnet et le calendrier officiel.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "Ministère de la Santé — Calendrier vaccinal",
      url: "https://sante.gouv.fr/prevention-en-sante/preserver-sa-sante/vaccination/calendrier-vaccinal",
    },
  },
  {
    id: "vaccineRecognition",
    title: "Reconnaître, répondre et garder une mémoire",
    paths: [
      "/corps-humain-et-sante/prevention-et-sante-publique/vaccination/principe-de-la-vaccination-et-immunite-collective",
    ],
    steps: [
      {
        label: "Présenter un antigène",
        caption:
          "La vaccination expose le système immunitaire à un antigène ou lui permet de le produire.",
        detail: "La forme en relief représente ce que certaines cellules apprennent à reconnaître.",
      },
      {
        label: "Construire une réponse",
        caption:
          "La réponse adaptative fait intervenir des cellules et, selon le cas, la production d’anticorps.",
        detail: "Les deux bras de l’anticorps reconnaissent des structures particulières.",
      },
      {
        label: "Garder une mémoire",
        caption:
          "Des cellules mémoire peuvent contribuer à une réponse plus rapide lors d’un contact ultérieur.",
        detail: "Les deux courbes comparent un premier contact et un rappel à titre qualitatif.",
      },
    ],
    limit: "Schémas pédagogiques hors échelle. Les cas représentés sont des exemples.",
    source: {
      title: "OMS — Fonctionnement des vaccins",
      url: "https://www.who.int/news-room/feature-stories/detail/how-do-vaccines-work",
    },
  },
  {
    id: "fractureSupport",
    title: "L’os et le rôle d’un soutien",
    paths: [
      "/sport-et-sciences-du-mouvement/physiologie-de-l-effort/blessures-et-prevention/immobiliser-fracture",
    ],
    steps: [
      {
        label: "La fracture dans le membre",
        caption: "Une fracture peut rendre douloureux le déplacement du membre.",
        detail:
          "La coupe localise l’os et la lésion sous la peau. Une fracture peut exister sans déformation visible.",
      },
      {
        label: "Réduire les mouvements",
        caption: "Un soutien limite les mouvements en attendant les secours.",
        detail:
          "Le dessin montre une position maintenue. Évite de redresser ou de déplacer le membre.",
      },
      {
        label: "Demander de l’aide",
        caption: "Une suspicion de fracture est à faire évaluer.",
        detail:
          "La radio représente l’examen éventuel. Un saignement important ou une blessure grave demande d’alerter rapidement.",
      },
    ],
    limit: "Schémas de principe. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Mayo Clinic — Premiers secours pour une fracture",
      url: "https://www.mayoclinic.org/first-aid/first-aid-fractures/basics/art-20056641",
    },
  },
  {
    id: "concussionRecognition",
    title: "Du choc à la décision de sortir",
    paths: [
      "/sport-et-sciences-du-mouvement/physiologie-de-l-effort/blessures-et-prevention/pourquoi-un-choc-a-la-tete-oblige-t-il-un-sportif-a-sortir-du-terrain",
    ],
    steps: [
      {
        label: "Le mouvement dans le crâne",
        caption: "Un choc de la tête ou du corps peut transmettre une accélération au cerveau.",
        detail: "Les flèches opposées montrent schématiquement un mouvement relatif.",
      },
      {
        label: "Des signes parfois discrets",
        caption: "Une commotion peut survenir sans perte de connaissance.",
        detail:
          "Les deux silhouettes sont debout. L’une présente un trouble de l’équilibre représenté par l’appui.",
      },
      {
        label: "Sortir et faire évaluer",
        caption: "Une suspicion de commotion impose de sortir de l’activité et d’être évalué.",
        detail:
          "Les deux itinéraires distinguent la sortie et la reprise encadrée, qui peut être ultérieure.",
      },
    ],
    limit: "Schémas de principe. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Gouvernement britannique — Recommandations sur la commotion dans le sport amateur",
      url: "https://www.gov.uk/government/news/landmark-concussion-guidance-for-grassroots-sport-published",
    },
  },
  {
    id: "ankleLigaments",
    title: "Ce qui se passe dans une entorse",
    paths: [
      "/sport-et-sciences-du-mouvement/physiologie-de-l-effort/blessures-et-prevention/soigner-entorse",
    ],
    steps: [
      {
        label: "La cheville en appui",
        caption: "Les ligaments contribuent à stabiliser les os de la cheville.",
        detail:
          "La bande claire représente un ligament qui relie deux os dans cette coupe de la cheville.",
      },
      {
        label: "Un ligament étiré",
        caption: "Une torsion peut distendre ou déchirer un ligament.",
        detail:
          "La coupe montre la même zone avec un trajet modifié. L’aspect extérieur ne suffit pas à apprécier la gravité.",
      },
      {
        label: "Faire évaluer la cheville",
        caption: "Le bilan permet d’écarter une fracture et d’adapter la reprise.",
        detail: "La planche associe un examen et un appui progressif selon l’avis professionnel.",
      },
    ],
    limit: "Schémas de principe. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Assurance Maladie — Entorse de la cheville",
      url: "https://www.ameli.fr/assure/sante/themes/entorse-cheville/bons-reflexes-que-faire",
    },
  },
  {
    id: "epoBloodEvidence",
    title: "Globules rouges et analyse antidopage",
    paths: [
      "/sport-et-sciences-du-mouvement/sport-et-societe/dopage/comment-l-epo-fait-elle-gagner-des-courses-et-comment-la-detecte-t-on",
    ],
    steps: [
      {
        label: "Une hormone et la moelle",
        caption: "L’érythropoïétine stimule la production de globules rouges.",
        detail:
          "Le rein et la coupe de moelle montrent la différence entre le lieu d’émission du signal et sa cible.",
      },
      {
        label: "Transport de l’oxygène",
        caption: "Les globules rouges transportent l’oxygène grâce à l’hémoglobine.",
        detail:
          "La coupe montre deux densités stylisées. Elle n’établit aucun dosage et ne représente pas une recommandation.",
      },
      {
        label: "Comparer des indices",
        caption:
          "Le contrôle peut s’appuyer sur une analyse et sur des variations biologiques au cours du temps.",
        detail:
          "Les tracés sont fictifs et expliquent la lecture de plusieurs résultats, sans fournir de seuil de contrôle.",
      },
    ],
    limit: "Schémas de principe. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Université allemande du sport de Cologne — Détection de l’EPO",
      url: "https://www.dshs-koeln.de/en/universitaet/organisation/institute-einrichtungen/institute-for-biochemistry/analyses-methods/epo-detection-method",
    },
  },
  {
    id: "dopingControlTrail",
    title: "Les étapes qui relient contrôle et décision",
    paths: ["/sport-et-sciences-du-mouvement/sport-et-societe/dopage/rapport-adrv-2023-dopage-ama"],
    steps: [
      {
        label: "Prélever",
        caption: "Un contrôle recueille un échantillon selon une procédure documentée.",
        detail: "Le flacon et la fiche représentent l’échantillon et la traçabilité.",
      },
      {
        label: "Analyser",
        caption: "Le laboratoire applique des méthodes validées à l’échantillon.",
        detail: "La planche représente l’examen d’un échantillon identifié sans le nom du sportif.",
      },
      {
        label: "Examiner le résultat",
        caption:
          "La gestion du résultat prend en compte les règles, les vérifications et la procédure.",
        detail:
          "La bifurcation rappelle qu’un résultat de laboratoire et une décision disciplinaire sont des étapes différentes.",
      },
    ],
    limit: "Schémas de principe. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Agence mondiale antidopage — Standards internationaux",
      url: "https://www.wada-ama.org/en/what-we-do/international-standards",
    },
  },
  {
    id: "potableEmergency",
    title: "L’eau claire et l’eau sûre",
    paths: [
      "/alimentation-et-nutrition/nutriments/eau-et-hydratation/purifier-eau-situation-urgence",
    ],
    steps: [
      {
        label: "Particules au fond",
        caption: "La décantation laisse descendre une partie des matières en suspension.",
        detail:
          "Le fond du verre retient les particules lourdes. Des microbes peuvent rester dans la partie limpide.",
      },
      {
        label: "Eau à gros bouillons",
        caption: "L’ébullition détruit les microbes susceptibles de rendre malade.",
        detail:
          "Les bulles signalent l’ébullition franche. Suis l’avis local sur les sources et leur traitement.",
      },
      {
        label: "Pollution chimique",
        caption: "Un polluant chimique peut subsister après ébullition.",
        detail:
          "Le bidon représente une pollution au carburant. On choisit une autre source d’eau sûre.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "CDC — Sécurité de l’eau en situation d’urgence",
      url: "https://www.cdc.gov/water-emergency/about/",
    },
  },
  {
    id: "antioxidantEvidence",
    title: "Trois façons d’observer les antioxydants",
    paths: [
      "/alimentation-et-nutrition/nutriments/micronutriments/antioxydants-mythes-et-realites",
    ],
    steps: [
      {
        label: "En laboratoire",
        caption: "Une molécule peut réagir avec un composé oxydant dans un essai.",
        detail:
          "La verrerie représente un essai chimique. Ce résultat ne suffit pas à prédire un effet chez une personne.",
      },
      {
        label: "Dans l’aliment",
        caption: "Un fruit apporte plusieurs composés à la fois.",
        detail:
          "La coupe rend visibles la peau, la chair et les pépins. Leur composition varie dans un même aliment.",
      },
      {
        label: "Dans un essai clinique",
        caption: "Un effet des compléments doit se mesurer chez les personnes étudiées.",
        detail:
          "La comparaison de groupes permet de tester un résultat de santé. Le croquis ne représente aucun résultat chiffré.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "NCCIH — Compléments d’antioxydants",
      url: "https://www.nccih.nih.gov/health/antioxidant-supplements-what-you-need-to-know",
    },
  },
  {
    id: "nutritionDefense",
    title: "De l’alimentation aux cellules immunitaires",
    paths: ["/alimentation-et-nutrition/nutrition-et-sante/nutrition-et-immunite"],
    steps: [
      {
        label: "Le repas",
        caption: "Les aliments apportent notamment des protéines et des micronutriments.",
        detail:
          "Les aliments varient d’un repas à l’autre. La planche représente les apports habituels.",
      },
      {
        label: "Les cellules",
        caption: "Des apports suffisants contribuent au fonctionnement normal de l’immunité.",
        detail:
          "Les traits relient les apports à une cellule. Le système immunitaire dépend aussi du sommeil, de l’état de santé et de nombreux autres facteurs.",
      },
      {
        label: "Apports insuffisants",
        caption: "Certaines carences peuvent perturber des fonctions immunitaires.",
        detail:
          "La courbe se stabilise pour rappeler que dépasser ses besoins n’assure pas davantage de protection.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "NIH — Nutrition et fonctions immunitaires",
      url: "https://ods.od.nih.gov/factsheets/ImmuneFunction-HealthProfessional/",
    },
  },
  {
    id: "dietInflammation",
    title: "L’assiette et les marqueurs inflammatoires",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/regimes-particuliers/alimentation-anti-inflammatoire",
    ],
    steps: [
      {
        label: "Le repas isolé",
        caption: "Une seule assiette donne une image partielle de l’alimentation.",
        detail: "Une même personne mange des aliments très différents au fil d’une semaine.",
      },
      {
        label: "Les habitudes",
        caption: "Les études peuvent comparer les habitudes sur plusieurs repas.",
        detail: "Les assiettes successives illustrent un profil alimentaire dans la durée.",
      },
      {
        label: "Ce que l’on mesure",
        caption: "Un marqueur sanguin permet d’étudier une réponse dans un groupe.",
        detail:
          "La courbe illustre l’idée d’un suivi. Elle ne représente ni un effet chiffré, ni un traitement.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "OMS — Alimentation saine",
      url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
    },
  },
  {
    id: "childhoodTable",
    title: "La table change avec l’âge",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/regimes-particuliers/alimentation-des-enfants",
    ],
    steps: [
      {
        label: "Découvrir les textures",
        caption: "Les textures et la taille des morceaux évoluent avec l’enfant.",
        detail:
          "Les trois cuillères comparent des textures. La progression dépend des compétences de l’enfant et des conseils de santé.",
      },
      {
        label: "Partager un repas",
        caption: "On peut proposer les mêmes aliments à table avec des portions adaptées.",
        detail:
          "L’assiette enfant reprend les aliments de l’assiette adulte dans une autre quantité.",
      },
      {
        label: "Respecter l’appétit",
        caption: "L’enfant apprend à repérer quand il a faim et quand il est rassasié.",
        detail:
          "Les deux assiettes représentent des appétits différents, qui peuvent aussi changer d’un repas à l’autre.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Santé publique France — Repères pour les enfants",
      url: "https://www.mangerbouger.fr/manger-mieux/a-tout-age-et-a-chaque-etape-de-la-vie/enfants-et-adolescents-de-4-a-17-ans/les-recommandations-alimentaires-pour-les-4-17-ans",
    },
  },
  {
    id: "athleteFuel",
    title: "L’alimentation autour de l’effort",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/regimes-particuliers/alimentation-du-sportif",
    ],
    steps: [
      {
        label: "Avant l’effort",
        caption: "Les glucides alimentaires contribuent aux réserves qui alimentent le mouvement.",
        detail:
          "La jauge stylisée représente les réserves de glycogène. Elle ne correspond à aucune quantité cible.",
      },
      {
        label: "Pendant l’effort",
        caption: "Les besoins en eau dépendent entre autres de l’effort et de la chaleur.",
        detail: "Le bidon et les gouttes représentent les apports et les pertes en eau.",
      },
      {
        label: "Après l’effort",
        caption:
          "Les apports alimentaires soutiennent la récupération et la réparation des tissus.",
        detail:
          "La coupe d’un faisceau rappelle que les protéines fournissent des acides aminés utiles à la réparation.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "ACSM et partenaires — Nutrition et performance",
      url: "https://pubmed.ncbi.nlm.nih.gov/26920240/",
    },
  },
  {
    id: "dietMentalHealth",
    title: "Comment étudier alimentation et humeur",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/regimes-particuliers/alimentation-et-sante-mentale",
    ],
    steps: [
      {
        label: "Observer une association",
        caption: "Les habitudes alimentaires et l’humeur peuvent évoluer ensemble.",
        detail:
          "Dans une étude d’observation, le revenu, la santé ou le sommeil peuvent aussi expliquer une partie de la relation.",
      },
      {
        label: "Comparer deux groupes",
        caption:
          "Un essai compare l’évolution de groupes qui reçoivent des accompagnements différents.",
        detail:
          "Les deux lignes représentent des groupes, avec une mesure initiale et une mesure finale.",
      },
      {
        label: "Interpréter un résultat",
        caption: "Un résultat d’étude dépend du groupe, du suivi et des mesures utilisés.",
        detail:
          "La loupe montre la zone observée. Elle rappelle que l’alimentation peut être étudiée en complément d’une prise en charge.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Jacka et coll. — Essai clinique SMILES",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5282719/",
    },
  },
  {
    id: "pregnancyNutrition",
    title: "La grossesse, trois enjeux alimentaires",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/regimes-particuliers/alimentation-pendant-la-grossesse",
    ],
    steps: [
      {
        label: "Des besoins qui évoluent",
        caption: "Les besoins de la mère et du fœtus changent au cours de la grossesse.",
        detail:
          "Les profils sont des repères de progression. Ils ne fixent aucune quantité à manger.",
      },
      {
        label: "Des nutriments à suivre",
        caption: "Le folate et le fer font partie des sujets discutés avec les professionnels.",
        detail:
          "Le carnet et l’assiette montrent deux rôles distincts, le suivi et l’alimentation quotidienne.",
      },
      {
        label: "Des aliments à sécuriser",
        caption:
          "Les précautions réduisent notamment les risques de listériose et de toxoplasmose.",
        detail:
          "Le thermomètre et la planche rappellent l’importance de la maîtrise du froid et de l’hygiène.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Santé publique France — Alimentation pendant la grossesse",
      url: "https://www.mangerbouger.fr/content/show/2263/file/DT05-535-26B%20BROCHURE_40p_GROSSESSE_E3_om_accessible_v2_bd.pdf",
    },
  },
  {
    id: "fastingWindow",
    title: "Fenêtre alimentaire et quantité",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/regimes-particuliers/jeune-intermittent",
    ],
    steps: [
      {
        label: "Une journée sur un cadran",
        caption: "Une fenêtre alimentaire correspond à des heures possibles de repas.",
        detail: "Le secteur coloré illustre une fenêtre de huit heures à titre d’exemple.",
      },
      {
        label: "Deux horaires",
        caption: "Modifier les horaires peut laisser la quantité totale identique.",
        detail: "Les mêmes trois repas ont été déplacés sur un cadran plus resserré.",
      },
      {
        label: "Deux apports",
        caption: "Le nombre et la taille des repas peuvent aussi modifier les apports.",
        detail:
          "Les trois disques représentent des quantités fictives sur deux journées. Le dessin n’est pas une consigne de jeûne.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Dote-Montero et coll. — Essai sur les horaires alimentaires",
      url: "https://pubmed.ncbi.nlm.nih.gov/39973006/",
    },
  },
  {
    id: "sleepAndMeals",
    title: "Ce qui relie les repas et le sommeil",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/regimes-particuliers/nutrition-et-sommeil",
    ],
    steps: [
      {
        label: "Un signal du soir",
        caption: "L’alternance du jour et de la nuit aide à caler le rythme veille-sommeil.",
        detail: "Le cadran situe le repas parmi plusieurs signaux qui changent le soir.",
      },
      {
        label: "Caféine et vigilance",
        caption: "La caféine peut retarder le sommeil, selon la quantité et l’heure.",
        detail:
          "Le changement de courbe illustre une vigilance qui peut rester élevée plus tard dans la soirée.",
      },
      {
        label: "Une relation à double sens",
        caption: "Le sommeil peut aussi influer sur l’appétit et les choix alimentaires.",
        detail: "Deux flèches distinctes relient la nuit à la table du lendemain.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Gardiner et coll. — Essai sur la caféine et le sommeil",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11985402/",
    },
  },
  {
    id: "ageingNutrition",
    title: "Vieillir et préserver ses apports",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/regimes-particuliers/nutrition-et-vieillissement",
    ],
    steps: [
      {
        label: "Les protéines du repas",
        caption: "Une alimentation variée donne plusieurs occasions d’apporter des protéines.",
        detail:
          "Les aliments représentés sont des exemples. L’assiette ne fixe pas de portion individuelle.",
      },
      {
        label: "Appétit et portions",
        caption: "Une baisse d’appétit peut réduire les apports au fil des repas.",
        detail:
          "Les trois petites assiettes montrent visuellement la place d’autres occasions de manger.",
      },
      {
        label: "Force et alimentation",
        caption: "L’activité et la nutrition contribuent ensemble au maintien de la force.",
        detail:
          "Les fibres du muscle sont mises en regard d’un mouvement ordinaire, se relever d’une chaise.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "OMS — Alimentation au cours de la vie",
      url: "https://www.who.int/health-topics/healthy-diet",
    },
  },
  {
    id: "fodmapReintroduction",
    title: "De l’ajustement aux aliments tolérés",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/regimes-particuliers/regime-low-fodmap",
    ],
    steps: [
      {
        label: "Repérer la fermentation",
        caption:
          "Certains glucides sont fermentés par des microbes du côlon, avec production de gaz.",
        detail:
          "Les bulles représentent une partie de ce qui peut expliquer les symptômes selon la personne.",
      },
      {
        label: "Tester par étapes",
        caption: "Une réintroduction organisée aide à repérer les familles et quantités tolérées.",
        detail:
          "Sur la fiche, une seule colonne change à la fois. Les quantités ne figurent pas sur cette illustration.",
      },
      {
        label: "Personnaliser",
        caption: "Le régime à long terme réintègre ce que la personne tolère.",
        detail:
          "Les assiettes se diversifient à nouveau. La démarche est adaptée avec un professionnel.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Université Monash — Les trois phases de la démarche FODMAP",
      url: "https://www.monashfodmap.com/blog/3-phases-low-fodmap-diet/",
    },
  },
  {
    id: "weeklyFoodGuide",
    title: "Les repères à l’échelle de la semaine",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/reperes-nutritionnels/reperes-nutritionnels-anses",
    ],
    steps: [
      {
        label: "Plusieurs familles",
        caption: "Des aliments différents apportent des nutriments et des fibres différents.",
        detail:
          "Les secteurs illustrent la variété. Ils ne correspondent pas à des pourcentages officiels.",
      },
      {
        label: "La fréquence",
        caption: "Certains repères s’apprécient sur une semaine entière.",
        detail:
          "Le calendrier représente des occasions espacées, avec des repas différents autour.",
      },
      {
        label: "Transformer un choix",
        caption: "Remplacer un aliment dans un repas peut aider à varier l’ensemble.",
        detail:
          "Deux assiettes gardent la même structure. Les grains changent afin d’illustrer un remplacement concret.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Anses — Repères et alimentation",
      url: "https://www.anses.fr/fr/thematique/alimentation-humaine",
    },
  },
  {
    id: "foodborneExposure",
    title: "Du plat au signalement",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/securite-alimentaire/intoxications-alimentaires",
    ],
    steps: [
      {
        label: "Contamination invisible",
        caption: "Un aliment peut contenir des agents dangereux malgré son aspect habituel.",
        detail:
          "La loupe révèle une contamination symbolique. Les microbes du dessin ne sont pas identifiables à l’œil nu.",
      },
      {
        label: "Exposition commune",
        caption: "Plusieurs personnes peuvent avoir mangé le même plat.",
        detail: "Les flèches partent d’une seule assiette et rejoignent trois personnes.",
      },
      {
        label: "Chercher le point commun",
        caption: "Les enquêteurs peuvent comparer les repas et l’heure des symptômes.",
        detail: "La frise rapproche les observations sans attribuer la cause à elle seule.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Anses — Toxi-infections alimentaires",
      url: "https://www.anses.fr/fr/article/toxi-infections-alimentaires-quels-sont-les-risques-et-comment-les-prevenir",
    },
  },
  {
    id: "canningSafety",
    title: "À l’intérieur d’un bocal fermé",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/securite-alimentaire/la-securite-alimentaire-des-conserves-maison",
    ],
    steps: [
      {
        label: "Un bocal fermé",
        caption: "Un bocal étanche contient peu d’oxygène après conservation.",
        detail: "La coupe met en évidence l’espace au-dessus des aliments et la fermeture.",
      },
      {
        label: "Les conditions de conservation",
        caption: "L’acidité et le procédé utilisé comptent pour le risque de botulisme.",
        detail:
          "Deux bocaux d’aspect similaire peuvent exiger des procédés différents. Les barres ne constituent pas une recette.",
      },
      {
        label: "Un risque invisible",
        caption: "L’aspect, l’odeur et le goût ne permettent pas de déclarer un bocal sûr.",
        detail:
          "Une loupe illustre ce que les sens ne révèlent pas. Ne goûte pas un produit suspect.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "OMS — Botulisme",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/botulism",
    },
  },
  {
    id: "foragedLookalikes",
    title: "Deux feuilles qui se ressemblent",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/securite-alimentaire/la-securite-alimentaire-des-plantes-sauvages-comestibles",
    ],
    steps: [
      {
        label: "Observer le port",
        caption: "L’ail des ours et le colchique peuvent être confondus au stade des feuilles.",
        detail:
          "Le dessin montre deux formes botaniques simplifiées sans fournir de clé d’identification.",
      },
      {
        label: "Une récolte mélangée",
        caption: "Une plante toxique peut être emportée avec des plantes recherchées.",
        detail: "Le panier contient plusieurs feuilles que la récolte a séparées de leur plante.",
      },
      {
        label: "Garder les indices",
        caption: "Une photo de la plante entière peut aider à l’identifier.",
        detail:
          "Le cadrage garde les feuilles, la tige et le milieu. En cas de doute, on s’abstient de consommer.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Anses — Confusion entre colchique et ail des ours",
      url: "https://www.anses.fr/fr/actualite/actu-confusion-colchique-ail-des-ours",
    },
  },
  {
    id: "grainMycotoxins",
    title: "Le grain, la moisissure et la toxine",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/securite-alimentaire/mycotoxines-moisissures-dangereuses",
    ],
    steps: [
      {
        label: "Dans le lot",
        caption: "Certaines moisissures colonisent les grains au champ ou au stockage.",
        detail:
          "Le dessin montre des filaments qui s’étendent entre des grains. Les conditions de croissance varient.",
      },
      {
        label: "Ce que l’on détecte",
        caption: "Une mycotoxine est une substance produite par certains champignons.",
        detail: "La loupe distingue les filaments des points qui représentent la substance.",
      },
      {
        label: "Contrôler un lot",
        caption: "Le prélèvement et l’analyse servent à contrôler les teneurs.",
        detail:
          "Un échantillon se compare à une référence. Le dessin ne donne aucun seuil applicable.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "OMS — Mycotoxines",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/mycotoxins",
    },
  },
  {
    id: "foodContact",
    title: "D’un emballage au système hormonal",
    paths: [
      "/alimentation-et-nutrition/regimes-et-recommandations/securite-alimentaire/perturbateurs-endocriniens-alimentation",
    ],
    steps: [
      {
        label: "Surfaces en contact",
        caption: "Des substances provenant d’un matériau peuvent migrer dans un aliment.",
        detail:
          "La coupe montre le matériau, sa surface et l’aliment. La migration dépend du matériau et des conditions.",
      },
      {
        label: "Circulation dans le corps",
        caption:
          "Parmi les substances auxquelles on est exposé, certaines peuvent interférer avec le système hormonal.",
        detail:
          "Hormone et autre substance ont des couleurs différentes. Le dessin présente une interférence possible.",
      },
      {
        label: "Observer l’exposition",
        caption: "L’exposition totale peut venir de plusieurs sources au fil du temps.",
        detail:
          "Trois flèches convergent vers un relevé. Cette illustration n’estime aucune exposition individuelle.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "Anses — Matériaux au contact des aliments",
      url: "https://www.anses.fr/fr/article/materiaux-contact-aliments-definition-encadrement",
    },
  },
  {
    id: "fermentedFoods",
    title: "Ce que change une fermentation",
    paths: ["/alimentation-et-nutrition/technologies-alimentaires/fermentation/aliments-fermentes"],
    steps: [
      {
        label: "Partir d’un aliment",
        caption: "Les aliments de départ donnent des milieux différents aux microbes.",
        detail:
          "Le lait et le chou illustrent deux exemples. Ils ne mobilisent pas forcément les mêmes espèces.",
      },
      {
        label: "Suivre les transformations",
        caption: "Des microbes transforment certains composés et modifient l’aliment.",
        detail:
          "La loupe met en évidence des bulles, des acides ou un changement de texture selon le produit.",
      },
      {
        label: "Selon le produit",
        caption: "Le nombre de microbes vivants peut changer après une transformation ultérieure.",
        detail:
          "Les deux bocaux ont des états différents. Un aliment fermenté n’est pas automatiquement un probiotique.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "ISAPP — Consensus sur les aliments fermentés",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7925329/",
    },
  },
  {
    id: "cassavaSafety",
    title: "Le manioc et ses composés naturels",
    paths: [
      "/alimentation-et-nutrition/technologies-alimentaires/fermentation/pourquoi-faut-il-preparer-le-manioc-avant-de-le-manger",
    ],
    steps: [
      {
        label: "Sous la peau",
        caption: "La racine de manioc peut contenir des composés cyanogènes.",
        detail:
          "La coupe montre une racine type. La teneur varie selon la variété et les conditions de culture.",
      },
      {
        label: "Pendant la transformation",
        caption: "Certains procédés réduisent ces composés par plusieurs mécanismes.",
        detail:
          "Le dessin distingue la séparation de matière et les transformations. Il ne constitue pas une procédure de préparation.",
      },
      {
        label: "Après traitement",
        caption: "La sûreté du produit dépend du procédé complet et du contrôle.",
        detail:
          "Le produit transformé et l’échantillon sont représentés séparément pour distinguer l’apparence et la mesure.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "OMS — Toxines naturelles dans l’alimentation",
      url: "https://www.who.int/news-room/fact-sheets/detail/natural-toxins-in-food",
    },
  },
  {
    id: "edibleInsects",
    title: "De l’élevage au produit alimentaire",
    paths: [
      "/alimentation-et-nutrition/technologies-alimentaires/transformation-industrielle/insectes-comestibles",
    ],
    steps: [
      {
        label: "Identifier l’espèce",
        caption: "Les propriétés d’un insecte alimentaire dépendent notamment de l’espèce.",
        detail: "Le grillon adulte et la larve du ténébrion ont des silhouettes distinctes.",
      },
      {
        label: "Comparer les productions",
        caption: "Les ressources varient avec le milieu et les conditions de production.",
        detail:
          "Deux plateaux d’élevage ont des flux différents. Le dessin ne donne pas un bilan chiffré.",
      },
      {
        label: "Transformer et étiqueter",
        caption: "La forme du produit peut changer, et le risque allergique reste à considérer.",
        detail:
          "Les morceaux et la farine se trouvent dans des contenants différents. L’étiquette indique la provenance du produit.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "FAO — Insectes pour l’alimentation humaine",
      url: "https://www.fao.org/edible-insects/home/insects-for-food/en",
    },
  },
  {
    id: "cellCulturedFood",
    canvasHeight: 230,
    title: "Des cellules au tissu cultivé",
    paths: [
      "/alimentation-et-nutrition/technologies-alimentaires/transformation-industrielle/viande-cultivee",
    ],
    steps: [
      {
        label: "Prélever des cellules",
        caption: "La culture débute avec des cellules animales prélevées.",
        detail: "La loupe montre quelques cellules dans un milieu qui les entoure.",
      },
      {
        label: "Augmenter le nombre",
        caption: "Les cellules peuvent se multiplier dans un équipement de culture.",
        detail:
          "Le dessin met l’accent sur la circulation du milieu. Il ne montre aucun paramètre de fabrication.",
      },
      {
        label: "Former le produit",
        caption:
          "La texture dépend de la façon dont on organise les cellules et les autres ingrédients.",
        detail:
          "La coupe sépare la matière cultivée de l’assemblage final, qui varie selon le produit.",
      },
    ],
    limit:
      "Illustrations de principe, hors échelle. Les proportions et les courbes sont qualitatives.",
    source: {
      title: "FAO et OMS — Sécurité des aliments issus de culture cellulaire",
      url: "https://www.who.int/publications/i/item/9789240070943",
    },
  },
  {
    id: "vehicleSecurityZones",
    canvasHeight: 230,
    title: "Des frontières dans la voiture connectée",
    paths: ["/automobile/securite-et-conduite/voitures-connectees-cybersecurite"],
    steps: [
      {
        label: "Séparer des fonctions",
        caption: "La voiture peut isoler des fonctions de sécurité et des services connectés.",
        detail:
          "La coupe situe deux zones logiques. Leur emplacement ne reprend aucun modèle réel.",
      },
      {
        label: "Contrôler les échanges",
        caption: "Des échanges entre fonctions peuvent être filtrés.",
        detail:
          "La passerelle représente un contrôle défensif. Les itinéraires illustrés sont fictifs.",
      },
      {
        label: "Vérifier les mises à jour",
        caption: "Le véhicule peut vérifier l’origine et l’intégrité d’une mise à jour.",
        detail: "Le paquet et son sceau montrent ce que vérifie le système avant l’installation.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "CEE-ONU — Règlements de cybersécurité et de mise à jour des véhicules",
      url: "https://unece.org/transport/vehicle-regulations-wp29/standards/addenda-1958-agreement-regulations-141-160",
    },
  },
  {
    id: "newsFeedDiscovery",
    title: "Où une nouvelle est rencontrée",
    paths: [
      "/communication-et-medias/medias-numeriques/reseaux-sociaux/pourquoi-les-jeunes-s-informent-ils-surtout-sur-les-reseaux-sociaux",
    ],
    steps: [
      {
        label: "Dans un fil",
        caption: "Une nouvelle peut apparaître au milieu de contenus de divertissement.",
        detail: "L’écran montre un exemple fictif de fil, sans généraliser à tous les jeunes.",
      },
      {
        label: "Via une personne suivie",
        caption: "Une vidéo ou une personne suivie peut servir d’entrée vers l’information.",
        detail: "L’étiquette sépare la personne qui parle de la source dont elle parle.",
      },
      {
        label: "Retrouver la publication",
        caption:
          "Consulter le reportage ou le document d’origine permet de retrouver son contexte.",
        detail:
          "Les vues rapprochent une publication et son extrait sans leur attribuer la même information.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Reuters Institute — Étude des jeunes publics de l’information",
      url: "https://reutersinstitute.politics.ox.ac.uk/understanding-young-news-audiences-time-rapid-change",
    },
  },
  {
    id: "chemicalPlantFlow",
    title: "Trois opérations dans une usine chimique",
    paths: ["/industries/industrie-lourde/chimie-industrielle/chimie-industrielle-mondiale-enjeux"],
    steps: [
      {
        label: "Entrer et transformer",
        caption: "Les matières entrent dans un équipement où une réaction peut les transformer.",
        detail:
          "Les couleurs distinguent les flux. La planche ne décrit aucun procédé industriel particulier.",
      },
      {
        label: "Séparer les produits",
        caption: "Le mélange obtenu peut comporter des produits et des matières à séparer.",
        detail:
          "La colonne illustre deux sorties. Elle représente un principe sans conditions de fabrication.",
      },
      {
        label: "Récupérer une partie",
        caption: "Certains ateliers récupèrent une matière pour la réutiliser.",
        detail:
          "Le retour part d’une sortie et rejoint l’entrée. Les pertes et résidus ont un autre trajet.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "EPA — Opérations de réaction et de séparation en chimie industrielle",
      url: "https://www3.epa.gov/airquality/ctg_act/199308_voc_epa450_4-91-031_reactor_distillation_socmi.pdf",
    },
  },
  {
    id: "encryptionViews",
    title: "Message clair, message chiffré et clé",
    paths: [
      "/micro-informatique-et-informatique/reseaux-et-securite/chiffrement/chiffrement-et-vie-privee",
    ],
    steps: [
      {
        label: "Avant le chiffrement",
        caption: "Un fichier clair peut être lu avec le logiciel approprié.",
        detail:
          "Les lignes de la feuille représentent les informations qu’un lecteur peut retrouver dans le document.",
      },
      {
        label: "Pendant le transport",
        caption:
          "Un système de chiffrement transforme le message pour qu’un destinataire autorisé puisse le récupérer.",
        detail:
          "Les signes illisibles sont symboliques. Le vrai fichier chiffré est une suite de données.",
      },
      {
        label: "Après déchiffrement",
        caption: "Le destinataire retrouve le message avec le matériel cryptographique approprié.",
        detail: "Deux documents reprennent la même forme pour montrer que leur contenu correspond.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "NIST — Cryptographie à clé publique",
      url: "https://csrc.nist.gov/glossary/term/public_key_cryptography",
    },
  },
  {
    id: "rsaEnvelope",
    title: "Une clé publique et une clé de session",
    paths: [
      "/micro-informatique-et-informatique/reseaux-et-securite/chiffrement/comment-rsa-permet-il-d-echanger-un-secret-sans-s-etre-vu-avant",
    ],
    steps: [
      {
        label: "Vérifier la clé publique",
        caption: "L’expéditeur doit pouvoir se fier à la clé publique du destinataire.",
        detail: "Le sceau représente la vérification du lien entre l’identité et la clé.",
      },
      {
        label: "Protéger la clé de session",
        caption: "Un mécanisme de chiffrement RSA peut protéger une petite clé de session.",
        detail:
          "La clé courte entre dans une enveloppe cryptographique. Le dessin ne décrit aucun paramètre de mise en œuvre.",
      },
      {
        label: "Deux usages différents",
        caption:
          "La clé récupérée de l’enveloppe sert ensuite au chiffrement symétrique des données.",
        detail:
          "L’enveloppe et le document restent distincts. De nombreux protocoles utilisent d’autres méthodes d’établissement de clé.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "RFC 8017 — Spécifications RSA",
      url: "https://www.rfc-editor.org/info/rfc8017/",
    },
  },
  {
    id: "defensiveSecurityLayers",
    title: "Trois protections informatiques distinctes",
    paths: [
      "/micro-informatique-et-informatique/reseaux-et-securite/cybersecurite/ampleur-cyberattaques-mondiales",
    ],
    steps: [
      {
        label: "Réduire l’exposition",
        caption: "Les mises à jour corrigent des vulnérabilités connues.",
        detail:
          "La couche renforcée figure une correction. L’illustration ne montre aucun chemin d’attaque.",
      },
      {
        label: "Protéger un compte",
        caption: "Une authentification avec un facteur supplémentaire ajoute une vérification.",
        detail:
          "Le téléphone et l’écran représentent deux éléments utilisés pour établir l’identité.",
      },
      {
        label: "Pouvoir restaurer",
        caption: "Une sauvegarde séparée et restaurable aide à récupérer après un incident.",
        detail:
          "Le trajet va de la copie vers un environnement sain, sans dépendre de la copie touchée.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "NIST — Prévention et traitement des incidents liés aux programmes malveillants",
      url: "https://csrc.nist.gov/pubs/sp/800/83/r1/final",
    },
  },
  {
    id: "antivirusSignals",
    title: "Ce qu’un antivirus peut observer",
    paths: [
      "/micro-informatique-et-informatique/reseaux-et-securite/cybersecurite/comment-un-antivirus-repere-t-il-un-programme-malveillant",
    ],
    steps: [
      {
        label: "Comparer une empreinte",
        caption: "Une détection peut reposer sur des correspondances avec des signatures connues.",
        detail:
          "Les bandes servent d’images d’empreintes. Elles ne représentent pas d’octets réels.",
      },
      {
        label: "Observer un comportement",
        caption: "Certains outils examinent aussi le comportement d’un programme.",
        detail:
          "Le graphe représente des événements observés. Une observation seule ne démontre pas la malveillance.",
      },
      {
        label: "Isoler et examiner",
        caption: "L’outil peut placer un fichier suspect en quarantaine.",
        detail:
          "Le second compartiment est séparé du premier. La mise à l’écart donne le temps d’examiner le signal.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "NIST — Prévention et traitement des incidents liés aux programmes malveillants",
      url: "https://csrc.nist.gov/pubs/sp/800/83/r1/final",
    },
  },
  {
    id: "rnaCropAssessment",
    title: "Mesurer l’effet d’un produit à base d’ARN",
    paths: [
      "/sciences-du-vivant-appliquees/agronomie/agriculture-durable/comment-un-brin-d-arn-pulverise-sur-une-culture-peut-il-neutraliser-un-ravageur",
    ],
    steps: [
      {
        label: "Observer un effet ciblé",
        caption:
          "L’interférence par ARN peut diminuer l’expression d’un gène dans un organisme sensible.",
        detail:
          "La planche montre un signal qui diminue dans un modèle abstrait. Aucun organisme ni protocole n’est représenté à l’échelle.",
      },
      {
        label: "Comparer les organismes",
        caption: "Le devenir du produit et les réponses varient selon les espèces et le contexte.",
        detail:
          "Les silhouettes distinguent les organismes pris en compte dans l’évaluation. La sélectivité se vérifie.",
      },
      {
        label: "Examiner le milieu",
        caption: "L’évaluation considère aussi le devenir du produit dans le milieu.",
        detail: "Le sol, l’eau et la végétation figurent des compartiments à observer.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "OCDE — Évaluation environnementale des produits à base d’ARN",
      url: "https://www.oecd.org/en/publications/considerations-for-the-environmental-risk-assessment-of-the-application-of-sprayed-or-externally-applied-ds-rna-based-pesticides_576d9ebb-en.html",
    },
  },
  {
    id: "plantSelectionComparison",
    title: "Du caractère recherché à la variété testée",
    paths: [
      "/sciences-du-vivant-appliquees/agronomie/selection-vegetale/comment-l-edition-du-genome-change-t-elle-la-facon-de-creer-de-nouvelles-varietes-de-plantes",
    ],
    steps: [
      {
        label: "Voir la diversité",
        caption: "Une population végétale peut présenter des caractères différents.",
        detail:
          "Les épis diffèrent par la forme et la hauteur. Ces différences sont illustratives.",
      },
      {
        label: "Distinguer deux démarches",
        caption:
          "Le croisement mélange des héritages, tandis que l’édition touche une partie ciblée du génome.",
        detail:
          "Un réseau et un repère local distinguent les démarches sans représenter une manipulation.",
      },
      {
        label: "Tester le caractère",
        caption: "Les essais comparent les plantes dans plusieurs conditions.",
        detail:
          "Les deux parcelles montrent pourquoi une observation doit être située dans son milieu.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "INRAE — Reproduction des plantes et sélection",
      url: "https://www.inrae.fr/actualites/comprendre-reproduction-plantes-ameliorer-strategies-selection-vegetale",
    },
  },
  {
    id: "seedLifeCycle",
    title: "La graine entre récolte et germination",
    paths: [
      "/sciences-du-vivant-appliquees/agronomie/selection-vegetale/produire-conserver-semences",
    ],
    steps: [
      {
        label: "De la fleur au fruit",
        caption: "Une graine se forme dans le fruit après la reproduction de la plante.",
        detail: "La coupe de l’exemple localise les graines à l’intérieur du fruit.",
      },
      {
        label: "Conserver un lot",
        caption: "L’humidité et les conditions de stockage influencent la conservation.",
        detail: "Les sachets séparent les lots. La meilleure méthode dépend de l’espèce.",
      },
      {
        label: "Vérifier la germination",
        caption: "Un test de germination donne un indice sur la viabilité d’un lot.",
        detail: "Les germinations visibles constituent un exemple fictif, sans taux attendu.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "FAO — Conservation et multiplication des cultures",
      url: "https://www.fao.org/family-farming/detail/en/c/1616652/",
    },
  },
  {
    id: "plantBreedingTrials",
    title: "Comment comparer deux plantes candidates",
    paths: [
      "/sciences-du-vivant-appliquees/agronomie/selection-vegetale/selection-vegetale-methodes-traditionnelles-modernes",
    ],
    steps: [
      {
        label: "Choisir un caractère",
        caption: "Le caractère recherché dépend de l’usage et du milieu.",
        detail:
          "Les épis montrent deux formes possibles. Une forme ne rend pas la plante meilleure partout.",
      },
      {
        label: "Comparer au champ",
        caption: "Des essais permettent d’observer les plantes dans des conditions comparables.",
        detail:
          "Deux parcelles voisines reçoivent ici la même lumière. Le croquis ne donne aucun rendement.",
      },
      {
        label: "Vérifier sur plusieurs sites",
        caption: "Un caractère peut changer d’expression avec le milieu.",
        detail: "La carte relie les essais, dont les observations peuvent différer.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "INRAE — Reproduction des plantes et sélection",
      url: "https://www.inrae.fr/actualites/comprendre-reproduction-plantes-ameliorer-strategies-selection-vegetale",
    },
  },
  {
    id: "genomicPlantLaw",
    title: "Distinguer description génétique et classement",
    paths: [
      "/sciences-du-vivant-appliquees/agronomie/selection-vegetale/une-plante-modifiee-sans-adn-etranger-est-elle-un-ogm-aux-yeux-de-l-europe",
    ],
    steps: [
      {
        label: "Décrire le changement",
        caption: "L’absence d’ADN étranger est un élément de description du produit.",
        detail:
          "Le repère montre la zone concernée. La description seule ne remplace pas l’examen des critères juridiques.",
      },
      {
        label: "Lire les critères européens",
        caption:
          "Le règlement européen sur certaines NTG distingue des catégories soumises à des règles différentes.",
        detail:
          "Deux dossiers figurent les catégories et leurs examens. Le texte fixe aussi un calendrier d’application.",
      },
      {
        label: "Situer la décision",
        caption: "Une décision dépend du produit, du cadre applicable et de la date.",
        detail:
          "Le calendrier et le dossier sont distincts pour rappeler le rôle des dates d’application.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "EUR-Lex — Règlement sur certaines nouvelles techniques génomiques",
      url: "https://eur-lex.europa.eu/eli/reg/2026/1388/oj?locale=fr",
    },
  },
  {
    id: "syntheticBiologyGovernance",
    title: "De la fonction étudiée à la preuve",
    paths: [
      "/sciences-du-vivant-appliquees/biotechnologies/biologie-de-synthese/biologie-de-synthese-applications-recentes",
    ],
    steps: [
      {
        label: "Décrire une fonction",
        caption:
          "La biologie de synthèse étudie ou conçoit des fonctions dans des systèmes biologiques.",
        detail: "Les entrées et la sortie du schéma représentent une fonction en termes abstraits.",
      },
      {
        label: "Comparer le résultat attendu",
        caption: "Un modèle et un résultat expérimental peuvent différer.",
        detail:
          "Les tracés qualitatifs séparent prédiction et observation, sans représenter d’organisme ni de procédure.",
      },
      {
        label: "Encadrer la recherche",
        caption: "Les risques et l’usage prévu entrent dans l’évaluation de certains travaux.",
        detail: "Les dossiers symbolisent des questions de sécurité et de responsabilité.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "NHGRI — Biologie de synthèse",
      url: "https://www.genome.gov/about-genomics/policy-issues/Synthetic-Biology",
    },
  },
  {
    id: "fermentationCarbonPaths",
    title: "Deux transformations d’un sucre",
    paths: [
      "/sciences-du-vivant-appliquees/biotechnologies/biologie-de-synthese/fermentation-biotechnologie-ancienne",
    ],
    steps: [
      {
        label: "Suivre le sucre",
        caption: "Les microbes peuvent utiliser les sucres d’un aliment.",
        detail:
          "Le grain représente un aliment qui contient des composés utilisables par certains microbes.",
      },
      {
        label: "Observer le gaz",
        caption: "Certaines fermentations produisent du gaz carbonique.",
        detail: "Les bulles montrent un produit de transformation, sans indiquer de recette.",
      },
      {
        label: "Observer l’acidification",
        caption: "Une fermentation lactique produit notamment de l’acide lactique.",
        detail:
          "L’échelle stylisée indique un changement d’acidité. Tous les aliments ne changent pas de la même façon.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "ISAPP — Consensus sur les aliments fermentés",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7925329/",
    },
  },
  {
    id: "geneTherapyFollowup",
    title: "Pourquoi le traitement réactive une protéine",
    paths: [
      "/sciences-du-vivant-appliquees/biotechnologies/genie-genetique/casgevy-premiere-therapie-crispr",
    ],
    steps: [
      {
        label: "Une forme de l’hémoglobine",
        caption: "L’hémoglobine fœtale et l’hémoglobine adulte diffèrent.",
        detail:
          "Les couleurs symbolisent deux formes de la protéine, sans représentation moléculaire à l’échelle.",
      },
      {
        label: "Un objectif thérapeutique",
        caption: "Casgevy vise à augmenter la production d’hémoglobine fœtale.",
        detail:
          "La coupe de sang figure l’effet recherché. Elle ne montre aucune procédure de modification génétique.",
      },
      {
        label: "Un suivi spécialisé",
        caption: "L’évaluation porte sur l’effet recherché et sur les risques du traitement.",
        detail:
          "La frise montre des points de suivi. Les décisions de prise en charge appartiennent aux équipes spécialisées.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Agence européenne des médicaments — Casgevy",
      url: "https://www.ema.europa.eu/en/medicines/human/EPAR/casgevy",
    },
  },
  {
    id: "crisprOutcomes",
    title: "Localiser un changement, puis vérifier son effet",
    paths: [
      "/sciences-du-vivant-appliquees/biotechnologies/genie-genetique/crispr-comment-ca-marche",
    ],
    steps: [
      {
        label: "Repérer une zone",
        caption: "Un outil d’édition peut viser une zone définie du génome.",
        detail: "Le trait et la loupe situent un endroit dans un dessin fictif sans séquence.",
      },
      {
        label: "Comparer les résultats",
        caption: "Le résultat peut différer selon les cellules et la façon dont l’ADN est réparé.",
        detail:
          "La planche compare plusieurs états stylisés de la même zone, sans représenter de procédure.",
      },
      {
        label: "Vérifier le résultat",
        caption: "Les chercheurs vérifient les changements observés et leur effet.",
        detail:
          "Le rapprochement de trois relevés distingue ce qui était cherché de ce qui a été observé.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "NHGRI — Glossaire CRISPR",
      url: "https://www.genome.gov/genetics-glossary/CRISPR",
    },
  },
  {
    id: "mammothAncientDna",
    title: "Ce que l’ADN ancien permet de reconstituer",
    paths: [
      "/sciences-du-vivant-appliquees/biotechnologies/genie-genetique/la-de-extinction-du-mammouth-promesses-et-limites",
    ],
    steps: [
      {
        label: "Un fossile fragmentaire",
        caption: "L’ADN conservé dans un fossile est généralement fragmentaire.",
        detail:
          "La coupe situe un matériau prélevé sur une dent fossile. Les traits ne sont pas des données réelles.",
      },
      {
        label: "Reconstituer par comparaison",
        caption: "Des fragments peuvent être comparés à d’autres données génétiques.",
        detail:
          "Les bandes se recouvrent partiellement. Elles montrent des correspondances et des lacunes.",
      },
      {
        label: "Un génome et un animal",
        caption: "Une reconstitution de génome apporte des connaissances sur un animal disparu.",
        detail: "La silhouette distingue un modèle de données d’une population animale vivante.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Van der Valk et coll. — ADN ancien des mammouths",
      url: "https://www.nature.com/articles/s41586-021-03224-9",
    },
  },
  {
    id: "penicillinObservation",
    canvasHeight: 230,
    title: "Ce que Fleming a vu dans une boîte",
    paths: ["/sciences-du-vivant-appliquees/medecine/pharmacologie/decouverte-penicilline"],
    steps: [
      {
        label: "Observer une différence",
        caption:
          "En présence d’une moisissure, une zone autour d’elle présentait moins de croissance bactérienne.",
        detail: "Le centre de la boîte représente la moisissure. La couronne reste plus claire.",
      },
      {
        label: "Mettre l’idée à l’épreuve",
        caption: "Une zone claire suggère un effet à vérifier.",
        detail:
          "Deux boîtes stylisées distinguent une observation et une comparaison. La planche ne décrit aucune mise en culture.",
      },
      {
        label: "Du résultat au médicament",
        caption:
          "La découverte, la mise au point et l’usage du médicament sont des étapes distinctes.",
        detail: "Les étiquettes séparent l’observation et la forme de médicament.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Alexander Fleming — Conférence Nobel",
      url: "https://www.nobelprize.org/uploads/2018/06/fleming-lecture.pdf",
    },
  },
  {
    id: "medicinalPlantEvidence",
    title: "De la plante à la preuve de l’effet",
    paths: ["/sciences-du-vivant-appliquees/medecine/pharmacologie/plantes-medicinales-prouve"],
    steps: [
      {
        label: "Situer la plante",
        caption: "Une plante contient plusieurs substances.",
        detail:
          "La planche représente l’armoise annuelle comme exemple historique, sans fournir de clé d’identification.",
      },
      {
        label: "Évaluer une substance",
        caption:
          "Une substance utilisée dans un traitement fait l’objet d’études dans un contexte défini.",
        detail:
          "L’échantillon est distinct de la plante entière. Le dessin ne donne aucune préparation.",
      },
      {
        label: "Distinguer une indication",
        caption: "La preuve d’un effet concerne un usage précis.",
        detail:
          "Le dossier rapproche une indication et un résultat d’étude. Une autre préparation peut avoir d’autres effets.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Fondation Nobel — Découverte de l’artémisinine",
      url: "https://www.nobelprize.org/prizes/medicine/2015/summary/",
    },
  },
  {
    id: "wrangelGenomes",
    title: "Ce qui change quand la population diminue",
    paths: [
      "/sciences-fondamentales/biologie/genetique/que-revele-le-genome-des-derniers-mammouths-sur-les-dangers-d-une-toute-petite-population",
    ],
    steps: [
      {
        label: "Une petite population insulaire",
        caption: "Après leur isolement, les mammouths de Wrangel ont formé une petite population.",
        detail: "La carte est schématique et ne restitue pas le rivage d’une date précise.",
      },
      {
        label: "Comparer les génomes anciens",
        caption:
          "Des génomes anciens permettent de suivre les effets d’une petite population sur plusieurs générations.",
        detail:
          "Les rangées figurent des traces de dates différentes. Elles ne représentent pas de séquences mesurées.",
      },
      {
        label: "Interpréter les indices",
        caption:
          "Les résultats génétiques renseignent sur la population sans identifier à eux seuls la cause de la disparition.",
        detail:
          "La dernière zone est volontairement vide, car les données laissent subsister des questions.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Dehasque et coll. — Évolution du génome des mammouths de Wrangel",
      url: "https://www.sciencedirect.com/science/article/pii/S0092867424005774",
    },
  },
  {
    id: "fireConditions",
    title: "Pourquoi un feu peut durer ou s’arrêter",
    paths: ["/sciences-fondamentales/chimie/allumer-entretenir-feu"],
    steps: [
      {
        label: "Trois conditions ensemble",
        caption: "Une combustion se maintient lorsque les conditions nécessaires restent réunies.",
        detail: "Les trois segments sont présents en même temps dans un schéma du foyer.",
      },
      {
        label: "Une condition disparaît",
        caption: "Le feu cesse de se maintenir si une condition essentielle manque.",
        detail:
          "Le tracé interrompu est un modèle de principe. Pour un feu dangereux, alerte les secours.",
      },
      {
        label: "Un feu qui paraît éteint",
        caption: "Des braises peuvent rester chaudes sans flamme visible.",
        detail:
          "La coupe met l’accent sur la chaleur sous la cendre. Elle explique pourquoi des vérifications restent nécessaires.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Ministère de l’Intérieur — Prévention des feux de forêt",
      url: "https://www.interieur.gouv.fr/actualites/grands-dossiers/lutte-contre-feux-de-foret-conseils-prevention",
    },
  },
  {
    id: "abelPrizeSelection",
    title: "Ce que distingue le prix Abel",
    paths: ["/sciences-fondamentales/mathematiques/analyse/prix-abel-2025-kashiwara"],
    steps: [
      {
        label: "Examiner un ensemble de travaux",
        caption: "Le prix distingue des contributions majeures aux mathématiques.",
        detail: "Les feuilles représentent des travaux variés pouvant être étudiés ensemble.",
      },
      {
        label: "Faire évaluer les contributions",
        caption: "Un comité examine les candidatures et formule une recommandation.",
        detail:
          "Les différentes fiches se rejoignent dans un dossier. Elles ne reproduisent aucun vote réel.",
      },
      {
        label: "Distinguer prix et résultat",
        caption:
          "Le prix reconnaît un apport à la discipline. La validité d’une preuve se discute avec ses arguments.",
        detail: "Le médaillon et les figures se trouvent sur des plans différents.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Académie norvégienne des sciences et des lettres — Le comité du prix Abel",
      url: "https://abelprize.no/page/abel-committee",
    },
  },
  {
    id: "campCurrency",
    title: "Quand un objet devient un moyen d’échange",
    paths: [
      "/sciences-humaines-et-sociales/economie/macroeconomie/pourquoi-les-humains-inventent-ils-toujours-une-monnaie-meme-dans-un-camp-de-prisonniers",
    ],
    steps: [
      {
        label: "Trouver un échange",
        caption: "Un troc suppose que chacun trouve chez l’autre quelque chose qui lui convient.",
        detail:
          "Les objets de la scène sont tirés d’une situation fictive inspirée du témoignage de Radford.",
      },
      {
        label: "Passer par un intermédiaire",
        caption:
          "Dans le camp décrit par Radford, les cigarettes ont servi d’intermédiaire dans les échanges.",
        detail: "Les flèches passent par un objet accepté dans plusieurs échanges.",
      },
      {
        label: "Lire un prix",
        caption: "Une unité commune permet d’exprimer et de comparer des prix.",
        detail:
          "Le tableau contient des valeurs fictives. La valeur de l’unité pouvait aussi changer.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "R. A. Radford — Témoignage sur les échanges dans un camp de prisonniers",
      url: "https://cdn.vanderbilt.edu/vu-my/wp-content/uploads/sites/138/2011/08/14091710/POWCampRadford.pdf",
    },
  },
  {
    id: "portfolioDiversification",
    title: "Voir ce que la diversification change",
    paths: [
      "/sciences-humaines-et-sociales/economie/microeconomie/investir-long-terme-diversification",
    ],
    steps: [
      {
        label: "Un seul support",
        caption: "Quand tout est dans un seul placement, sa baisse affecte l’ensemble.",
        detail:
          "Les trois compartiments représentent des supports fictifs. Une grille vide indique une absence d’exposition.",
      },
      {
        label: "Plusieurs expositions",
        caption: "Des placements différents peuvent réagir différemment au même événement.",
        detail: "Les trajectoires fictives se séparent. Diversifier ne garantit pas un gain.",
      },
      {
        label: "Choisir son horizon",
        caption: "Le temps disponible pour un projet influence les risques que l’on peut prendre.",
        detail:
          "Les repères de la frise sont des échéances fictives. Un placement à long terme peut lui aussi perdre de la valeur.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "AMF — Diversification des placements",
      url: "https://www.amf-france.org/fr/espace-epargnants/savoir-bien-investir/conseils-pratiques/diversifier-ses-placements",
    },
  },
  {
    id: "collapseArchaeologicalEvidence",
    title: "Des indices pour comprendre une transformation",
    paths: [
      "/sciences-humaines-et-sociales/histoire/methode-historique/effondrement-civilisations",
    ],
    steps: [
      {
        label: "Lire une trace climatique",
        caption: "Des dépôts minéraux peuvent garder un indice des changements de pluie.",
        detail: "La coupe figure une stalagmite. Les couches ne sont pas un relevé réel.",
      },
      {
        label: "Comparer avec des traces humaines",
        caption:
          "Les dates de construction, les inscriptions et l’occupation des sites donnent d’autres repères.",
        detail: "Les deux frises distinguent les dépôts naturels et les vestiges d’occupation.",
      },
      {
        label: "Examiner plusieurs causes",
        caption:
          "Le calendrier de deux changements peut orienter une hypothèse sans prouver une cause unique.",
        detail:
          "Les tracés stylisés rappellent que les trajectoires locales et politiques diffèrent.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Kennett et coll. — Climat et sociétés politiques mayas",
      url: "https://escholarship.org/uc/item/105561mh",
    },
  },
  {
    id: "spearThrowerArtifact",
    title: "Le propulseur comme objet archéologique",
    paths: [
      "/sciences-humaines-et-sociales/histoire/prehistoire/comment-le-propulseur-permettait-il-de-lancer-une-sagaie-plus-vite",
    ],
    steps: [
      {
        label: "Observer un objet conservé",
        caption:
          "Des propulseurs préhistoriques sont connus par des pièces conservées et parfois décorées.",
        detail:
          "Le dessin représente un objet dans une vitrine, sans cotes. La forme de la pièce permet aux archéologues de comparer des fonctions possibles.",
      },
      {
        label: "Comparer des longueurs",
        caption:
          "Le principe mécanique augmente la longueur du levier associé au mouvement du bras.",
        detail:
          "Les deux arcs montrent qualitativement qu’un point éloigné parcourt un chemin plus long pour le même angle. Il s’agit d’un modèle géométrique indépendant de tout geste de lancer.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Inrap — Culture matérielle du Paléolithique supérieur",
      url: "https://multimedia.inrap.fr/archeologie-preventive/periode/5/Paleolithique-superieur/20/Culture-materielle",
    },
  },
  {
    id: "prehistoricFireEvidence",
    title: "Les traces qui restent après un feu",
    paths: [
      "/sciences-humaines-et-sociales/histoire/prehistoire/comment-les-humains-de-la-prehistoire-allumaient-ils-un-feu",
    ],
    steps: [
      {
        label: "Une zone chauffée",
        caption:
          "L’exposition à la chaleur peut modifier la couleur et la structure de certains vestiges.",
        detail:
          "Des pierres et des sédiments sont représentés en coupe. Une couleur seule ne révèle pas une technique d’allumage.",
      },
      {
        label: "Des restes prélevés",
        caption: "Un relevé documente la position des charbons et des autres traces.",
        detail:
          "La grille permet de distinguer l’emplacement d’un vestige et la façon dont on l’interprète.",
      },
      {
        label: "Plusieurs indices ensemble",
        caption: "L’association des traces peut faire reconnaître un foyer.",
        detail:
          "La coupe et le plan sont rapprochés. Ils ne prouvent pas toujours comment le feu a été obtenu.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Inrap — Culture matérielle du Paléolithique supérieur",
      url: "https://multimedia.inrap.fr/archeologie-preventive/periode/5/Paleolithique-superieur/20/Culture-materielle",
    },
  },
  {
    id: "reasoningBiasEvidence",
    title: "Ce que l’on cherche et ce que l’on voit",
    paths: [
      "/sciences-humaines-et-sociales/psychologie/biais-cognitifs/pourquoi-notre-cerveau-se-trompe",
    ],
    steps: [
      {
        label: "Partir d’une hypothèse",
        caption: "Une première idée oriente souvent ce que l’on regarde.",
        detail:
          "La loupe sélectionne un sous-ensemble de cartes et laisse d’autres éléments hors du champ.",
      },
      {
        label: "Voir les éléments contraires",
        caption:
          "Une recherche qui cherche aussi à contredire l’idée peut révéler d’autres éléments.",
        detail: "La deuxième zone contient des cartes jusque-là hors du champ.",
      },
      {
        label: "Revoir le jugement",
        caption:
          "Des éléments nouveaux peuvent conduire à modifier la confiance dans une hypothèse.",
        detail:
          "Les deux piles représentent des indices de sens différent, sans les compter comme des preuves équivalentes.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Tversky et Kahneman — Heuristiques et biais",
      url: "https://pubmed.ncbi.nlm.nih.gov/17835457/",
    },
  },
  {
    id: "decisionComparison",
    title: "Tester une décision avant de s’engager",
    paths: [
      "/sciences-humaines-et-sociales/psychologie/biais-cognitifs/prendre-de-meilleures-decisions",
    ],
    steps: [
      {
        label: "Écrire les options",
        caption: "Rendre plusieurs options explicites permet de les comparer.",
        detail: "Chaque carte représente une action envisagée pour le même problème.",
      },
      {
        label: "Repérer ce qui se défait",
        caption: "Certaines décisions peuvent être testées à petite échelle ou annulées.",
        detail:
          "Une branche revient à son point de départ. Les conséquences des deux branches ne sont pas équivalentes.",
      },
      {
        label: "Vérifier les effets",
        caption: "Un essai limité peut fournir des informations avant une décision plus durable.",
        detail: "Le relevé distingue le résultat observé et l’hypothèse formulée au départ.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Tversky et Kahneman — Heuristiques et biais",
      url: "https://pubmed.ncbi.nlm.nih.gov/17835457/",
    },
  },
  {
    id: "planningWorkload",
    title: "Donner une place aux priorités",
    paths: ["/sciences-humaines-et-sociales/psychologie/cognition/gerer-son-temps-priorites"],
    steps: [
      {
        label: "Voir la charge réelle",
        caption: "Une tâche peut prendre une place très différente dans la journée selon sa durée.",
        detail:
          "Les cartes longues occupent plus de temps. Les durées sont fictives et illustrent des tâches différentes.",
      },
      {
        label: "Protéger un créneau",
        caption: "Réserver une plage pour un travail important lui donne une place dans l’agenda.",
        detail:
          "Une des longues cartes est placée à une heure définie, à côté des autres tâches déjà prévues.",
      },
      {
        label: "Prévoir un imprévu",
        caption: "Un créneau libre peut servir de marge en cas de retard ou d’urgence.",
        detail: "La zone hachurée montre un espace prévu, avec les rendez-vous maintenus autour.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Stanford — Réserver des plages dans un agenda",
      url: "https://ctl.stanford.edu/weekly-planning-time-blocking-method",
    },
  },
  {
    id: "networkBridges",
    title: "Le lien qui ouvre un autre cercle",
    paths: [
      "/sciences-humaines-et-sociales/sociologie/education-et-mobilite/construire-son-reseau-professionnel",
    ],
    steps: [
      {
        label: "Voir des cercles proches",
        caption: "Des contacts proches peuvent partager beaucoup de liens.",
        detail: "Les traits serrés représentent les relations d’un groupe fictif.",
      },
      {
        label: "Relier deux cercles",
        caption: "Un lien entre deux groupes peut donner accès à des informations différentes.",
        detail:
          "Le trait ocre relie deux groupes qui pourraient autrement recevoir des informations différentes.",
      },
      {
        label: "Faire vivre le lien",
        caption: "Un échange précis peut entretenir la relation.",
        detail:
          "La carte de message représente une demande située et un retour, avec des relations qui peuvent évoluer.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Granovetter — The Strength of Weak Ties",
      url: "https://doi.org/10.1086/225469",
    },
  },
  {
    id: "schoolResources",
    title: "Des ressources qui diffèrent avant l’école",
    paths: [
      "/sciences-humaines-et-sociales/sociologie/education-et-mobilite/ecole-et-reproduction-sociale",
    ],
    steps: [
      {
        label: "Une consigne commune",
        caption: "La même consigne est donnée à tous dans cette scène fictive.",
        detail:
          "Une seule fiche de travail arrive à deux élèves. Ce qui leur est demandé est identique.",
      },
      {
        label: "Des conditions différentes",
        caption: "Les conditions pour s’exercer hors de l’école peuvent différer.",
        detail: "Les tables montrent des accès différents à un lieu calme et à des ressources.",
      },
      {
        label: "Mesurer des écarts",
        caption: "Les enquêtes comparent des groupes et des performances.",
        detail:
          "Les courbes stylisées peuvent se recouvrir. Une moyenne n’annonce pas la trajectoire d’un élève.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "OCDE — Équité et résultats PISA 2022",
      url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-i_53f23881-en/full-report/equity-in-education-in-pisa-2022_4008c06e.html",
    },
  },
  {
    id: "mobilityTable",
    title: "Suivre une trajectoire entre générations",
    paths: [
      "/sciences-humaines-et-sociales/sociologie/education-et-mobilite/l-ecole-aide-t-elle-vraiment-a-monter-dans-l-echelle-sociale",
    ],
    steps: [
      {
        label: "Identifier l’origine",
        caption:
          "Une enquête peut classer les personnes selon la catégorie sociale de leurs parents.",
        detail: "Les deux bandes indiquent deux catégories fictives de départ.",
      },
      {
        label: "Relever la situation adulte",
        caption: "L’enquête compare la position occupée à l’âge adulte à la position de départ.",
        detail: "Les trajets montrent à la fois des continuités et des changements.",
      },
      {
        label: "Lire les résultats avec le diplôme",
        caption:
          "Le diplôme et l’origine sociale peuvent tous deux être associés à la trajectoire.",
        detail:
          "Les lignes se croisent pour montrer des expériences différentes. Les valeurs sont fictives.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Insee — Diplôme, origine sociale et trajectoires",
      url: "https://www.insee.fr/fr/statistiques/4305814",
    },
  },
  {
    id: "interviewConcreteExample",
    title: "Montrer une compétence dans un entretien",
    paths: [
      "/sciences-humaines-et-sociales/sociologie/education-et-mobilite/reussir-entretien-embauche",
    ],
    steps: [
      {
        label: "Retrouver une situation",
        caption: "Partir d’une expérience réelle donne un contexte à sa réponse.",
        detail:
          "Le dossier montre un problème et l’objectif fixé avant que la personne décrive son action.",
      },
      {
        label: "Distinguer son action",
        caption: "Décrire ce que l’on a fait personnellement aide à préciser son rôle.",
        detail: "Les tâches de l’équipe apparaissent autour de l’action de la personne.",
      },
      {
        label: "Montrer le résultat",
        caption: "Un effet observé rend l’exemple plus concret.",
        detail:
          "Le document de sortie met en regard l’objectif et ce qui s’est produit, sans inventer de grandeur.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "France Travail — Préparer un entretien d’embauche",
      url: "https://www.francetravail.fr/candidat/vos-recherches/preparer-votre-candidature/entretien/des-entretiens-dembauche-100---r.html",
    },
  },
  {
    id: "negotiationInterests",
    title: "Deux demandes peuvent cacher d’autres possibilités",
    paths: ["/sciences-humaines-et-sociales/sociologie/groupes-et-normes/negocier-efficacement"],
    steps: [
      {
        label: "Entendre les demandes",
        caption: "Deux personnes peuvent demander des choses qui semblent incompatibles.",
        detail: "Les deux cartes indiquent ce que chacun formule à voix haute.",
      },
      {
        label: "Chercher les besoins",
        caption:
          "Les raisons derrière une demande peuvent faire apparaître des marges de discussion.",
        detail: "Les cartes sont séparées en contraintes de temps et en ressources.",
      },
      {
        label: "Comparer des compromis",
        caption:
          "Des options se comparent à des critères partagés et à ce que chacun peut accepter.",
        detail: "Les zones qui se recouvrent illustrent un accord possible dans un cas fictif.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Principled Negotiation: Focus on Interests to Create Value",
      url: "https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/",
    },
  },
  {
    id: "speakingRehearsal",
    title: "Préparer sa prise de parole",
    paths: [
      "/sciences-humaines-et-sociales/sociologie/groupes-et-normes/prise-de-parole-en-public",
    ],
    steps: [
      {
        label: "Tester le début",
        caption:
          "Répéter une ouverture devant une petite audience aide à prévoir les premiers instants.",
        detail:
          "Une personne écoute dans un cadre de répétition et peut donner un retour sur ce qu’elle a compris.",
      },
      {
        label: "Augmenter progressivement",
        caption: "On peut répéter ensuite devant un groupe plus grand ou dans le lieu prévu.",
        detail: "Les rangées figurent des étapes d’exposition, avec une ampleur ajustable.",
      },
      {
        label: "Garder un repère",
        caption: "Une carte courte peut servir de fil pendant la présentation.",
        detail:
          "Trois repères sur la fiche aident à retrouver le parcours, sans écrire tout le discours.",
      },
    ],
    limit: "Schémas de principe. Les tailles et les évolutions représentées sont qualitatives.",
    source: {
      title: "Fear of public speaking can be conquered: new research",
      url: "https://lighthouse.mq.edu.au/article/may-2025/fear-of-public-speaking-can-be-conquered-new-research",
    },
  },
] satisfies readonly LessonDiagramSpec[];
