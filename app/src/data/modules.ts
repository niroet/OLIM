import type { Module } from "./types";

export const modules: Module[] = [
  {
    id: "depression",
    title: "Depression",
    subtitle: "Was Betroffene erleben und wie Sie helfen können",
    icon: "🌧️",
    color: { from: "#003874", to: "#007CB5" },
    available: true,
    overview: {
      description:
        "Depression ist weit mehr als Traurigkeit. Betroffene erleben oft eine lähmende Leere, den Verlust von Freude an allem, was ihnen wichtig war, und eine Erschöpfung, die sich durch Schlaf nicht bessert. Viele beschreiben es als einen schweren, grauen Schleier über dem gesamten Leben.",
      prevalence:
        "Etwa 8 % der Erwachsenen in Deutschland erleben innerhalb eines Jahres eine depressive Episode. Das bedeutet: In jedem Bus, in jeder Bahn sitzen täglich Menschen, die gerade mit dieser Erkrankung leben.",
      symptoms: [
        "Anhaltende Niedergeschlagenheit oder innere Leere",
        "Verlust von Interesse und Freude",
        "Starke Erschöpfung, auch ohne körperliche Anstrengung",
        "Konzentrationsprobleme und Entscheidungsschwierigkeiten",
        "Sozialer Rückzug",
        "Schlafstörungen oder übermäßiges Schlafbedürfnis",
      ],
      whatTheyExperience:
        "Stellen Sie sich vor, Sie müssten jeden Tag einen unsichtbaren, schweren Rucksack tragen. Einfache Dinge wie Aufstehen, sich Anziehen oder den Bus zu nehmen kosten enorme Kraft. Betroffene wirken vielleicht teilnahmslos oder langsam — aber sie kämpfen gerade mit aller Kraft darum, ihren Alltag zu bewältigen.",
    },
    contactStory: {
      name: "Lena, 34",
      quote:
        '„An meinen schlimmsten Tagen brauchte ich 20 Minuten, um mich zu überwinden, in den Bus einzusteigen. Nicht weil ich Angst vor dem Bus hatte, sondern weil alles so unendlich schwer war. Wenn der Fahrer mich einmal angelächelt hat, war das manchmal der einzige freundliche Moment meines Tages."',
      context:
        "Lena arbeitet heute als Grafikdesignerin und engagiert sich ehrenamtlich in der Aufklärungsarbeit. Sie lebt seit drei Jahren ohne depressive Episode.",
    },
    scenario: [
      {
        situation:
          "Sie fahren Ihren regulären Linienbus. An einer Haltestelle steigt ein Fahrgast ein, der sehr langsam geht, den Blick gesenkt hält und lange braucht, um sein Ticket zu finden. Hinter ihm warten weitere Fahrgäste.",
        choices: [
          {
            text: 'Ich sage freundlich: „Nehmen Sie sich ruhig Zeit."',
            feedback:
              "Sehr gut. Ein einfacher, freundlicher Satz kann für jemanden in einer depressiven Phase enorm viel bedeuten. Sie nehmen den Druck heraus und zeigen Verständnis.",
            isGood: true,
          },
          {
            text: "Ich warte geduldig und sage nichts.",
            feedback:
              "Geduld ist ein guter Anfang. Manchmal reicht geduldiges Warten. Noch hilfreicher wäre ein kurzer freundlicher Satz, der dem Fahrgast signalisiert, dass kein Druck besteht.",
            isGood: true,
          },
          {
            text: 'Ich sage: „Können Sie sich bitte beeilen? Andere warten auch."',
            feedback:
              "Das ist verständlich unter Zeitdruck, aber dieser Satz kann für jemanden mit Depression verheerend sein. Betroffene geben sich bereits alle Mühe. Druck verstärkt das Gefühl, eine Last zu sein — ein Kerngedanke bei Depressionen.",
            isGood: false,
          },
        ],
      },
      {
        situation:
          "Derselbe Fahrgast sitzt nun im Bus und Sie bemerken, dass er weint — leise, den Kopf abgewandt. Andere Fahrgäste schauen weg.",
        choices: [
          {
            text: 'Beim Halt sage ich leise: „Kann ich irgendetwas für Sie tun?"',
            feedback:
              "Sehr einfühlsam. Sie bieten Hilfe an, ohne zu drängen. Der Fahrgast kann selbst entscheiden, ob er das Angebot annimmt. Allein das Gefühl, dass jemand sich kümmert, kann einen Unterschied machen.",
            isGood: true,
          },
          {
            text: "Ich ignoriere es — das ist privat und geht mich nichts an.",
            feedback:
              "Es stimmt, dass nicht jeder Hilfe möchte. Aber ein kurzes, diskretes Angebot ist kein Eingriff in die Privatsphäre. Viele Betroffene berichten, dass gerade das Gefühl der Unsichtbarkeit die Krankheit verschlimmert.",
            isGood: false,
          },
          {
            text: 'Ich frage laut: „Ist alles in Ordnung bei Ihnen?"',
            feedback:
              "Die Absicht ist gut, aber eine laute Ansprache vor allen Fahrgästen kann beschämend wirken. Besser: leise und diskret ansprechen, idealerweise bei einem Halt.",
            isGood: false,
          },
        ],
      },
    ],
    quiz: [
      {
        question:
          "Was erleben Menschen mit Depression im Alltag am häufigsten?",
        options: [
          "Ständige Traurigkeit und Weinen",
          "Anhaltende Erschöpfung und Verlust von Freude",
          "Aggressives Verhalten gegenüber anderen",
          "Den Wunsch, im Mittelpunkt zu stehen",
        ],
        correctIndex: 1,
        explanation:
          "Depression zeigt sich am häufigsten durch tiefe Erschöpfung und den Verlust der Fähigkeit, Freude zu empfinden — nicht unbedingt durch sichtbares Weinen.",
      },
      {
        question:
          "Ein Fahrgast wirkt apathisch und reagiert langsam. Was ist die beste Reaktion?",
        options: [
          "Laut und deutlich sprechen, vielleicht versteht er mich nicht",
          "Geduldig sein und freundlich bleiben",
          "Andere Fahrgäste bitten, nach ihm zu sehen",
          "Ihn ignorieren, um seine Privatsphäre zu respektieren",
        ],
        correctIndex: 1,
        explanation:
          "Geduld und Freundlichkeit kosten wenig, können aber für Betroffene einen großen Unterschied machen. Langsamkeit ist kein Desinteresse, sondern oft Ausdruck innerer Erschöpfung.",
      },
      {
        question: "Wie häufig ist Depression in Deutschland?",
        options: [
          "Weniger als 1 % der Bevölkerung",
          "Etwa 3 % der Bevölkerung",
          "Etwa 8 % der Bevölkerung pro Jahr",
          "Mehr als 25 % der Bevölkerung",
        ],
        correctIndex: 2,
        explanation:
          "Rund 8 % der Erwachsenen in Deutschland erleben innerhalb eines Jahres eine depressive Episode. Depression ist eine der häufigsten psychischen Erkrankungen.",
      },
    ],
  },
  {
    id: "angststoerungen",
    title: "Angststörungen",
    subtitle: "Wenn Angst den Alltag bestimmt",
    icon: "💨",
    color: { from: "#005577", to: "#0094D4" },
    available: true,
    overview: {
      description:
        "Angststörungen gehören zu den häufigsten psychischen Erkrankungen überhaupt. Betroffene erleben intensive, oft unkontrollierbare Angst in Situationen, die andere als normal empfinden — wie das Benutzen öffentlicher Verkehrsmittel, Menschenmengen oder enge Räume. Diese Angst ist keine Übertreibung, sondern ein echtes, oft überwältigendes Erleben.",
      prevalence:
        "Etwa 15 % der Menschen entwickeln im Laufe ihres Lebens eine Angststörung. In jedem vollen Bus oder Zug sind statistisch mehrere Personen betroffen — viele davon, ohne dass es jemand bemerkt.",
      symptoms: [
        "Herzrasen, Schwitzen, Zittern",
        "Atemnot oder Hyperventilation",
        "Übelkeit oder Schwindel",
        "Gefühl der Unwirklichkeit oder Kontrollverlust",
        "Vermeidungsverhalten (bestimmte Orte, Situationen)",
        "Panikattacken — plötzliche, intensive Angstanfälle",
      ],
      whatTheyExperience:
        'Stellen Sie sich vor, Ihr Körper schaltet auf höchste Alarmstufe — Herzrasen, Atemnot, das Gefühl, gleich ohnmächtig zu werden — aber es gibt keine sichtbare Gefahr. Betroffene wissen oft, dass ihre Angst „irrational" ist, können sie aber trotzdem nicht kontrollieren. Das macht es noch belastender.',
    },
    contactStory: {
      name: "Markus, 28",
      quote:
        '„Jedes Mal, wenn die S-Bahn-Türen zugingen, dachte ich: Jetzt komme ich hier nicht mehr raus. Mein Herz raste, ich konnte kaum atmen. Irgendwann habe ich angefangen, Stationen vorher auszusteigen und den Rest zu laufen. Der Weg zur Arbeit dauerte zwei Stunden statt 40 Minuten."',
      context:
        "Markus hat nach einer Verhaltenstherapie gelernt, mit seiner Panikstörung umzugehen. Er fährt heute wieder regelmäßig mit öffentlichen Verkehrsmitteln — und weiß, dass schlechte Tage dazugehören.",
    },
    scenario: [
      {
        situation:
          "Sie sind Zugbegleiter/in. Eine Frau steht im Gang, hält sich am Griff fest, atmet schnell und flach. Sie ist blass und wirkt verängstigt. Andere Fahrgäste beobachten sie unsicher.",
        choices: [
          {
            text: 'Ich gehe ruhig zu ihr und sage leise: „Ich bin hier. Kann ich Ihnen helfen?"',
            feedback:
              "Sehr gut. Ruhige Präsenz und ein einfaches Angebot geben Sicherheit. Bei einer Panikattacke hilft es enorm zu wissen, dass jemand da ist — ohne Hektik oder Aufregung.",
            isGood: true,
          },
          {
            text: 'Ich rufe laut: „Braucht jemand einen Arzt?"',
            feedback:
              "Die Absicht ist gut, aber öffentliche Aufmerksamkeit verstärkt bei den meisten Angstbetroffenen die Panik. Besser: erst leise und direkt die Person ansprechen.",
            isGood: false,
          },
          {
            text: "Ich lasse sie in Ruhe — sie wird sich schon beruhigen.",
            feedback:
              "Manche Panikattacken klingen von allein ab, aber die Person fühlt sich in diesem Moment möglicherweise in akuter Lebensgefahr. Ein ruhiges Hilfsangebot kann den Unterschied machen.",
            isGood: false,
          },
        ],
      },
      {
        situation:
          "Die Frau sagt mit zittriger Stimme, sie habe eine Panikattacke und müsse raus. Der nächste Halt ist in 5 Minuten.",
        choices: [
          {
            text: 'Ich sage: „Okay, wir sind in 5 Minuten am nächsten Halt. Versuchen Sie, langsam auszuatmen. Ich bleibe bei Ihnen."',
            feedback:
              "Perfekt. Sie geben eine klare zeitliche Orientierung (das reduziert Unsicherheit), eine einfache Atemübung und signalisieren Präsenz. Das sind die drei wichtigsten Dinge bei einer Panikattacke.",
            isGood: true,
          },
          {
            text: 'Ich sage: „Das ist nur Angst, das ist nicht gefährlich. Beruhigen Sie sich."',
            feedback:
              'Sachlich stimmt das, aber „Beruhigen Sie sich" ist bei Panik kontraproduktiv. Betroffene wissen oft, dass es „nur" Angst ist — das macht es nicht weniger überwältigend. Besser: praktische Hilfe statt Belehrung.',
            isGood: false,
          },
          {
            text: "Ich leite eine Notbremsung ein.",
            feedback:
              "Eine Notbremsung ist bei einer Panikattacke nicht angemessen. Sie erzeugt zusätzliche Hektik und Aufmerksamkeit. Die Situation ist belastend, aber medizinisch nicht akut lebensbedrohlich.",
            isGood: false,
          },
        ],
      },
    ],
    quiz: [
      {
        question: "Was passiert bei einer Panikattacke?",
        options: [
          "Die Person will Aufmerksamkeit erregen",
          "Der Körper reagiert mit intensiver Alarmreaktion ohne reale Gefahr",
          "Die Person verliert das Bewusstsein",
          "Es handelt sich um einen Herzinfarkt",
        ],
        correctIndex: 1,
        explanation:
          "Bei einer Panikattacke aktiviert der Körper die Kampf-oder-Flucht-Reaktion ohne reale Bedrohung. Die Symptome sind echt und intensiv, auch wenn keine physische Gefahr besteht.",
      },
      {
        question:
          "Was hilft einer Person während einer Panikattacke am meisten?",
        options: [
          "Ihr sagen, sie soll sich zusammenreißen",
          "Ruhige Präsenz, klare Orientierung und einfache Atemhinweise",
          "Sie sofort an die frische Luft bringen",
          "Alle Umstehenden um Hilfe bitten",
        ],
        correctIndex: 1,
        explanation:
          'Ruhige Präsenz, zeitliche Orientierung („Noch 3 Minuten bis zum Halt") und einfache Atemhinweise sind die effektivsten Hilfen. Hektik und Aufmerksamkeit verstärken die Panik.',
      },
      {
        question:
          "Warum vermeiden Betroffene manchmal öffentliche Verkehrsmittel?",
        options: [
          "Weil sie keine Lust haben",
          "Weil sie Angst vor anderen Menschen haben",
          "Weil die Enge und fehlende Fluchtmöglichkeit Panik auslösen kann",
          "Weil sie lieber Auto fahren",
        ],
        correctIndex: 2,
        explanation:
          "Enge Räume ohne schnelle Fluchtmöglichkeit sind klassische Auslöser für Panikattacken. Das Vermeidungsverhalten ist ein Schutzmechanismus, kein Desinteresse am ÖPNV.",
      },
    ],
  },
  {
    id: "alkoholabhaengigkeit",
    title: "Alkoholabhängigkeit",
    subtitle: "Sucht verstehen statt verurteilen",
    icon: "🔄",
    color: { from: "#003E59", to: "#396181" },
    available: true,
    overview: {
      description:
        "Alkoholabhängigkeit ist eine chronische Erkrankung, keine Charakterschwäche. Betroffene haben die Kontrolle über ihren Konsum verloren — nicht, weil ihnen Willenskraft fehlt, sondern weil Sucht die Belohnungs- und Entscheidungssysteme im Gehirn grundlegend verändert. Viele kämpfen jahrelang im Stillen.",
      prevalence:
        "Etwa 3 % der Erwachsenen in Deutschland sind alkoholabhängig, weitere 10-12 % trinken in riskantem Ausmaß. Im öffentlichen Nahverkehr begegnen Sie regelmäßig Menschen in verschiedenen Stadien der Abhängigkeit.",
      symptoms: [
        "Alkoholgeruch, auch tagsüber",
        "Unsicherer Gang oder verlangsamte Reaktionen",
        "Stimmungsschwankungen oder Reizbarkeit",
        "Vernachlässigung der äußeren Erscheinung",
        "Wiederholtes Einschlafen in Verkehrsmitteln",
        "Zittern der Hände (Entzugssymptom)",
      ],
      whatTheyExperience:
        'Stellen Sie sich vor, Ihr Gehirn sagt Ihnen mit der gleichen Dringlichkeit, mit der es „Trink Wasser" bei Durst sagt: „Du brauchst Alkohol." Diese innere Stimme ist bei Abhängigkeit genauso laut und drängend wie ein Grundbedürfnis. Dagegen „einfach aufzuhören" ist so schwer, wie bei starkem Durst nicht zu trinken.',
    },
    contactStory: {
      name: "Thomas, 52",
      quote:
        '„Ich war Busfahrer. 15 Jahre lang. Dann hat die Abhängigkeit meinen Beruf, meine Familie, fast alles genommen. Heute bin ich seit 4 Jahren trocken. Wenn ich früher in Bussen Menschen gesehen habe, die offensichtlich getrunken hatten, habe ich gedacht: \u201ESo werde ich nie.\u2018 Ich lag falsch."',
      context:
        'Thomas engagiert sich heute in einer Suchthilfeeinrichtung und spricht offen über seinen Weg. Er betont: „Genesung ist möglich, aber sie braucht Unterstützung \u2014 kein Urteil."',
    },
    scenario: [
      {
        situation:
          "Sie arbeiten am Bahnsteig. Ein Mann sitzt auf einer Bank, riecht stark nach Alkohol und hat eine offene Flasche neben sich. Er ist ruhig, stört niemanden, aber andere Fahrgäste beschweren sich bei Ihnen.",
        choices: [
          {
            text: 'Ich gehe zu ihm und sage ruhig: „Guten Tag. Offene Getränke sind hier nicht erlaubt. Darf ich Ihnen helfen, die zu verstauen?"',
            feedback:
              "Gut gelöst. Sie setzen die Regel durch, aber respektvoll und mit einem konkreten Hilfsangebot. Sie behandeln ihn als Menschen mit Würde, nicht als Problem, das beseitigt werden muss.",
            isGood: true,
          },
          {
            text: 'Ich sage den Beschwerdeführern: „Er stört niemanden, lassen wir ihn."',
            feedback:
              "Die Haltung ist empathisch, aber wenn Regeln gelten (z. B. kein offener Alkohol), sollten sie auch hier gelten — respektvoll, aber konsequent. Sonderbehandlung kann auch stigmatisierend wirken.",
            isGood: false,
          },
          {
            text: "Ich rufe die Sicherheit und lasse ihn des Bahnsteigs verweisen.",
            feedback:
              "Wenn keine Gefährdung vorliegt, ist ein Verweis unverhältnismäßig. Für Menschen mit Abhängigkeit verstärkt Ausgrenzung die Scham und Isolation — beides Faktoren, die den Konsum verschlimmern.",
            isGood: false,
          },
        ],
      },
      {
        situation:
          'Derselbe Mann fragt Sie plötzlich, ob Sie wissen, wo er Hilfe finden kann. Er sagt: „Ich will so nicht weitermachen."',
        choices: [
          {
            text: 'Ich sage: „Das ist mutig. Ich kann Ihnen die Nummer der Suchtberatung geben — oder soll ich für Sie nachschauen, was in der Nähe ist?"',
            feedback:
              "Hervorragend. Sie würdigen seinen Mut, bieten konkrete Hilfe an und lassen ihm die Wahl. Für viele Betroffene ist genau dieser Moment der erste Schritt zur Genesung — und Ihre Reaktion kann entscheidend sein.",
            isGood: true,
          },
          {
            text: 'Ich sage: „Das ist nicht mein Bereich, da müssen Sie sich selbst kümmern."',
            feedback:
              "Verständlich, dass das nicht Ihre Kernaufgabe ist. Aber in diesem Moment hat sich ein Mensch überwunden, um Hilfe zu bitten. Ein einfacher Verweis auf eine Beratungsstelle (z. B. Telefonnummer der Suchtberatung) kostet wenig und kann lebensverändernd sein.",
            isGood: false,
          },
          {
            text: 'Ich sage: „Sie müssen einfach aufhören zu trinken."',
            feedback:
              'Dieser Satz klingt logisch, verkennt aber die Natur der Abhängigkeit. „Einfach aufhören" ist bei einer Suchterkrankung vergleichbar mit „Einfach keine Angst mehr haben" bei einer Angststörung. Es braucht professionelle Hilfe.',
            isGood: false,
          },
        ],
      },
    ],
    quiz: [
      {
        question:
          "Warum ist Alkoholabhängigkeit eine Erkrankung und keine Willensschwäche?",
        options: [
          "Weil Alkohol legal ist",
          "Weil Sucht die Belohnungs- und Entscheidungssysteme im Gehirn verändert",
          "Weil Betroffene nichts dafür können",
          "Weil Ärzte das so definiert haben",
        ],
        correctIndex: 1,
        explanation:
          'Chronischer Alkoholkonsum verändert nachweisbar die Gehirnstrukturen, die für Belohnung, Impulskontrolle und Entscheidungsfindung zuständig sind. Das macht „einfach aufhören" neurobiologisch extrem schwer.',
      },
      {
        question:
          "Wie sollten Sie reagieren, wenn ein sichtbar alkoholisierter Fahrgast ruhig ist und niemanden stört?",
        options: [
          "Sofort die Polizei rufen",
          "Ihn respektvoll behandeln und nur eingreifen, wenn Regeln verletzt werden",
          "Ihn laut ansprechen, damit er sich bewusst wird, wo er ist",
          "Ihn ignorieren und hoffen, dass er aussteigt",
        ],
        correctIndex: 1,
        explanation:
          "Alkoholisierung allein ist kein Grund für einen Verweis. Respektvoller Umgang wahrt die Würde des Betroffenen. Eingreifen ist angebracht, wenn Regeln verletzt werden oder eine Gefährdung besteht — dann aber ruhig und respektvoll.",
      },
      {
        question: "Wie viele Erwachsene in Deutschland sind alkoholabhängig?",
        options: [
          "Weniger als 0,5 %",
          "Etwa 3 %",
          "Etwa 15 %",
          "Mehr als 25 %",
        ],
        correctIndex: 1,
        explanation:
          "Etwa 3 % der Erwachsenen in Deutschland gelten als alkoholabhängig. Zusätzlich trinken 10\u201312 % in riskantem Ausmaß. Abhängigkeit zieht sich durch alle sozialen Schichten.",
      },
    ],
  },
  {
    id: "schizophrenie",
    title: "Schizophrenie",
    subtitle: "Realität anders erleben",
    icon: "🔮",
    color: { from: "#4338ca", to: "#6366f1" },
    available: false,
    overview: {
      description: "",
      prevalence: "",
      symptoms: [],
      whatTheyExperience: "",
    },
    contactStory: { name: "", quote: "", context: "" },
    scenario: [],
    quiz: [],
  },
  {
    id: "ptbs",
    title: "Posttraumatische Belastungsstörung",
    subtitle: "Wenn Erlebnisse nicht loslassen",
    icon: "⚡",
    color: { from: "#b91c1c", to: "#ef4444" },
    available: false,
    overview: {
      description: "",
      prevalence: "",
      symptoms: [],
      whatTheyExperience: "",
    },
    contactStory: { name: "", quote: "", context: "" },
    scenario: [],
    quiz: [],
  },
  {
    id: "bipolar",
    title: "Bipolare Störung",
    subtitle: "Zwischen Extremen leben",
    icon: "🔀",
    color: { from: "#0e7490", to: "#06b6d4" },
    available: false,
    overview: {
      description: "",
      prevalence: "",
      symptoms: [],
      whatTheyExperience: "",
    },
    contactStory: { name: "", quote: "", context: "" },
    scenario: [],
    quiz: [],
  },
  {
    id: "adhs",
    title: "ADHS im Erwachsenenalter",
    subtitle: "Mehr als nur Unaufmerksamkeit",
    icon: "🎯",
    color: { from: "#a16207", to: "#eab308" },
    available: false,
    overview: {
      description: "",
      prevalence: "",
      symptoms: [],
      whatTheyExperience: "",
    },
    contactStory: { name: "", quote: "", context: "" },
    scenario: [],
    quiz: [],
  },
  {
    id: "essstoerungen",
    title: "Essstörungen",
    subtitle: "Wenn Essen zum Kampf wird",
    icon: "🍂",
    color: { from: "#be123c", to: "#f43f5e" },
    available: false,
    overview: {
      description: "",
      prevalence: "",
      symptoms: [],
      whatTheyExperience: "",
    },
    contactStory: { name: "", quote: "", context: "" },
    scenario: [],
    quiz: [],
  },
  {
    id: "soziale-phobie",
    title: "Soziale Phobie",
    subtitle: "Die Angst vor den Blicken anderer",
    icon: "👥",
    color: { from: "#0f766e", to: "#14b8a6" },
    available: false,
    overview: {
      description: "",
      prevalence: "",
      symptoms: [],
      whatTheyExperience: "",
    },
    contactStory: { name: "", quote: "", context: "" },
    scenario: [],
    quiz: [],
  },
  {
    id: "zwangsstoerung",
    title: "Zwangsstörung",
    subtitle: "Gefangen in Gedanken und Ritualen",
    icon: "🔁",
    color: { from: "#047857", to: "#10b981" },
    available: false,
    overview: {
      description: "",
      prevalence: "",
      symptoms: [],
      whatTheyExperience: "",
    },
    contactStory: { name: "", quote: "", context: "" },
    scenario: [],
    quiz: [],
  },
  {
    id: "borderline",
    title: "Borderline-Persönlichkeitsstörung",
    subtitle: "Intensive Emotionen verstehen",
    icon: "🌊",
    color: { from: "#a21caf", to: "#d946ef" },
    available: false,
    overview: {
      description: "",
      prevalence: "",
      symptoms: [],
      whatTheyExperience: "",
    },
    contactStory: { name: "", quote: "", context: "" },
    scenario: [],
    quiz: [],
  },
];
