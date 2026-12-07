// Feuilles de match officielles de la Ligue de Football Professionnel (LFP),
// saison 2026-2027, transmises par la FIF : compositions (titulaires et
// remplaçants, numéros, capitaines, gardiens), entraîneurs et officiels.
// Les noms sont repris tels qu'écrits sur les feuilles (casse normalisée, sans
// ajout d'accents). Ces feuilles ne portent pas le score : les résultats
// restent ceux publiés par ailleurs (voir realLigue1Matches).

export interface OfficialSheetPlayer {
  name: string
  number?: number
  starter: boolean
  captain?: boolean
  goalkeeper?: boolean
}

export interface OfficialSheetSide {
  players: OfficialSheetPlayer[]
  coach?: string
}

export interface OfficialSheetOfficials {
  commissioner?: string
  referee: string
  assistants: string[]
  fourthOfficial?: string
}

export interface OfficialMatchSheet {
  date: string
  time?: string
  venue?: string
  home: OfficialSheetSide
  away: OfficialSheetSide
  officials?: OfficialSheetOfficials
  sheetSource: string
}

export const OFFICIAL_MATCH_SHEETS: Record<string, OfficialMatchSheet> = {
  "l2-j3-africa-sports-sc-gagnoa": {
    "date": "2026-10-17",
    "time": "18:00",
    "venue": "Stade Robert Champroux, Marcory",
    "home": {
      "players": [
        {
          "name": "Bazemo Yves",
          "number": 16,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "N’Gouan Ruffin",
          "number": 3,
          "starter": true,
          "captain": true
        },
        {
          "name": "Affi Agnimel",
          "number": 5,
          "starter": true
        },
        {
          "name": "Coulibaly Youbah",
          "number": 12,
          "starter": true
        },
        {
          "name": "Baby Lacina",
          "number": 13,
          "starter": true
        },
        {
          "name": "Koffi N’Dah",
          "number": 14,
          "starter": true
        },
        {
          "name": "Toure Aboubacar",
          "number": 15,
          "starter": true
        },
        {
          "name": "Bamba Youssouf",
          "number": 19,
          "starter": true
        },
        {
          "name": "Konan Yao Niace",
          "number": 20,
          "starter": true
        },
        {
          "name": "Traore Mamadou",
          "number": 26,
          "starter": true
        },
        {
          "name": "Zie Yohou Boris",
          "number": 28,
          "starter": true
        },
        {
          "name": "Groguhe Patrick",
          "number": 29,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Legbo Yanick",
          "number": 4,
          "starter": false
        },
        {
          "name": "Diakite Flayoro",
          "number": 6,
          "starter": false
        },
        {
          "name": "Daren Ekaza",
          "number": 10,
          "starter": false
        },
        {
          "name": "Tieffing Alves",
          "number": 11,
          "starter": false
        },
        {
          "name": "Gueni Lana",
          "number": 22,
          "starter": false
        },
        {
          "name": "Zahui Joe",
          "number": 31,
          "starter": false
        },
        {
          "name": "Mae Teddy",
          "number": 25,
          "starter": false
        },
        {
          "name": "Toure Lancine",
          "number": 27,
          "starter": false
        }
      ]
    },
    "away": {
      "players": [
        {
          "name": "Djehani Yao",
          "number": 30,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Goua Mahan M.",
          "number": 4,
          "starter": true,
          "captain": true
        },
        {
          "name": "Diarrassouba Nabyl",
          "number": 2,
          "starter": true
        },
        {
          "name": "Zebre Yann",
          "number": 17,
          "starter": true
        },
        {
          "name": "Mansou Kouakou",
          "number": 25,
          "starter": true
        },
        {
          "name": "Lingane Issoumaila",
          "number": 42,
          "starter": true
        },
        {
          "name": "Aka Essis B.",
          "number": 5,
          "starter": true
        },
        {
          "name": "Nguessan Moise",
          "number": 10,
          "starter": true
        },
        {
          "name": "Karamoko Sinare",
          "number": 22,
          "starter": true
        },
        {
          "name": "Yao Kouame",
          "number": 20,
          "starter": true
        },
        {
          "name": "Gonazo Bi Ya T.",
          "number": 13,
          "starter": true
        },
        {
          "name": "Kouame Kouadio",
          "number": 45,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Bamba Obou",
          "number": 28,
          "starter": false
        },
        {
          "name": "Yaba Adjitin",
          "number": 16,
          "starter": false
        },
        {
          "name": "Kanga Samuel",
          "number": 8,
          "starter": false
        },
        {
          "name": "N’Guessan Konan",
          "number": 26,
          "starter": false
        },
        {
          "name": "Kone Souleymane",
          "number": 27,
          "starter": false
        },
        {
          "name": "Diarrassouba Abdoul",
          "number": 7,
          "starter": false
        },
        {
          "name": "Traore Ibrahim",
          "number": 77,
          "starter": false
        },
        {
          "name": "Kone Baky S.",
          "number": 29,
          "starter": false
        }
      ]
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 2, 3e journée, 17/10/2026, Stade Robert Champroux, 18h00)."
  },
  "l1-j3-co-korhogo-us-tchologo": {
    "date": "2026-10-12",
    "venue": "Stade Amadou Gon Coulibaly, Korhogo",
    "home": {
      "players": [
        {
          "name": "Mohamed Gbane",
          "number": 22,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Djibril Traore",
          "number": 19,
          "starter": true,
          "captain": true
        },
        {
          "name": "Kouame Kan Steven",
          "number": 18,
          "starter": true
        },
        {
          "name": "Yao Serge Eric",
          "number": 28,
          "starter": true
        },
        {
          "name": "Ibrahim Diaby",
          "number": 25,
          "starter": true
        },
        {
          "name": "Beugre Martin",
          "number": 33,
          "starter": true
        },
        {
          "name": "Adje Laurent",
          "number": 8,
          "starter": true
        },
        {
          "name": "Moustapha Ibrahim",
          "number": 2,
          "starter": true
        },
        {
          "name": "Tra Landry Voli Bi",
          "number": 17,
          "starter": true
        },
        {
          "name": "Tizie Hermann",
          "number": 20,
          "starter": true
        },
        {
          "name": "Ali Namory",
          "number": 12,
          "starter": true
        },
        {
          "name": "Abd-Laaaziz Sambaou",
          "number": 1,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Sitionan Abdramane",
          "number": 13,
          "starter": false
        },
        {
          "name": "Ismail Ramadan",
          "number": 27,
          "starter": false
        },
        {
          "name": "Marc Andre Michel",
          "number": 7,
          "starter": false
        },
        {
          "name": "Karl Olivier Badjo",
          "number": 15,
          "starter": false
        },
        {
          "name": "Kassinibin Adama",
          "number": 9,
          "starter": false
        },
        {
          "name": "Alassane Zeba",
          "number": 10,
          "starter": false
        },
        {
          "name": "Blaty Mohamed",
          "number": 24,
          "starter": false
        },
        {
          "name": "Ephrem Cedrick",
          "number": 29,
          "starter": false
        }
      ],
      "coach": "Dao Lacina"
    },
    "away": {
      "players": [
        {
          "name": "Moussa Traore",
          "number": 22,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Yao Benoit",
          "number": 2,
          "starter": true,
          "captain": true
        },
        {
          "name": "Diarra Seydou",
          "number": 3,
          "starter": true
        },
        {
          "name": "N’Guessan Fabrice",
          "number": 12,
          "starter": true
        },
        {
          "name": "Abdoul Aziz",
          "number": 6,
          "starter": true
        },
        {
          "name": "Gome Fabrice",
          "number": 3,
          "starter": true
        },
        {
          "name": "Abdoulaye Soumahoro",
          "number": 18,
          "starter": true
        },
        {
          "name": "Alou Diarra",
          "number": 8,
          "starter": true
        },
        {
          "name": "Sangare Rahim",
          "number": 27,
          "starter": true
        },
        {
          "name": "Ahouo Michel",
          "number": 11,
          "starter": true
        },
        {
          "name": "Zouhoule Elvis",
          "number": 20,
          "starter": true
        },
        {
          "name": "Arthur Gah",
          "number": 33,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Catana Aziz Yeo",
          "number": 15,
          "starter": false
        },
        {
          "name": "Kassoum Camara",
          "number": 7,
          "starter": false
        },
        {
          "name": "Khalil Diakite",
          "number": 26,
          "starter": false
        },
        {
          "name": "Kanga Brice",
          "number": 21,
          "starter": false
        },
        {
          "name": "Kosse Lancine",
          "number": 13,
          "starter": false
        },
        {
          "name": "Abdoul Doumbia",
          "number": 14,
          "starter": false
        },
        {
          "name": "Jean Marco Koffi",
          "number": 10,
          "starter": false
        },
        {
          "name": "Ben Hassan Tidiane",
          "number": 28,
          "starter": false
        }
      ],
      "coach": "Monkeh Zouh Sow"
    },
    "officials": {
      "commissioner": "Traore Maxime",
      "referee": "Kpan Clement",
      "assistants": [
        "N’Go Adou Hermann",
        "Ouattara Mifanakatcha"
      ],
      "fourthOfficial": "Dao Mohamed"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 1 LONACI, 3e journée, 12/10/2026, Stade Amadou Gon Coulibaly de Korhogo)."
  },
  "l1-j2-asec-mimosas-stella-club": {
    "date": "2026-10-04",
    "time": "15:30",
    "venue": "Stade Olympique Alassane Ouattara (Ebimpé)",
    "home": {
      "players": [
        {
          "name": "Folly Ayayi Charles",
          "number": 21,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Maiga Koimizo Abass",
          "number": 13,
          "starter": true,
          "captain": true
        },
        {
          "name": "Atte Youssifou",
          "number": 25,
          "starter": true
        },
        {
          "name": "Ble Kouassi",
          "number": 4,
          "starter": true
        },
        {
          "name": "Zouzou Franck Carlos",
          "number": 26,
          "starter": true
        },
        {
          "name": "Yabre Mohamed Ali",
          "number": 2,
          "starter": true
        },
        {
          "name": "Sou Olivier D’Avilla",
          "number": 20,
          "starter": true
        },
        {
          "name": "Guei Semelo",
          "number": 6,
          "starter": true
        },
        {
          "name": "Gobehi Cedric",
          "number": 37,
          "starter": true
        },
        {
          "name": "Kouyate Ben Guel",
          "number": 19,
          "starter": true
        },
        {
          "name": "Bakare Kevin Ouato",
          "number": 9,
          "starter": true
        },
        {
          "name": "Zombra Ousmane",
          "number": 40,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Godo Othiniel",
          "number": 18,
          "starter": false
        },
        {
          "name": "Lasm Aime Guy",
          "number": 23,
          "starter": false
        },
        {
          "name": "Oulare Hibrahime",
          "number": 31,
          "starter": false
        },
        {
          "name": "Koutou Ziega",
          "number": 32,
          "starter": false
        },
        {
          "name": "Zadi Zokou Benito",
          "number": 35,
          "starter": false
        },
        {
          "name": "Gnahore Dakaud",
          "number": 36,
          "starter": false
        },
        {
          "name": "Zouzoua Josue C.",
          "number": 39,
          "starter": false
        },
        {
          "name": "Koffi Brou David",
          "number": 11,
          "starter": false
        }
      ],
      "coach": "Julien Chevalier"
    },
    "away": {
      "players": [
        {
          "name": "Yoro Zigui Christian",
          "number": 1,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Traore Issif",
          "number": 6,
          "starter": true
        },
        {
          "name": "Gnizako Djolo Armel",
          "number": 4,
          "starter": true
        },
        {
          "name": "Diabagate Aboubakar",
          "number": 5,
          "starter": true
        },
        {
          "name": "Conde Soriba",
          "number": 2,
          "starter": true
        },
        {
          "name": "Kone Nama Aziz",
          "number": 18,
          "starter": true
        },
        {
          "name": "Tia Sonhonty Berenger",
          "number": 19,
          "starter": true
        },
        {
          "name": "Yeo Abdramane",
          "number": 22,
          "starter": true
        },
        {
          "name": "Goh Guei Richmond",
          "number": 27,
          "starter": true
        },
        {
          "name": "Diarrassouba Drissa",
          "number": 28,
          "starter": true
        },
        {
          "name": "Kpea Yann Diessi",
          "number": 29,
          "starter": true
        },
        {
          "name": "Meite Yaya Ladio",
          "number": 16,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Ahyee Rayann",
          "number": 3,
          "starter": false
        },
        {
          "name": "Zorom Sirima Aziz Kevin",
          "number": 7,
          "starter": false
        },
        {
          "name": "Traore Cheick Mohamed",
          "number": 8,
          "starter": false
        },
        {
          "name": "Keita Lancine",
          "number": 10,
          "starter": false
        },
        {
          "name": "Guessou Christ Aime",
          "number": 12,
          "starter": false
        },
        {
          "name": "Kone Samba",
          "number": 14,
          "starter": false
        },
        {
          "name": "Kone Abou Beco",
          "number": 15,
          "starter": false
        },
        {
          "name": "Kone Isaac Abraham",
          "number": 21,
          "starter": false
        }
      ],
      "coach": "Rigo Gervais"
    },
    "officials": {
      "commissioner": "Gohi Marc",
      "referee": "Kpan Clement",
      "assistants": [
        "N’Goh Adou",
        "Yeo Nanga Abel"
      ],
      "fourthOfficial": "Konan Akissi Natacha"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 1, 2e journée, 04/10/2026, Stade Alassane Ouattara d’Ebimpé, 15h30)."
  },
  "l1-j2-fc-mouna-yakro-fc": {
    "date": "2026-10-06",
    "time": "15:30",
    "venue": "Complexe sportif de Bingerville",
    "home": {
      "players": [
        {
          "name": "Camara Tidiane",
          "number": 1,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Amza Junior Kabre",
          "number": 20,
          "starter": true,
          "captain": true
        },
        {
          "name": "Kone Samba",
          "number": 3,
          "starter": true
        },
        {
          "name": "Fondio Adama",
          "number": 33,
          "starter": true
        },
        {
          "name": "Binate Moussa Ben H.",
          "number": 27,
          "starter": true
        },
        {
          "name": "Aka Yao Olivier Astrid",
          "number": 2,
          "starter": true
        },
        {
          "name": "Bohui Ulrich Tresor Y.",
          "number": 5,
          "starter": true
        },
        {
          "name": "Toure Ismael",
          "number": 18,
          "starter": true
        },
        {
          "name": "Aka Jean Louis David",
          "number": 14,
          "starter": true
        },
        {
          "name": "Toure Lamine",
          "number": 9,
          "starter": true
        },
        {
          "name": "Assi N’Cho Junior",
          "number": 25,
          "starter": true
        },
        {
          "name": "Tra Bi Christ Olivares",
          "number": 30,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Souleymane Ouattara",
          "number": 10,
          "starter": false
        },
        {
          "name": "N’Guessan Stane Dou",
          "number": 22,
          "starter": false
        },
        {
          "name": "Cisse Abdoul Razack",
          "number": 17,
          "starter": false
        },
        {
          "name": "Koffi Kouakou Jean Luc",
          "number": 19,
          "starter": false
        },
        {
          "name": "Serele Axel",
          "number": 26,
          "starter": false
        },
        {
          "name": "Diomande Abdoul",
          "number": 6,
          "starter": false
        },
        {
          "name": "Diby Bi Duvan Jean Marc",
          "number": 34,
          "starter": false
        },
        {
          "name": "Irie Bi Tra Junior",
          "number": 31,
          "starter": false
        }
      ],
      "coach": "N’Dri Koffi Romaric"
    },
    "away": {
      "players": [
        {
          "name": "Kone Zoumana",
          "number": 16,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "N’Goran Dima",
          "number": 6,
          "starter": true,
          "captain": true
        },
        {
          "name": "Dia Wah Mickael",
          "number": 3,
          "starter": true
        },
        {
          "name": "Dione Papa",
          "number": 4,
          "starter": true
        },
        {
          "name": "Doumbia Mory",
          "number": 7,
          "starter": true
        },
        {
          "name": "Gbakagnan Jonathan",
          "number": 8,
          "starter": true
        },
        {
          "name": "Sangare Daouda",
          "number": 11,
          "starter": true
        },
        {
          "name": "Sougue Moustapha",
          "number": 12,
          "starter": true
        },
        {
          "name": "N’Guessan Elvis",
          "number": 18,
          "starter": true
        },
        {
          "name": "Diomande Jaures",
          "number": 19,
          "starter": true
        },
        {
          "name": "Kone Verrati",
          "number": 22,
          "starter": true
        },
        {
          "name": "Konate Bouba",
          "number": 1,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Traore Daouda",
          "number": 2,
          "starter": false
        },
        {
          "name": "Afful Seedorf",
          "number": 10,
          "starter": false
        },
        {
          "name": "Diallo Idrissa",
          "number": 13,
          "starter": false
        },
        {
          "name": "Kouassi Franck",
          "number": 20,
          "starter": false
        },
        {
          "name": "Diarrassouba Cheick",
          "number": 24,
          "starter": false
        },
        {
          "name": "Youssouf Gidami",
          "number": 26,
          "starter": false
        },
        {
          "name": "Kone Aziz",
          "number": 27,
          "starter": false
        },
        {
          "name": "De La Celle Jean",
          "number": 29,
          "starter": false
        }
      ],
      "coach": "Bruno Rohart"
    },
    "officials": {
      "commissioner": "Lohoues Essis Roger",
      "referee": "Toure Anthony P.",
      "assistants": [
        "Koutou Kassi",
        "Oussou Kouadio Thierry"
      ],
      "fourthOfficial": "Ehui Wahon Odilonne"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 1, 2e journée, 06/10/2026, Complexe de Bingerville, 15h30)."
  },
  "l1-j3-ofc-adiake-zoman-fc": {
    "date": "2026-10-12",
    "time": "15:30",
    "venue": "CNTF de Bingerville",
    "home": {
      "players": [
        {
          "name": "Kouassi Christ Yannick",
          "number": 1,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Sonzai Desire Bienvenu",
          "number": 17,
          "starter": true,
          "captain": true
        },
        {
          "name": "Toure Cheick Lamzi",
          "number": 8,
          "starter": true
        },
        {
          "name": "Ekua Enan Saman Jean C.",
          "number": 12,
          "starter": true
        },
        {
          "name": "Diabate Ben Siriki",
          "number": 6,
          "starter": true
        },
        {
          "name": "Ouattara Inza Ramzy",
          "number": 20,
          "starter": true
        },
        {
          "name": "Koffi Kouassi Christ Bazo",
          "number": 10,
          "starter": true
        },
        {
          "name": "Solou Narcisse Christ R.",
          "number": 27,
          "starter": true
        },
        {
          "name": "Ouattara Bourahima",
          "number": 24,
          "starter": true
        },
        {
          "name": "Dousse Kodjo",
          "number": 22,
          "starter": true
        },
        {
          "name": "Amontchi Tanon Andre",
          "number": 15,
          "starter": true
        },
        {
          "name": "Koko Paul Navas Malvine",
          "number": 23,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Gompou Anselme Romaric",
          "number": 25,
          "starter": false
        },
        {
          "name": "Paha Fabrice Junior",
          "number": 14,
          "starter": false
        },
        {
          "name": "Sangare Ibrahim Khalil",
          "number": 18,
          "starter": false
        },
        {
          "name": "Traore Sory",
          "number": 11,
          "starter": false
        },
        {
          "name": "Msalhi Abdel Aziz",
          "number": 19,
          "starter": false
        },
        {
          "name": "Bolagbenti Arouna",
          "number": 28,
          "starter": false
        }
      ],
      "coach": "Kore Fred Arnaud"
    },
    "away": {
      "players": [
        {
          "name": "Seydou Alison B.",
          "number": 40,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Hamed Marius A",
          "number": 4,
          "starter": true,
          "captain": true
        },
        {
          "name": "Kouassi Yves N’Dri",
          "number": 22,
          "starter": true
        },
        {
          "name": "Gaoussou Dosso",
          "number": 13,
          "starter": true
        },
        {
          "name": "Mohamed Sangare",
          "number": 31,
          "starter": true
        },
        {
          "name": "Droundje Yeregbe Joel",
          "number": 27,
          "starter": true
        },
        {
          "name": "Phamien Chris Blao",
          "number": 6,
          "starter": true
        },
        {
          "name": "Romuald Carlos Koffi Sodji",
          "number": 29,
          "starter": true
        },
        {
          "name": "Tre Degrange Akowanou",
          "number": 19,
          "starter": true
        },
        {
          "name": "Songui Marc Arsene Glao",
          "number": 3,
          "starter": true
        },
        {
          "name": "Abdel Kader Diomande",
          "number": 20,
          "starter": true
        },
        {
          "name": "Mamadou Sylla",
          "number": 30,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Djollo Brice Gogo",
          "number": 14,
          "starter": false
        },
        {
          "name": "Vamoussa Bamba",
          "number": 18,
          "starter": false
        },
        {
          "name": "Mohamed Gueu",
          "number": 9,
          "starter": false
        },
        {
          "name": "Thierno Mamadou",
          "number": 2,
          "starter": false
        },
        {
          "name": "Ahmed Traore",
          "number": 16,
          "starter": false
        },
        {
          "name": "Madou Ange Junior",
          "number": 28,
          "starter": false
        },
        {
          "name": "Bi Boti Herve Evan",
          "number": 10,
          "starter": false
        },
        {
          "name": "Israel Jean Fidele",
          "number": 11,
          "starter": false
        }
      ],
      "coach": "Desire Djike"
    },
    "officials": {
      "commissioner": "Diakite Brahima",
      "referee": "Biro Kouassi",
      "assistants": [
        "Yeo Nanga Abel",
        "Kouko Enock"
      ],
      "fourthOfficial": "Kone Guy Serge"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 1, 3e journée, 12/10/2026, CNTF de Bingerville, 15h30)."
  },
  "l2-j8-as-athletic-lanfiara-fc": {
    "date": "2026-11-22",
    "time": "15:30",
    "venue": "Stade Robert Champroux, Marcory",
    "home": {
      "players": [
        {
          "name": "Karamoko Issiaka",
          "number": 1,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Konate Samba",
          "number": 4,
          "starter": true,
          "captain": true
        },
        {
          "name": "Dibabe Adama",
          "number": 2,
          "starter": true
        },
        {
          "name": "Oulai Leonce",
          "number": 27,
          "starter": true
        },
        {
          "name": "Yao Bienvenue",
          "number": 13,
          "starter": true
        },
        {
          "name": "N’Dri Arthur",
          "number": 28,
          "starter": true
        },
        {
          "name": "Yao Marcel",
          "number": 5,
          "starter": true
        },
        {
          "name": "Bleu Pele",
          "number": 17,
          "starter": true
        },
        {
          "name": "Womgbe Yves",
          "number": 20,
          "starter": true
        },
        {
          "name": "Toh Alex",
          "number": 24,
          "starter": true
        },
        {
          "name": "Soumahoro Ben",
          "number": 9,
          "starter": true
        },
        {
          "name": "Neya Madou",
          "number": 22,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Konate Sory",
          "number": 6,
          "starter": false
        },
        {
          "name": "Aka Kouassi",
          "number": 8,
          "starter": false
        },
        {
          "name": "Dosso Alioune",
          "number": 19,
          "starter": false
        },
        {
          "name": "Silue Souleymane",
          "number": 7,
          "starter": false
        },
        {
          "name": "Ago Frederic",
          "number": 21,
          "starter": false
        },
        {
          "name": "Traore Oumar",
          "number": 11,
          "starter": false
        }
      ],
      "coach": "Doubai Thierry"
    },
    "away": {
      "players": [
        {
          "name": "Drogbeu Gah Fulgence",
          "number": 1,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Soro Nambagui",
          "number": 10,
          "starter": true,
          "captain": true
        },
        {
          "name": "Toure Bilal Amara",
          "number": 4,
          "starter": true
        },
        {
          "name": "Tonde Daouda",
          "number": 5,
          "starter": true
        },
        {
          "name": "Franck Donald B.",
          "number": 3,
          "starter": true
        },
        {
          "name": "Diabate Alaye Soiba",
          "number": 22,
          "starter": true
        },
        {
          "name": "Koffi Guy Akoete",
          "number": 19,
          "starter": true
        },
        {
          "name": "Bangre Jean Louis",
          "number": 28,
          "starter": true
        },
        {
          "name": "Diarra Hamadou",
          "number": 29,
          "starter": true
        },
        {
          "name": "Goure Cyrile",
          "number": 7,
          "starter": true
        },
        {
          "name": "Hamid Kone",
          "number": 31,
          "starter": true
        },
        {
          "name": "Sylla Mamadou",
          "number": 16,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Coulibaly Eric",
          "number": 13,
          "starter": false
        },
        {
          "name": "Maya Aliket C.",
          "number": 23,
          "starter": false
        },
        {
          "name": "Tano Mondesir",
          "number": 8,
          "starter": false
        },
        {
          "name": "Yao Kouadio Elisee",
          "number": 2,
          "starter": false
        },
        {
          "name": "Kouadio Alain",
          "number": 15,
          "starter": false
        },
        {
          "name": "Krimbo Aka Prince",
          "number": 11,
          "starter": false
        },
        {
          "name": "Konate Vacaba",
          "number": 9,
          "starter": false
        },
        {
          "name": "Sekongo Souleymane",
          "number": 14,
          "starter": false
        }
      ],
      "coach": "Loukou Arthur"
    },
    "officials": {
      "commissioner": "Okou Charles Roger",
      "referee": "Kouassi Autraux Bona",
      "assistants": [
        "Soro Kobehe",
        "Awogni Akohi R."
      ],
      "fourthOfficial": "Seri Ogou"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 2, 8e journée, 22/11/2026, stade Robert Champroux, 15h30), transmise par l’utilisateur."
  },
  "l2-j8-africa-sports-co-bouafle": {
    "date": "2026-11-22",
    "time": "18:00",
    "venue": "Stade Robert Champroux, Marcory",
    "home": {
      "players": [
        {
          "name": "Bazemo Clovis",
          "number": 16,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "N’gouan Konan R.",
          "number": 3,
          "starter": true,
          "captain": true
        },
        {
          "name": "Legbo Yanick",
          "number": 4,
          "starter": true
        },
        {
          "name": "Zebe Youx Emmanuel",
          "number": 9,
          "starter": true
        },
        {
          "name": "Tieffing Alves Fred",
          "number": 11,
          "starter": true
        },
        {
          "name": "Baby Lacina S.",
          "number": 13,
          "starter": true
        },
        {
          "name": "Bamba Youssouf",
          "number": 19,
          "starter": true
        },
        {
          "name": "Mae Teddy David",
          "number": 25,
          "starter": true
        },
        {
          "name": "Konan Yao Niace",
          "number": 20,
          "starter": true
        },
        {
          "name": "Traore Mamadou",
          "number": 26,
          "starter": true
        },
        {
          "name": "Zie Yohou Boris",
          "number": 28,
          "starter": true
        },
        {
          "name": "Groguhe Patrick",
          "number": 29,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Affi Issa David",
          "number": 5,
          "starter": false
        },
        {
          "name": "Diakite Flayoro",
          "number": 6,
          "starter": false
        },
        {
          "name": "Coulibaly Youbah",
          "number": 12,
          "starter": false
        },
        {
          "name": "Toure Aboubacar",
          "number": 15,
          "starter": false
        },
        {
          "name": "Kahan Ahmed",
          "number": 17,
          "starter": false
        },
        {
          "name": "Gueni Lawa R.",
          "number": 22,
          "starter": false
        },
        {
          "name": "Toure Lancine",
          "number": 27,
          "starter": false
        },
        {
          "name": "Zahui Joe",
          "number": 31,
          "starter": false
        }
      ],
      "coach": "Gouamene Maxime"
    },
    "away": {
      "players": [
        {
          "name": "Sehi Bi Leli Parfait",
          "number": 22,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Konan Karel Dje",
          "number": 4,
          "starter": true,
          "captain": true
        },
        {
          "name": "Doumbia Ahmed",
          "number": 5,
          "starter": true
        },
        {
          "name": "Toure Souleymane",
          "number": 3,
          "starter": true
        },
        {
          "name": "Karamoko Nazaire S.",
          "number": 2,
          "starter": true
        },
        {
          "name": "N’Dede Jean N.",
          "number": 14,
          "starter": true
        },
        {
          "name": "Sawadogo Haran P.",
          "number": 6,
          "starter": true
        },
        {
          "name": "Gohore Lath Willy",
          "number": 21,
          "starter": true
        },
        {
          "name": "Gozan Bi Tra Maxime",
          "number": 17,
          "starter": true
        },
        {
          "name": "Goli Jean Jacques",
          "number": 29,
          "starter": true
        },
        {
          "name": "Fofana Ibrahim K.",
          "number": 7,
          "starter": true
        },
        {
          "name": "Bakayoko Sidik Abou",
          "number": 16,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Dogonou Vassiriki",
          "number": 25,
          "starter": false
        },
        {
          "name": "Bamba Issouf",
          "number": 20,
          "starter": false
        },
        {
          "name": "Diabate Aboudramane",
          "number": 27,
          "starter": false
        },
        {
          "name": "Bora Adama Ramos",
          "number": 18,
          "starter": false
        },
        {
          "name": "Guehi Christ Alain",
          "number": 24,
          "starter": false
        },
        {
          "name": "Yapi N’guessan K.",
          "number": 10,
          "starter": false
        }
      ],
      "coach": "Adah Olivier"
    },
    "officials": {
      "commissioner": "Krebe Perpetue",
      "referee": "Kouame Bi Vogui Joel",
      "assistants": [
        "Kouko Enock",
        "Assoman Souame Fulgence"
      ],
      "fourthOfficial": "Bakayoko Sadia"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 2, 8e journée, 22/11/2026, stade Robert Champroux, 18h00), transmise par l’utilisateur."
  },
  "l2-j9-racing-club-abidjan-wac": {
    "date": "2026-11-29",
    "time": "15:30",
    "venue": "Stade Robert Champroux, Marcory",
    "home": {
      "players": [
        {
          "name": "Karim Abdoul A.",
          "number": 16,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Djire Abdoulaye",
          "number": 6,
          "starter": true,
          "captain": true
        },
        {
          "name": "Ganame Moussa",
          "number": 25,
          "starter": true
        },
        {
          "name": "Kanon Tape J. M.",
          "number": 27,
          "starter": true
        },
        {
          "name": "Ouattara Idrissa",
          "number": 24,
          "starter": true
        },
        {
          "name": "Dembele Loukmane",
          "number": 14,
          "starter": true
        },
        {
          "name": "Seu Marcel Severin",
          "number": 7,
          "starter": true
        },
        {
          "name": "Traore Bamory",
          "number": 41,
          "starter": true
        },
        {
          "name": "Diarassouba Issouf",
          "number": 38,
          "starter": true
        },
        {
          "name": "Ouattara Chouabib",
          "number": 39,
          "starter": true
        },
        {
          "name": "Doumbia Alassane",
          "number": 17,
          "starter": true
        },
        {
          "name": "Gnahore David",
          "number": 1,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Aguie Kouadio C.",
          "number": 13,
          "starter": false
        },
        {
          "name": "Cisse Rayan A.",
          "number": 20,
          "starter": false
        },
        {
          "name": "Oure G. Andy",
          "number": 33,
          "starter": false
        },
        {
          "name": "Degny Allan O.",
          "number": 42,
          "starter": false
        },
        {
          "name": "Toto De Moye A. D.",
          "number": 29,
          "starter": false
        },
        {
          "name": "Traore Ousmane",
          "number": 18,
          "starter": false
        },
        {
          "name": "Ouattara Souleymane",
          "number": 15,
          "starter": false
        },
        {
          "name": "Coulibaly Brice L.",
          "number": 23,
          "starter": false
        }
      ],
      "coach": "Cisse Lazare"
    },
    "away": {
      "players": [
        {
          "name": "Toure Zanon Ismael",
          "number": 1,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Kouadio Koffi Dylan",
          "number": 12,
          "starter": true,
          "captain": true
        },
        {
          "name": "Sanogo Bamoussa",
          "number": 7,
          "starter": true
        },
        {
          "name": "Traore Adama Junior",
          "number": 8,
          "starter": true
        },
        {
          "name": "Camara Souleymane",
          "number": 10,
          "starter": true
        },
        {
          "name": "Lompo Issouf Junior",
          "number": 11,
          "starter": true
        },
        {
          "name": "Sangare Adnan Djakary",
          "number": 16,
          "starter": true
        },
        {
          "name": "Aka Tanoh Yanis Anselme",
          "number": 17,
          "starter": true
        },
        {
          "name": "Kone Adam Zahana",
          "number": 21,
          "starter": true
        },
        {
          "name": "Camara Mohamed",
          "number": 25,
          "starter": true
        },
        {
          "name": "Gnali Christ Zeleph",
          "number": 28,
          "starter": true
        },
        {
          "name": "Doumbia Ibrahim",
          "number": 2,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Da Frederic",
          "number": 3,
          "starter": false
        },
        {
          "name": "Sylla Losseni Christopher",
          "number": 6,
          "starter": false
        },
        {
          "name": "Die Ange Marius",
          "number": 14,
          "starter": false
        },
        {
          "name": "Sagnon Ibrahim",
          "number": 15,
          "starter": false
        },
        {
          "name": "Goulia Blanchard Arnaud",
          "number": 20,
          "starter": false
        },
        {
          "name": "Ouattara Alassane",
          "number": 22,
          "starter": false
        },
        {
          "name": "Aka Yao Jacques",
          "number": 23,
          "starter": false
        },
        {
          "name": "Coulibaly Fousseni",
          "number": 30,
          "starter": false
        }
      ],
      "coach": "Ouedraogo Mohamed"
    },
    "officials": {
      "commissioner": "Koffi Eunice Joelle",
      "referee": "Bakayoko Sadia",
      "assistants": [
        "N’Dri Kouakou Armel",
        "Ouattara Liyoforo A."
      ],
      "fourthOfficial": "Kouassi Autraux B. P."
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 2, 9e journée, 29/11/2026, stade Robert Champroux, 15h30), transmise par l’utilisateur."
  },
  "l2-j9-as-tanda-africa-sports": {
    "date": "2026-11-29",
    "time": "18:00",
    "venue": "Stade Robert Champroux, Marcory",
    "home": {
      "players": [
        {
          "name": "Gueye Joel",
          "number": 22,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Kone Moussa",
          "number": 4,
          "starter": true,
          "captain": true
        },
        {
          "name": "Kante Aly B.",
          "number": 6,
          "starter": true
        },
        {
          "name": "Djiba Cherif",
          "number": 14,
          "starter": true
        },
        {
          "name": "Massimbo Akym K.",
          "number": 21,
          "starter": true
        },
        {
          "name": "Coulibaly Babel",
          "number": 10,
          "starter": true
        },
        {
          "name": "Youzan Bi Diane",
          "number": 15,
          "starter": true
        },
        {
          "name": "Diaby Ousmane",
          "number": 18,
          "starter": true
        },
        {
          "name": "N’guessan Anselme",
          "number": 28,
          "starter": true
        },
        {
          "name": "Coulibaly Salif",
          "number": 3,
          "starter": true
        },
        {
          "name": "Kokolou F. Sylva",
          "number": 19,
          "starter": true
        },
        {
          "name": "Toure Moctar",
          "number": 1,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Yao Saint Martial",
          "number": 12,
          "starter": false
        },
        {
          "name": "Serey Die Yvan",
          "number": 27,
          "starter": false
        },
        {
          "name": "Yaya Bilali",
          "number": 7,
          "starter": false
        },
        {
          "name": "Akadje Elisee",
          "number": 11,
          "starter": false
        },
        {
          "name": "Jean Dassou Wilfried",
          "number": 2,
          "starter": false
        },
        {
          "name": "Sylla Idrissa",
          "number": 25,
          "starter": false
        }
      ],
      "coach": "Toh De Banney"
    },
    "away": {
      "players": [
        {
          "name": "Bazemo Clovis",
          "number": 16,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "N’gouan Ruffis",
          "number": 3,
          "starter": true,
          "captain": true
        },
        {
          "name": "Legbo Yannick",
          "number": 4,
          "starter": true
        },
        {
          "name": "Affi Agnimel",
          "number": 5,
          "starter": true
        },
        {
          "name": "Zebe Emmanuel",
          "number": 9,
          "starter": true
        },
        {
          "name": "Toure Aboubacar",
          "number": 15,
          "starter": true
        },
        {
          "name": "Konan Yao Niace",
          "number": 20,
          "starter": true
        },
        {
          "name": "Zahui Morata",
          "number": 31,
          "starter": true
        },
        {
          "name": "Mae Teddy",
          "number": 25,
          "starter": true
        },
        {
          "name": "Traore Mamadou",
          "number": 26,
          "starter": true
        },
        {
          "name": "Zie Yohou Boris",
          "number": 28,
          "starter": true
        },
        {
          "name": "Groguhet Patrick",
          "number": 29,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Diakite Flayoro",
          "number": 6,
          "starter": false
        },
        {
          "name": "Tiemoko Lamine",
          "number": 7,
          "starter": false
        },
        {
          "name": "Tieffing Alves",
          "number": 11,
          "starter": false
        },
        {
          "name": "Baby Lacina",
          "number": 13,
          "starter": false
        },
        {
          "name": "Koffi Martial",
          "number": 14,
          "starter": false
        },
        {
          "name": "Gueni Esaie",
          "number": 22,
          "starter": false
        },
        {
          "name": "Toure Lancine",
          "number": 27,
          "starter": false
        }
      ],
      "coach": "Maxime Gouamene"
    },
    "officials": {
      "commissioner": "Behou Kotchi",
      "referee": "Kadjo Ehouman Romaric",
      "assistants": [
        "Kone Ibrahima",
        "Bah Ahoure"
      ],
      "fourthOfficial": "Kouabenan Yao Modeste"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 2, 9e journée, 29/11/2026, stade Robert Champroux, 18h00), transmise par l’utilisateur."
  },
  "l1-j8-es-agboville-us-tchologo": {
    "date": "2026-12-04",
    "time": "15:30",
    "venue": "Complexe sportif de Bingerville",
    "home": {
      "players": [
        {
          "name": "Ibrahim Sare",
          "number": 30,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Bouake Coulibaly",
          "number": 10,
          "starter": true,
          "captain": true
        },
        {
          "name": "Mounan Niegbo Osee",
          "number": 5,
          "starter": true
        },
        {
          "name": "Ki Oumar Cheickna",
          "number": 17,
          "starter": true
        },
        {
          "name": "Habib Souleymane",
          "number": 2,
          "starter": true
        },
        {
          "name": "Bi Trazie Faccel Fiacre",
          "number": 33,
          "starter": true
        },
        {
          "name": "Guy Olivier Nombre",
          "number": 6,
          "starter": true
        },
        {
          "name": "Henri Joel N’guessan",
          "number": 21,
          "starter": true
        },
        {
          "name": "Prince Lionel Douehi",
          "number": 7,
          "starter": true
        },
        {
          "name": "Yann Heddy Camus K.",
          "number": 26,
          "starter": true
        },
        {
          "name": "Da Silva Elves Formoso",
          "number": 9,
          "starter": true
        },
        {
          "name": "Lamine Coulibaly",
          "number": 23,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Bi Cyrille Ulrich Zamble",
          "number": 4,
          "starter": false
        },
        {
          "name": "Abdoulaye Kone",
          "number": 20,
          "starter": false
        },
        {
          "name": "Umoru Akor Isah",
          "number": 14,
          "starter": false
        },
        {
          "name": "Sekou Ebra Tarnagda",
          "number": 18,
          "starter": false
        },
        {
          "name": "Traore Abdoul Doudou",
          "number": 3,
          "starter": false
        },
        {
          "name": "Ousmane Bande",
          "number": 28,
          "starter": false
        },
        {
          "name": "Mohamed Kone",
          "number": 19,
          "starter": false
        },
        {
          "name": "Ouattara Nategue Lassiina",
          "number": 25,
          "starter": false
        }
      ],
      "coach": "Gbalou Joel"
    },
    "away": {
      "players": [
        {
          "name": "Arthur Armand G.",
          "number": 16,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Yao Benoit Ahoutou",
          "number": 2,
          "starter": true,
          "captain": true
        },
        {
          "name": "Seydou Diarra",
          "number": 3,
          "starter": true
        },
        {
          "name": "Brou N’dri N’goran",
          "number": 12,
          "starter": true
        },
        {
          "name": "Kouakou Jean N’guessan",
          "number": 4,
          "starter": true
        },
        {
          "name": "Gome Kloueu Fabrice",
          "number": 24,
          "starter": true
        },
        {
          "name": "Alou Diarra",
          "number": 8,
          "starter": true
        },
        {
          "name": "Ben Hassan Nikiema",
          "number": 7,
          "starter": true
        },
        {
          "name": "Kassoum Camara",
          "number": 20,
          "starter": true
        },
        {
          "name": "Mohamed Zouhoule Elvis",
          "number": 21,
          "starter": true
        },
        {
          "name": "Koffi Brice Kanga",
          "number": 14,
          "starter": true
        },
        {
          "name": "Moussa Traore",
          "number": 22,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Kosse Lancine M.",
          "number": 13,
          "starter": false
        },
        {
          "name": "Jean Marco Koffi",
          "number": 10,
          "starter": false
        },
        {
          "name": "Yacouba Bassiriki Cisse",
          "number": 5,
          "starter": false
        },
        {
          "name": "Jean Romuald Sib",
          "number": 23,
          "starter": false
        },
        {
          "name": "Khalil Ibra Diakite",
          "number": 26,
          "starter": false
        },
        {
          "name": "Mohamed Rahim Sangare",
          "number": 27,
          "starter": false
        },
        {
          "name": "Mohamed Toure",
          "number": 25,
          "starter": false
        },
        {
          "name": "Catana Aziz Yeo",
          "number": 15,
          "starter": false
        }
      ],
      "coach": "Sohmonkeh Franck"
    },
    "officials": {
      "commissioner": "Boti Simplice",
      "referee": "Toure Ben Ali",
      "assistants": [
        "Bamba Kalilou",
        "Cherif Aly"
      ],
      "fourthOfficial": "Kouabenan Jonathan"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 1, 8e journée, 04/12/2026, complexe sportif de Bingerville, 15h30), transmise par l’utilisateur."
  },
  "l1-j8-asec-mimosas-stade-d-abidjan": {
    "date": "2026-12-06",
    "venue": "Stade Olympique Alassane Ouattara (Ebimpé)",
    "home": {
      "players": [
        {
          "name": "Folly A. Yayi Charles",
          "number": 21,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Maiga Koimizo Abdoul",
          "number": 13,
          "starter": true,
          "captain": true
        },
        {
          "name": "Yabre Mohamed Ali",
          "number": 2,
          "starter": true
        },
        {
          "name": "Guei Kagnon-nin Semelo",
          "number": 6,
          "starter": true
        },
        {
          "name": "Bakare Kevin Ouato",
          "number": 9,
          "starter": true
        },
        {
          "name": "Kouyate Ben Guel",
          "number": 19,
          "starter": true
        },
        {
          "name": "Sou Olivbier Joseph D’avilla",
          "number": 20,
          "starter": true
        },
        {
          "name": "Atte Youssifou",
          "number": 25,
          "starter": true
        },
        {
          "name": "Zouzou Franck Carlos",
          "number": 26,
          "starter": true
        },
        {
          "name": "Koutou Ziega Y.",
          "number": 32,
          "starter": true
        },
        {
          "name": "Zadi Zokou Benito",
          "number": 35,
          "starter": true
        },
        {
          "name": "Yelo Ruben Levy",
          "number": 16,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Godo Othiniel E.",
          "number": 18,
          "starter": false
        },
        {
          "name": "Lasme Aime Guy U.",
          "number": 23,
          "starter": false
        },
        {
          "name": "Ousmane Zanettiu D.",
          "number": 24,
          "starter": false
        },
        {
          "name": "Abdoulaye Samassa",
          "number": 4,
          "starter": false
        },
        {
          "name": "Amany N’doua F.",
          "number": 29,
          "starter": false
        },
        {
          "name": "Oulare Hibrahime",
          "number": 31,
          "starter": false
        },
        {
          "name": "Gobeih Cedric Jon.",
          "number": 37,
          "starter": false
        },
        {
          "name": "Zouzoua Josue Caleb",
          "number": 39,
          "starter": false
        }
      ],
      "coach": "Julien Chevalier"
    },
    "away": {
      "players": [
        {
          "name": "Tiemele Yeboua Edic",
          "number": 23,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Toure Ben Hamadou",
          "number": 15,
          "starter": true,
          "captain": true
        },
        {
          "name": "N’da Christ Israel",
          "number": 3,
          "starter": true
        },
        {
          "name": "Ouattara Romaric D",
          "number": 9,
          "starter": true
        },
        {
          "name": "Kpea Hamed Guy",
          "number": 12,
          "starter": true
        },
        {
          "name": "Djessan Bi Gole P",
          "number": 17,
          "starter": true
        },
        {
          "name": "Bagnama Samake",
          "number": 18,
          "starter": true
        },
        {
          "name": "Yapi N’gatta Jean-g",
          "number": 21,
          "starter": true
        },
        {
          "name": "Gueye Babacac",
          "number": 22,
          "starter": true
        },
        {
          "name": "Kone Brahima Khalil",
          "number": 24,
          "starter": true
        },
        {
          "name": "Bachabi Mamoudou",
          "number": 27,
          "starter": true
        },
        {
          "name": "Dembara Ahmed Amadou",
          "number": 16,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Ouadraogo Check O.",
          "number": 4,
          "starter": false
        },
        {
          "name": "Dago Nadrey Ange",
          "number": 7,
          "starter": false
        },
        {
          "name": "Mohamed Niampa",
          "number": 10,
          "starter": false
        },
        {
          "name": "Meite Ousmane",
          "number": 13,
          "starter": false
        },
        {
          "name": "Toure Yaya Junior",
          "number": 19,
          "starter": false
        },
        {
          "name": "Koffi Steeve Alex",
          "number": 28,
          "starter": false
        },
        {
          "name": "Coulibaly Alassane",
          "number": 29,
          "starter": false
        },
        {
          "name": "Sedogo Idriss Fadir",
          "number": 31,
          "starter": false
        }
      ],
      "coach": "Serge Douayere"
    },
    "officials": {
      "commissioner": "Ahipo Marcellin",
      "referee": "Kokora Hugues",
      "assistants": [
        "Ouattara Nouho",
        "Ouattara Mifanakatcha"
      ],
      "fourthOfficial": "Toure Anthony Pacome"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 1, 8e journée, 06/12/2026, stade Alassane Ouattara d’Ebimpé), transmise par l’utilisateur."
  },
  "l1-j8-ofc-adiake-stella-club": {
    "date": "2026-12-05",
    "time": "15:30",
    "venue": "Stade Olympique Alassane Ouattara (Ebimpé)",
    "home": {
      "players": [
        {
          "name": "Kouassi Christ",
          "number": 1,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Bolagbenti Arouna",
          "number": 29,
          "starter": true,
          "captain": true
        },
        {
          "name": "Toure Lamzi",
          "number": 8,
          "starter": true
        },
        {
          "name": "Paha Fabrice",
          "number": 14,
          "starter": true
        },
        {
          "name": "Zerbo Adama",
          "number": 2,
          "starter": true
        },
        {
          "name": "Ouattara Ramzy",
          "number": 20,
          "starter": true
        },
        {
          "name": "Gompou Romaric",
          "number": 25,
          "starter": true
        },
        {
          "name": "Salou Narcisse",
          "number": 27,
          "starter": true
        },
        {
          "name": "Sonzai Desire",
          "number": 17,
          "starter": true
        },
        {
          "name": "Sangare Ibrahim",
          "number": 18,
          "starter": true
        },
        {
          "name": "Amontchi Andre",
          "number": 15,
          "starter": true
        },
        {
          "name": "Koko Paul",
          "number": 23,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Msalhi Aziz",
          "number": 19,
          "starter": false
        },
        {
          "name": "Konan Ange",
          "number": 12,
          "starter": false
        },
        {
          "name": "Dousse Kodjo",
          "number": 22,
          "starter": false
        },
        {
          "name": "Monsiaud Joel",
          "number": 9,
          "starter": false
        },
        {
          "name": "Ouattra Abou",
          "number": 21,
          "starter": false
        },
        {
          "name": "Diarrassouba Inza",
          "number": 30,
          "starter": false
        },
        {
          "name": "Dembele Ousmane",
          "number": 29,
          "starter": false
        },
        {
          "name": "Dasse Yann",
          "number": 26,
          "starter": false
        }
      ],
      "coach": "Kore Fred Arnaud"
    },
    "away": {
      "players": [
        {
          "name": "Yoro Zigui Christian",
          "number": 1,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Traore Issif",
          "number": 6,
          "starter": true,
          "captain": true
        },
        {
          "name": "Conde Soriba",
          "number": 2,
          "starter": true
        },
        {
          "name": "Ahyee Rayann",
          "number": 3,
          "starter": true
        },
        {
          "name": "Kone Abou Beco",
          "number": 15,
          "starter": true
        },
        {
          "name": "Djedje Marc Decha",
          "number": 17,
          "starter": true
        },
        {
          "name": "Kone Nama Aziz",
          "number": 18,
          "starter": true
        },
        {
          "name": "Tia Sonhonty Berenger",
          "number": 19,
          "starter": true
        },
        {
          "name": "Kone Isaac Abraham",
          "number": 21,
          "starter": true
        },
        {
          "name": "Yeo Abdramane",
          "number": 22,
          "starter": true
        },
        {
          "name": "Diessi Yann Kpea",
          "number": 29,
          "starter": true
        },
        {
          "name": "Meite Yaya Ladio",
          "number": 16,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Diabagate Aboubakar",
          "number": 5,
          "starter": false
        },
        {
          "name": "Seka Armel",
          "number": 11,
          "starter": false
        },
        {
          "name": "Guessou Christ Aime",
          "number": 12,
          "starter": false
        },
        {
          "name": "Kone Samba",
          "number": 14,
          "starter": false
        },
        {
          "name": "Zahi Bi Junior Douali",
          "number": 20,
          "starter": false
        },
        {
          "name": "Diawara Fassiriman",
          "number": 23,
          "starter": false
        },
        {
          "name": "Goh Guei Richmond",
          "number": 27,
          "starter": false
        },
        {
          "name": "Diarrassouba Drissa",
          "number": 28,
          "starter": false
        }
      ],
      "coach": "Rigo Gervais"
    },
    "officials": {
      "commissioner": "Kouaho Leopold",
      "referee": "Vlei Patrick Tanguy",
      "assistants": [
        "Nimna N’drin Aime",
        "Titiro Madjet Symphorien"
      ],
      "fourthOfficial": "Koffi Konan Emmanuel"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 1, 8e journée, 05/12/2026, stade Alassane Ouattara d’Ebimpé, 15h30), transmise par l’utilisateur."
  },
  "l1-j8-fc-mouna-soa": {
    "date": "2026-12-06",
    "time": "15:30",
    "venue": "Complexe sportif de Bingerville",
    "home": {
      "players": [
        {
          "name": "Camara Tidiane",
          "number": 1,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Hamza Junior Kabre",
          "number": 20,
          "starter": true,
          "captain": true
        },
        {
          "name": "Bohui Ulrich Tresor",
          "number": 5,
          "starter": true
        },
        {
          "name": "Kouassi Israel Junior",
          "number": 12,
          "starter": true
        },
        {
          "name": "Koutoua Eloye A.",
          "number": 21,
          "starter": true
        },
        {
          "name": "N’guessan Stane Alain D.",
          "number": 22,
          "starter": true
        },
        {
          "name": "Kamara Vassanogo",
          "number": 29,
          "starter": true
        },
        {
          "name": "Aka Yao Olivier",
          "number": 2,
          "starter": true
        },
        {
          "name": "Konate Moussa Ben H.",
          "number": 27,
          "starter": true
        },
        {
          "name": "Douin Sosthene Oscar",
          "number": 4,
          "starter": true
        },
        {
          "name": "Kone Samba",
          "number": 3,
          "starter": true
        },
        {
          "name": "Trabi Christ Olivares",
          "number": 30,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Axel Serele",
          "number": 26,
          "starter": false
        },
        {
          "name": "Yao Christ Salomon",
          "number": 32,
          "starter": false
        },
        {
          "name": "Jumas Junior Le",
          "number": 11,
          "starter": false
        },
        {
          "name": "Diomande Abdoul Isaac",
          "number": 6,
          "starter": false
        },
        {
          "name": "Ouattara Souleymane",
          "number": 10,
          "starter": false
        },
        {
          "name": "Assi N’cho Junior",
          "number": 25,
          "starter": false
        },
        {
          "name": "Sindou Kone",
          "number": 7,
          "starter": false
        },
        {
          "name": "Toure Lamine",
          "number": 9,
          "starter": false
        }
      ],
      "coach": "N’dri Koffi Romaric"
    },
    "away": {
      "players": [
        {
          "name": "Gnamessou Elisee E.",
          "number": 16,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Sidibe Mamadou",
          "number": 12,
          "starter": true,
          "captain": true
        },
        {
          "name": "Traore Oumar",
          "number": 3,
          "starter": true
        },
        {
          "name": "Coulibaly Lassine",
          "number": 4,
          "starter": true
        },
        {
          "name": "Ouattara Abdoulaye",
          "number": 15,
          "starter": true
        },
        {
          "name": "Kamagate Dalla",
          "number": 14,
          "starter": true
        },
        {
          "name": "Kante Nouhoun",
          "number": 23,
          "starter": true
        },
        {
          "name": "Nandjui Michel Amb.",
          "number": 26,
          "starter": true
        },
        {
          "name": "Koffi Bouana Ismael",
          "number": 18,
          "starter": true
        },
        {
          "name": "N’dri Rodege Yves",
          "number": 11,
          "starter": true
        },
        {
          "name": "Diakite Siaka",
          "number": 9,
          "starter": true
        },
        {
          "name": "Soro Djbril",
          "number": 22,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Ourega Dadie Paul",
          "number": 7,
          "starter": false
        },
        {
          "name": "Miessy Evrad",
          "number": 10,
          "starter": false
        },
        {
          "name": "Camara Ibrahim",
          "number": 27,
          "starter": false
        },
        {
          "name": "Gbao Kelanin Guy Marc",
          "number": 19,
          "starter": false
        },
        {
          "name": "Sangare Souleymane",
          "number": 29,
          "starter": false
        },
        {
          "name": "Gnehi Sylvain M.",
          "number": 28,
          "starter": false
        },
        {
          "name": "Fofana Mouctar",
          "number": 2,
          "starter": false
        },
        {
          "name": "Traore Ismael",
          "number": 13,
          "starter": false
        }
      ],
      "coach": "Kouadjo Felix"
    },
    "officials": {
      "commissioner": "Doumbia Seyan",
      "referee": "Mudasiru Abdul Aziz",
      "assistants": [
        "Kone Lancine",
        "Kone Sekou A."
      ],
      "fourthOfficial": "Kouame Abel Junior"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 1, 8e journée, 06/12/2026, complexe sportif de Bingerville, 15h30), transmise par l’utilisateur."
  },
  "l1-j8-zoman-fc-yakro-fc": {
    "date": "2026-12-05",
    "time": "15:30",
    "venue": "Complexe sportif de Bingerville",
    "home": {
      "players": [
        {
          "name": "Mamadou Sylla",
          "number": 30,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Hamed Marius Assoko",
          "number": 4,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "Gaoussou Dosso",
          "number": 13,
          "starter": true
        },
        {
          "name": "Guelableon Elisee",
          "number": 17,
          "starter": true
        },
        {
          "name": "Kouadio Achille K.",
          "number": 25,
          "starter": true
        },
        {
          "name": "Seydou Gnessian",
          "number": 26,
          "starter": true
        },
        {
          "name": "Nabil Mory Latif",
          "number": 8,
          "starter": true
        },
        {
          "name": "Romuald Carlos Koffi S.",
          "number": 29,
          "starter": true
        },
        {
          "name": "Phamien Chris Blao",
          "number": 6,
          "starter": true
        },
        {
          "name": "Madou Ange Junior",
          "number": 28,
          "starter": true
        },
        {
          "name": "Vamoussa Bamba",
          "number": 18,
          "starter": true
        },
        {
          "name": "Seydou Alison B.",
          "number": 40,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Fiacre Yvon Goze",
          "number": 24,
          "starter": false
        },
        {
          "name": "Kouassi Yves N’dri",
          "number": 22,
          "starter": false
        },
        {
          "name": "Mohamed Sangare",
          "number": 31,
          "starter": false
        },
        {
          "name": "Droundje Yeregbe Joel",
          "number": 27,
          "starter": false
        },
        {
          "name": "Tre Degrange Akowanou",
          "number": 19,
          "starter": false
        },
        {
          "name": "Ahmed Traore",
          "number": 16,
          "starter": false
        },
        {
          "name": "Bi Boti Herve Evan",
          "number": 10,
          "starter": false
        },
        {
          "name": "Mohamed Gueu",
          "number": 9,
          "starter": false
        }
      ],
      "coach": "Desire Djike"
    },
    "away": {
      "players": [
        {
          "name": "Kone Zoumana",
          "number": 16,
          "starter": true,
          "goalkeeper": true
        },
        {
          "name": "N’goran Dimah",
          "number": 6,
          "starter": true,
          "captain": true
        },
        {
          "name": "Boubli Ange",
          "number": 5,
          "starter": true
        },
        {
          "name": "Doumbia Mory",
          "number": 7,
          "starter": true
        },
        {
          "name": "Gbakagnan Jonathan",
          "number": 8,
          "starter": true
        },
        {
          "name": "Sougue Moustapha",
          "number": 12,
          "starter": true
        },
        {
          "name": "Kone Verrati",
          "number": 22,
          "starter": true
        },
        {
          "name": "Diarrassouba Cheick",
          "number": 24,
          "starter": true
        },
        {
          "name": "Kone Aziz",
          "number": 27,
          "starter": true
        },
        {
          "name": "Christian Akala Adahoun",
          "number": 28,
          "starter": true
        },
        {
          "name": "De La Celle Jean",
          "number": 29,
          "starter": true
        },
        {
          "name": "Konate Bouba",
          "number": 1,
          "starter": false,
          "goalkeeper": true
        },
        {
          "name": "Traore Daouda",
          "number": 2,
          "starter": false
        },
        {
          "name": "Seedorf Asante",
          "number": 10,
          "starter": false
        },
        {
          "name": "Sangare Daouda",
          "number": 11,
          "starter": false
        },
        {
          "name": "Diallo Idrissa",
          "number": 13,
          "starter": false
        },
        {
          "name": "N’guessan Elvis",
          "number": 18,
          "starter": false
        },
        {
          "name": "Djibril Bastou",
          "number": 21,
          "starter": false
        },
        {
          "name": "Kamagate Mory",
          "number": 25,
          "starter": false
        },
        {
          "name": "Ousman Gidami",
          "number": 26,
          "starter": false
        }
      ],
      "coach": "Bruno Rohart"
    },
    "officials": {
      "commissioner": "Atacou Agathe",
      "referee": "Gnoan Ahoua Jean",
      "assistants": [
        "Yeo Nanga Abel",
        "Gnangoran Kouao Andre"
      ],
      "fourthOfficial": "Nahi Stephane"
    },
    "sheetSource": "Feuille de match officielle LFP (Ligue 1, 8e journée, 05/12/2026, complexe sportif de Bingerville, 15h30), transmise par l’utilisateur. Le capitanat de Zoman FC n’est pas indiqué ; Hamed Marius Assoko figure parmi les titulaires avec la mention « GK » comme sur la feuille."
  }
}
