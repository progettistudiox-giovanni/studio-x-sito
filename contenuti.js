/* ─────────────────────────────────────────────────────────────
   CONTENUTI DEL SITO. Modifica solo questo file.
   Il nome dello studio si cambia qui, in un punto solo: campo "nome".
   Nei testi {nome} viene sostituito con il nome dello studio.
   Ciò che è tra [parentesi quadre] è un segnaposto: il sito lo evidenzia
   in giallo finché non viene sostituito con il testo vero. Con "mostraSegnaposto": false
   i segnaposto restano nascosti; con true tornano visibili.
   Le persone sono in ordine alfabetico per cognome. "cv": sezioni brevi (Formazione, Esperienze),
   ogni voce con "anni", "dove" (ente e città, in nero) e "testo" (ruolo, in grigio su una riga sotto); una voce che è solo segnaposto resta nascosta.
   Progetti, ordine: Ghersi, Parroccini, Telve, ripetuto. Sulla griglia ogni
   colonna è una persona: prima riga le tre tesi, terza riga i tre progetti su via Clementina.
   alta: ["nome", ...] elenca le immagini con il file nome-alta.webp, caricato quando si ingrandisce.
   coperturaIntera: true mostra la copertina intera su fondo nero, senza ritagliarla.
   copertinaRitaglio: immagine usata solo in griglia, diversa da quella della scheda.
   ───────────────────────────────────────────────────────────── */
window.SITO = {
  "nome": "Studio X",
  "anno": 2026,
  "mostraSegnaposto": false,
  "presentazione": {
    "it": "{nome} è uno studio di architettura con sede a Roma che lavora sulla città e indaga le trasformazioni del contemporaneo con una postura analogica. ",
    "en": "{nome} is an architecture practice based in Rome, founded by Alessandro Ghersi, Pietro Parroccini and Giovanni Telve."
  },
  "avvisoProgetti": {
    "it": "",
    "en": ""
  },
  "approccio": {
    "it": "[Approccio dello studio: 3-5 righe scritte da voi]",
    "en": "[The practice's approach: 3-5 lines written by you]"
  },
  "soci": [
    {
      "id": "ghersi",
      "nome": "Alessandro Ghersi",
      "bio": {
        "it": "Architetto che arriva alla progettazione dagli studi in Arti Figurative e Scenografia, che lo avvicinano alla composizione dello spazio, alla costruzione di atmosfere e al rapporto tra forma, materia e percezione. Lavora con il disegno e il pensiero visivo come mezzi di indagine, per esplorare relazioni, proporzioni e configurazioni spaziali dall'oggetto al paesaggio.",
        "en": "An architect who comes to design from studies in Figurative Arts and Scenography, which bring him closer to the composition of space, the construction of atmospheres and the relationship between form, matter and perception. He works with drawing and visual thinking as means of enquiry, to explore relationships, proportions and spatial configurations from object to landscape."
      },
      "cv": [
        {
          "titolo": {
            "it": "Formazione",
            "en": "Education"
          },
          "voci": [
            {
              "anni": "2019–2025",
              "testo": {
                "it": "Laurea magistrale con lode in Architettura",
                "en": "Master's degree with honours in Architecture"
              },
              "dove": {
                "it": "Sapienza Università di Roma",
                "en": "Sapienza Università di Roma"
              }
            },
            {
              "anni": "2024",
              "testo": {
                "it": "Borsa di studio internazionale",
                "en": "International scholarship"
              },
              "dove": {
                "it": "Academy of Architectural Culture, Amburgo",
                "en": "Academy of Architectural Culture, Hamburg"
              }
            },
            {
              "anni": "2022–2023",
              "testo": {
                "it": "Erasmus",
                "en": "Erasmus"
              },
              "dove": {
                "it": "Universitat Politècnica de València",
                "en": "Universitat Politècnica de València"
              }
            }
          ]
        },
        {
          "titolo": {
            "it": "Esperienze",
            "en": "Experience"
          },
          "voci": [
            {
              "anni": {
                "it": "dal 2026",
                "en": "since 2026"
              },
              "testo": {
                "it": "Architetto paesaggista",
                "en": "Landscape architect"
              },
              "dove": {
                "it": "VAMS Ingegneria S.r.l., Roma",
                "en": "VAMS Ingegneria S.r.l., Rome"
              }
            },
            {
              "anni": "2025–2026",
              "testo": {
                "it": "Architetto",
                "en": "Architect"
              },
              "dove": {
                "it": "Forconia Engineering, Roma",
                "en": "Forconia Engineering, Rome"
              }
            },
            {
              "anni": "2025",
              "testo": {
                "it": "Assistente alla didattica",
                "en": "Teaching assistant"
              },
              "dove": {
                "it": "Sapienza Università di Roma",
                "en": "Sapienza Università di Roma"
              }
            }
          ]
        }
      ]
    },
    {
      "id": "parroccini",
      "nome": "Pietro Parroccini",
      "bio": {
        "it": "Si interessa ai processi di progetto, dalle nuove costruzioni alla riconversione di edifici dismessi attraverso, dalla composizione al dettaglio costruttivo. Predilige strumenti che permettono di guardare forme e spazi da punti di vista diversi: il disegno a mano, i modelli fisici, la modellazione tridimensionale.",
        "en": "He is interested in design processes, from new construction to the conversion of disused buildings through adaptive reuse, and from composition to construction detail. He favours tools that let him look at form and space from different points of view: hand drawing, physical models, three-dimensional modelling."
      },
      "cv": [
        {
          "titolo": {
            "it": "Formazione",
            "en": "Education"
          },
          "voci": [
            {
              "anni": "2019–2025",
              "testo": {
                "it": "Laurea magistrale con lode in Architettura",
                "en": "Master's degree with honours in Architecture"
              },
              "dove": {
                "it": "Sapienza Università di Roma",
                "en": "Sapienza Università di Roma"
              }
            },
            {
              "anni": "2024",
              "testo": {
                "it": "Borsa di progettazione",
                "en": "Design scholarship"
              },
              "dove": {
                "it": "Academy of Architectural Culture, Amburgo",
                "en": "Academy of Architectural Culture, Hamburg"
              }
            },
            {
              "anni": "2022–2023",
              "testo": {
                "it": "Erasmus",
                "en": "Erasmus"
              },
              "dove": {
                "it": "Instituto Superior Técnico, Lisbona",
                "en": "Instituto Superior Técnico, Lisbon"
              }
            }
          ]
        },
        {
          "titolo": {
            "it": "Esperienze",
            "en": "Experience"
          },
          "voci": [
            {
              "anni": "2025–2026",
              "testo": {
                "it": "Architetto",
                "en": "Architect"
              },
              "dove": {
                "it": "Forconia Engineering, Roma",
                "en": "Forconia Engineering, Rome"
              }
            },
            {
              "anni": "2024–2025",
              "testo": {
                "it": "Assistente ai corsi di progettazione",
                "en": "Teaching assistant, design courses"
              },
              "dove": {
                "it": "Sapienza Università di Roma",
                "en": "Sapienza Università di Roma"
              }
            },
            {
              "anni": "2024",
              "testo": {
                "it": "Tirocinio",
                "en": "Internship"
              },
              "dove": {
                "it": "Leonardo Palla Architetto, Roma",
                "en": "Leonardo Palla Architetto, Rome"
              }
            },
            {
              "anni": "2023",
              "testo": {
                "it": "Tirocinio",
                "en": "Internship"
              },
              "dove": {
                "it": "Appleton & Domingos Arquitectos, Lisbona",
                "en": "Appleton & Domingos Arquitectos, Lisbon"
              }
            }
          ]
        }
      ]
    },
    {
      "id": "telve",
      "nome": "Giovanni Telve",
      "bio": {
        "it": "Nato a Roma nel 2001, unisce una formazione scientifica con un interesse per la comunicazione visiva e compositiva. Lavora sovrapponendo il disegno a mano con ",
        "en": "He is interested in the relationship between urban space and social relationships. His approach starts from an understanding of place and values context and its identity; he pays close attention to the graphic and visual representation of a project and supports participatory design processes that listen to everyone involved."
      },
      "cv": [
        {
          "titolo": {
            "it": "Formazione",
            "en": "Education"
          },
          "voci": [
            {
              "anni": "2019–2025",
              "testo": {
                "it": "Laurea magistrale con lode in Architettura",
                "en": "Master's degree with honours in Architecture"
              },
              "dove": {
                "it": "Sapienza Università di Roma",
                "en": "Sapienza Università di Roma"
              }
            },
            {
              "anni": "2023–2025",
              "testo": {
                "it": "Erasmus e ricerca tesi",
                "en": "Erasmus and thesis research"
              },
              "dove": {
                "it": "TU München",
                "en": "TU München"
              }
            },
            {
              "anni": "2021–2022",
              "testo": {
                "it": "Erasmus",
                "en": "Erasmus"
              },
              "dove": {
                "it": "TU Darmstadt",
                "en": "TU Darmstadt"
              }
            }
          ]
        },
        {
          "titolo": {
            "it": "Esperienze",
            "en": "Experience"
          },
          "voci": [
            {
              "anni": {
                "it": "dal 2026",
                "en": "since 2026"
              },
              "testo": {
                "it": "Architetto",
                "en": "Architect"
              },
              "dove": {
                "it": "Supervoid, Roma",
                "en": "Supervoid, Rome"
              }
            },
            {
              "anni": "2024–2025",
              "testo": {
                "it": "Tirocinio",
                "en": "Internship"
              },
              "dove": {
                "it": "City Meta Lab, Roma",
                "en": "City Meta Lab, Rome"
              }
            },
            {
              "anni": "2024",
              "testo": {
                "it": "Tutor di workshop",
                "en": "Workshop tutor"
              },
              "dove": {
                "it": "EASA, Benidorm",
                "en": "EASA, Benidorm"
              }
            },
            {
              "anni": "2023",
              "testo": {
                "it": "Tirocinio, concorso Europan 17",
                "en": "Internship, Europan 17 competition"
              },
              "dove": {
                "it": "SDB architettura, Roma",
                "en": "SDB architettura, Rome"
              }
            }
          ]
        }
      ]
    }
  ],
  "progetti": [
    {
      "id": "palermo",
      "socio": "ghersi",
      "titolo": {
        "it": "Waterfront a Palermo",
        "en": "Waterfront in Palermo"
      },
      "luogo": {
        "it": "Palermo",
        "en": "Palermo"
      },
      "anno": 2025,
      "tipologia": {
        "it": "Masterplan",
        "en": "Masterplan"
      },
      "stato": {
        "it": "Universitario",
        "en": "Academic"
      },
      "contesto": {
        "it": "Tesi di laurea, Sapienza Università di Roma",
        "en": "Degree thesis, Sapienza Università di Roma"
      },
      "docenti": "Anna Giovannelli",
      "descrizione": {
        "it": "Rispetto agli interventi recenti, rivolti soprattutto al turismo e agli spazi commerciali, la tesi propone per il porto di Palermo un progetto pensato innanzitutto per i cittadini, che restituisce spazi ad uso civile e mette al centro la vita quotidiana della comunità. Il sito si trova all'incrocio di tre tessuti urbani distinti. Il progetto si articola in quattro grandi isolati residenziali su un basamento con spazi per il lavoro, laboratori e nuove imprese giovanili. Si aggiungono un palazzetto della musica, un mercato coperto, una scuola primaria e media, un centro sportivo e un padiglione dell'ombra come luogo d'incontro. Il masterplan si sviluppa in una sequenza nord-sud che alterna spazi quieti e attivi, dalla residenza fino ai volumi pubblici aperti verso il mare.",
        "en": "Unlike recent interventions aimed mainly at tourism and retail, the thesis proposes a project for the port of Palermo designed first of all for its citizens, returning spaces to civic use and placing the daily life of the community at the centre. The site lies at the intersection of three distinct urban fabrics. The project is organised into four large residential blocks on a base with workspaces, workshops and space for new young businesses. These are joined by a music hall, a covered market, a primary and middle school, a sports centre and a shade pavilion as a meeting place. The masterplan unfolds in a north-south sequence alternating quiet and active spaces, from housing to public volumes opening towards the sea."
      },
      "cartella": "palermo",
      "copertina": "tavola-1",
      "colonne": [
        {
          "titolo": {
            "it": "Disegni architettonici",
            "en": "Architectural drawings"
          },
          "immagini": [
            "tavola-1",
            "tavola-2",
            "tavola-4",
            "tavola-5",
            "tavola-7",
            "tavola-6"
          ]
        },
        {
          "titolo": {
            "it": "Lavoro analogico",
            "en": "Analogue work"
          },
          "immagini": [
            "schizzo-3",
            "schizzo-4",
            "schizzo-5",
            "schizzo-7",
            "schizzo-8",
            "schizzo-15",
            "schizzo-12",
            "schizzo-13",
            "schizzo-14",
            "foto-1",
            "foto-2",
            "foto-3",
            "foto-4"
          ]
        }
      ],
      "immagini": [
        [
          "tavola-1",
          1130,
          1600,
          "",
          ""
        ],
        [
          "tavola-2",
          1130,
          1600,
          "",
          ""
        ],
        [
          "tavola-4",
          1600,
          1596,
          "",
          ""
        ],
        [
          "tavola-5",
          1130,
          1600,
          "",
          ""
        ],
        [
          "tavola-7",
          1172,
          1600,
          "",
          ""
        ],
        [
          "tavola-6",
          1172,
          1600,
          "",
          ""
        ],
        [
          "schizzo-3",
          1600,
          1131,
          "",
          ""
        ],
        [
          "schizzo-4",
          1131,
          1600,
          "",
          ""
        ],
        [
          "schizzo-5",
          1600,
          1131,
          "",
          ""
        ],
        [
          "schizzo-7",
          1600,
          1131,
          "",
          ""
        ],
        [
          "schizzo-8",
          1600,
          1131,
          "",
          ""
        ],
        [
          "schizzo-15",
          1600,
          1131,
          "",
          ""
        ],
        [
          "schizzo-12",
          1600,
          1131,
          "",
          ""
        ],
        [
          "schizzo-13",
          1600,
          1131,
          "",
          ""
        ],
        [
          "schizzo-14",
          1600,
          1131,
          "",
          ""
        ],
        [
          "foto-1",
          1600,
          1600,
          "",
          ""
        ],
        [
          "foto-2",
          1600,
          1600,
          "",
          ""
        ],
        [
          "foto-3",
          1600,
          1600,
          "",
          ""
        ],
        [
          "foto-4",
          1600,
          1600,
          "",
          ""
        ]
      ],
      "copertinaRitaglio": [
        "copertina",
        1200,
        799,
        "Vista a volo d'uccello del porto",
        "Bird's-eye view of the port"
      ],
      "mappa": "https://earth.google.com/web/search/Porto%20di%20Palermo",
      "alta": [
        "tavola-1",
        "tavola-2",
        "tavola-4",
        "tavola-5",
        "tavola-7",
        "tavola-6",
        "schizzo-3",
        "schizzo-4",
        "schizzo-5",
        "schizzo-7",
        "schizzo-8",
        "schizzo-15",
        "schizzo-12",
        "schizzo-13",
        "schizzo-14",
        "foto-1",
        "foto-2",
        "foto-3",
        "foto-4"
      ]
    },
    {
      "id": "celio",
      "socio": "parroccini",
      "titolo": {
        "it": "Centro per le Arti al Celio",
        "en": "Centre for the Arts on the Celio"
      },
      "luogo": {
        "it": "Roma",
        "en": "Rome"
      },
      "anno": 2025,
      "tipologia": {
        "it": "Edificio pubblico",
        "en": "Public building"
      },
      "stato": {
        "it": "Universitario",
        "en": "Academic"
      },
      "contesto": {
        "it": "Tesi di laurea, Sapienza Università di Roma",
        "en": "Degree thesis, Sapienza Università di Roma"
      },
      "docenti": "Anna Giovannelli",
      "descrizione": {
        "it": "Il progetto per il Centro per le Arti al Celio amplia l'Antiquarium, affacciato sulla Valle del Colosseo. Un vestibolo accoglie i visitatori, mentre gli ipogei ospitano i servizi dello spazio museale e l'emiciclo funge da spazio espositivo e distributivo. Una basilica ipostila può accogliere conferenze e collega i diversi ambienti, e un propileo con caffetteria segna l'ingresso. Gli horrea sono dedicati alla produzione e all'esibizione artistica, un teatro e un odeon alle rappresentazioni, e il foro alla conservazione e catalogazione dei reperti. Il pecile è un terrapieno panoramico sulla valle.",
        "en": "The design for the Centro per le Arti al Celio extends the Antiquarium, overlooking the Colosseum valley. A vestibule welcomes visitors, the underground spaces house the museum's services, and the hemicycle serves for exhibition and circulation. A hypostyle basilica can host conferences and links the different rooms, while a propylaeum with a café marks the entrance. The horrea are devoted to artistic production and display, a theatre and an odeon to performances, and the forum to conserving and cataloguing finds. The pecile is a panoramic embankment over the valley."
      },
      "cartella": "celio",
      "copertina": "viste-piazza",
      "colonne": [
        {
          "titolo": {
            "it": "Disegni architettonici",
            "en": "Architectural drawings"
          },
          "immagini": [
            "disegno-masterplan",
            "inquadramento",
            "disegno-assonometria-celio",
            "disegno-pianta-ipogea",
            "pianta-terra",
            "disegno-pianta-primo",
            "disegno-coperture-sezione",
            "assonometria",
            "sezioni",
            "viste-sezione",
            "viste-piazza",
            "vista-fotoinserimento"
          ]
        },
        {
          "titolo": {
            "it": "Lavoro analogico",
            "en": "Analogue work"
          },
          "immagini": [
            "schizzo-1",
            "schizzo-2",
            "schizzo-3",
            "schizzo-4",
            "schizzo-5",
            "modello-1",
            "modello-2"
          ]
        }
      ],
      "immagini": [
        [
          "disegno-masterplan",
          1600,
          1528,
          "",
          ""
        ],
        [
          "inquadramento",
          1600,
          1136,
          "",
          ""
        ],
        [
          "disegno-assonometria-celio",
          1600,
          1600,
          "",
          ""
        ],
        [
          "disegno-pianta-ipogea",
          1600,
          497,
          "",
          ""
        ],
        [
          "pianta-terra",
          1600,
          1136,
          "",
          ""
        ],
        [
          "disegno-pianta-primo",
          1600,
          494,
          "",
          ""
        ],
        [
          "disegno-coperture-sezione",
          1600,
          534,
          "",
          ""
        ],
        [
          "assonometria",
          924,
          1600,
          "",
          ""
        ],
        [
          "sezioni",
          1507,
          1600,
          "",
          ""
        ],
        [
          "viste-sezione",
          1600,
          860,
          "",
          ""
        ],
        [
          "viste-piazza",
          1600,
          1065,
          "",
          ""
        ],
        [
          "vista-fotoinserimento",
          1600,
          705,
          "",
          ""
        ],
        [
          "schizzo-1",
          1019,
          456,
          "",
          ""
        ],
        [
          "schizzo-2",
          1019,
          534,
          "",
          ""
        ],
        [
          "schizzo-3",
          1600,
          363,
          "",
          ""
        ],
        [
          "schizzo-4",
          977,
          1439,
          "",
          ""
        ],
        [
          "schizzo-5",
          1019,
          624,
          "",
          ""
        ],
        [
          "modello-1",
          1090,
          1090,
          "",
          ""
        ],
        [
          "modello-2",
          1280,
          710,
          "",
          ""
        ]
      ],
      "copertinaRitaglio": [
        "copertina",
        1200,
        899,
        "Vista dello spazio aperto verso il Colosseo",
        "View of the open space towards the Colosseum"
      ],
      "mappa": "https://earth.google.com/web/search/Celio%2C%20Roma",
      "alta": [
        "disegno-masterplan",
        "inquadramento",
        "disegno-assonometria-celio",
        "disegno-pianta-ipogea",
        "pianta-terra",
        "disegno-pianta-primo",
        "disegno-coperture-sezione",
        "assonometria",
        "sezioni",
        "viste-sezione",
        "viste-piazza",
        "vista-fotoinserimento",
        "schizzo-3"
      ]
    },
    {
      "id": "tuscolano",
      "socio": "telve",
      "titolo": {
        "it": "Riuso del quartiere Tuscolano",
        "en": "Reuse of the Tuscolano district"
      },
      "luogo": {
        "it": "Roma",
        "en": "Rome"
      },
      "anno": 2025,
      "tipologia": {
        "it": "Residenziale",
        "en": "Residential"
      },
      "stato": {
        "it": "Universitario",
        "en": "Academic"
      },
      "contesto": {
        "it": "Tesi di laurea, Sapienza Università di Roma",
        "en": "Degree thesis, Sapienza Università di Roma"
      },
      "docenti": {
        "it": "Barbara Pizzo, Dina Nencini, con il supporto di Maria Clara Ghia",
        "en": "Barbara Pizzo, Dina Nencini, with the support of Maria Clara Ghia"
      },
      "descrizione": {
        "it": "Nel contesto denso e stratificato del quartiere INA-Casa Tuscolano II, progettato nel secondo dopoguerra da Muratori e De Renzi, il progetto di riuso propone il frazionamento di alcuni appartamenti in unità più piccole ed adeguate alle esigenze abitative attuali, accompagnando questo intervento con una serie di inserimenti puntuali di spazi semipubblici nel quartiere. Sostenuta da servizi di carattere pubblico o collettivo, la densificazione resta controllata e avviene senza consumo di suolo o di cubatura: gli interventi sugli appartamenti riguardano il ridisegno delle partizioni interne e l'aggiunta di corpi distributivi esterni leggeri.",
        "en": "Within the dense, layered context of the INA-Casa Tuscolano II district, designed in the postwar period by Muratori and De Renzi, this reuse project proposes subdividing some of the apartments into smaller units better suited to today's housing needs, paired with a series of targeted insertions of semi-public spaces throughout the neighbourhood. This densification is supported by public or collective-use facilities, achieving controlled growth without consuming new land or additional volume: the interventions on the apartments concern the redesign of internal partitions and the addition of lightweight external circulation elements."
      },
      "cartella": "16-tuscolano",
      "copertina": "foto-2",
      "immagini": [
        [
          "foto-2",
          960,
          640,
          "Modello visto dall'alto",
          "Model seen from above"
        ],
        [
          "disegno-1",
          1112,
          1112,
          "Planimetria",
          "Site plan"
        ],
        [
          "foto-4",
          960,
          640,
          "Modello, dettaglio degli edifici in linea",
          "Model, detail of the housing blocks"
        ],
        [
          "disegno-3",
          1112,
          866,
          "Sezione prospettica a mano",
          "Hand-drawn perspective section"
        ],
        [
          "foto-1",
          960,
          640,
          "Modello sul cavalletto",
          "Model on its trestle"
        ],
        [
          "disegno-2",
          867,
          699,
          "Piante degli appartamenti",
          "Plans of the apartments"
        ]
      ],
      "mappa": "https://earth.google.com/web/search/Largo+Spartaco%2C+Roma"
    },
    {
      "id": "livraria",
      "socio": "ghersi",
      "titolo": {
        "it": "Caffetteria e libreria a Maputo",
        "en": "Café and bookshop in Maputo"
      },
      "luogo": {
        "it": "Maputo, Mozambico",
        "en": "Maputo, Mozambique"
      },
      "anno": 2023,
      "tipologia": {
        "it": "Edificio pubblico",
        "en": "Public building"
      },
      "stato": {
        "it": "Universitario",
        "en": "Academic"
      },
      "contesto": {
        "it": "Corso di Architettura degli Interni, Sapienza Università di Roma",
        "en": "Interior Architecture course, Sapienza Università di Roma"
      },
      "docenti": "Andrea Grimaldi",
      "descrizione": {
        "it": "Dopo la riapertura del museo di scienze naturali è nata l'esigenza di dotare l'edificio di uno spazio al servizio di visitatori e cittadini. Il progetto riusa un muro in blocchi di cemento sul retro dell'edificio e vi interviene con il legno, il materiale più conosciuto sul posto. La permeabilità è il tema principale: le superfici che dividono l'interno dal giardino e dal patio sono porose ed effimere, e pareti pieghevoli a persiana aprono completamente la vista sul patio. Gli elementi che danno unità allo spazio sono orizzontali. La grande copertura piana protegge dai monsoni equatoriali, mentre il piano di calpestio è rialzato di 45 cm su una piattaforma in legni locali come ebano e padouk, che distingue gli spazi di sosta da quelli di passaggio e aggiunge un carattere percussivo all'attraversamento.",
        "en": "After the natural science museum reopened, the building needed a space to serve visitors and citizens. The project reuses a concrete block wall at the back of the building and works on it with wood, the material best known locally. Permeability is the main theme: the surfaces dividing the interior from the garden and patio are porous and ephemeral, and folding shutter walls open the view completely onto the patio. The elements that give the space its unity are horizontal. The large flat roof protects from the equatorial monsoons, while the floor is raised 45 cm on a platform of local woods such as ebony and paduk, which separates spaces of rest and passage and adds a percussive character to crossing the building."
      },
      "cartella": "livraria",
      "copertina": "modello-1",
      "colonne": [
        {
          "titolo": {
            "it": "Disegni architettonici",
            "en": "Architectural drawings"
          },
          "immagini": [
            "pianta",
            "prospetto-sezione",
            "sezione-dettaglio"
          ]
        },
        {
          "titolo": {
            "it": "Lavoro analogico",
            "en": "Analogue work"
          },
          "immagini": [
            "modello-4",
            "modello-1",
            "modello-5",
            "modello-3",
            "modello-6",
            "diagramma-1",
            "diagramma-2",
            "diagramma-3"
          ]
        }
      ],
      "immagini": [
        [
          "pianta",
          1600,
          1309,
          "",
          ""
        ],
        [
          "prospetto-sezione",
          1600,
          1074,
          "",
          ""
        ],
        [
          "sezione-dettaglio",
          1600,
          499,
          "",
          ""
        ],
        [
          "modello-4",
          1600,
          1200,
          "",
          ""
        ],
        [
          "modello-1",
          1489,
          1117,
          "",
          ""
        ],
        [
          "modello-5",
          1496,
          1122,
          "",
          ""
        ],
        [
          "modello-3",
          1524,
          1143,
          "",
          ""
        ],
        [
          "modello-6",
          1493,
          1120,
          "",
          ""
        ],
        [
          "diagramma-1",
          1600,
          1600,
          "",
          ""
        ],
        [
          "diagramma-2",
          1600,
          1131,
          "",
          ""
        ],
        [
          "diagramma-3",
          1600,
          1600,
          "",
          ""
        ]
      ],
      "mappa": "https://earth.google.com/web/search/Rua%20dos%20Lusiadas%2C%20Maputo",
      "alta": [
        "pianta",
        "prospetto-sezione",
        "sezione-dettaglio",
        "modello-4",
        "diagramma-1",
        "diagramma-2",
        "diagramma-3"
      ]
    },
    {
      "id": "veio",
      "socio": "parroccini",
      "titolo": {
        "it": "Parco archeologico di Veio",
        "en": "Veio Archaeological Park"
      },
      "luogo": {
        "it": "Veio, Roma",
        "en": "Veio, Rome"
      },
      "anno": 2024,
      "tipologia": {
        "it": "[Tipologia]",
        "en": "[Type]"
      },
      "stato": {
        "it": "Universitario",
        "en": "Academic"
      },
      "contesto": {
        "it": "Laboratorio di sintesi, Sapienza Università di Roma",
        "en": "Synthesis Studio, Sapienza Università di Roma"
      },
      "docenti": "[Docenti]",
      "con": "Francesca Guidi, Gaia Lequaglie",
      "descrizione": {
        "it": "[Descrizione del progetto, da scrivere con Pietro]",
        "en": "[Project description, to be written with Pietro]"
      },
      "cartella": "veio",
      "copertina": "disegno-masterplan-territorio",
      "colonne": [
        {
          "titolo": {
            "it": "Disegni architettonici",
            "en": "Architectural drawings"
          },
          "immagini": [
            "disegno-masterplan-territorio",
            "disegno-masterplan",
            "disegno-pianta",
            "disegno-esploso",
            "disegno-sezione-1",
            "disegno-sezione-3",
            "disegno-sezione-4",
            "vista-1",
            "vista-2",
            "vista-3",
            "vista-4"
          ]
        },
        {
          "titolo": {
            "it": "Lavoro analogico",
            "en": "Analogue work"
          },
          "immagini": [
            "processo",
            "modello-1",
            "modello-2",
            "modello-3",
            "modello-4",
            "sito-1",
            "sito-2"
          ]
        }
      ],
      "immagini": [
        [
          "disegno-masterplan-territorio",
          1600,
          1113,
          "",
          ""
        ],
        [
          "disegno-masterplan",
          1097,
          1600,
          "",
          ""
        ],
        [
          "disegno-pianta",
          1600,
          1480,
          "",
          ""
        ],
        [
          "disegno-esploso",
          1189,
          1600,
          "",
          ""
        ],
        [
          "disegno-sezione-1",
          1600,
          460,
          "",
          ""
        ],
        [
          "disegno-sezione-3",
          1600,
          498,
          "",
          ""
        ],
        [
          "disegno-sezione-4",
          1600,
          349,
          "",
          ""
        ],
        [
          "vista-1",
          1600,
          902,
          "",
          ""
        ],
        [
          "vista-2",
          1240,
          793,
          "",
          ""
        ],
        [
          "vista-3",
          1240,
          793,
          "",
          ""
        ],
        [
          "vista-4",
          1240,
          793,
          "",
          ""
        ],
        [
          "processo",
          1370,
          1258,
          "",
          ""
        ],
        [
          "modello-1",
          1600,
          902,
          "",
          ""
        ],
        [
          "modello-2",
          1600,
          1319,
          "",
          ""
        ],
        [
          "modello-3",
          1600,
          306,
          "",
          ""
        ],
        [
          "modello-4",
          589,
          1142,
          "",
          ""
        ],
        [
          "sito-1",
          589,
          890,
          "",
          ""
        ],
        [
          "sito-2",
          1200,
          1600,
          "",
          ""
        ]
      ],
      "copertinaRitaglio": [
        "copertina",
        1600,
        1200,
        "",
        ""
      ],
      "alta": [
        "disegno-masterplan-territorio",
        "disegno-masterplan",
        "disegno-pianta",
        "disegno-esploso",
        "disegno-sezione-1",
        "disegno-sezione-3",
        "disegno-sezione-4",
        "vista-1",
        "modello-1",
        "modello-2",
        "modello-3",
        "sito-2"
      ]
    },
    {
      "id": "wohnen",
      "socio": "telve",
      "titolo": {
        "it": "Alle müssen wohnen",
        "en": "Alle müssen wohnen"
      },
      "luogo": {
        "it": "Monaco di Baviera",
        "en": "Munich"
      },
      "anno": 2025,
      "tipologia": {
        "it": "Residenziale",
        "en": "Residential"
      },
      "stato": {
        "it": "Universitario",
        "en": "Academic"
      },
      "contesto": {
        "it": "Ricerca per la tesi di laurea, TU München",
        "en": "Thesis research, TU München"
      },
      "docenti": "Anne Kaestle",
      "con": "Simon Schlereth, Laura Schieferdecker, Franka Bienstein, Hannah Essigkrug",
      "descrizione": {
        "it": "Il progetto si posiziona all'interno di Sendlinger Loch, un lotto con un cantiere sospeso, mai costruito perché gli appartamenti progettati erano troppo costosi per l'area che occupavano. Il programma è stato impostato su un'area con abitazioni ad alta densità, comprendente servizi culturali, produttivi e commerciali al piano terra. Attraverso la progettazione di tre tipologie abitative diverse (appartamenti in linea, a ballatoio e duplex) il progetto mantiene una struttura costruttiva semplice per definire appartamenti di diverse dimensioni, rispondendo a un'esigenza abitativa eterogenea per nuclei familiari da uno a quattro componenti.",
        "en": "The project is set within Sendlinger Loch, a stalled construction site, never built because the apartments originally designed were too expensive for the area they occupied. The programme was based on a high-density housing area including cultural, productive and commercial facilities on the ground floor. Through the design of three different housing typologies (corridor apartments, gallery-access apartments and duplexes) the project keeps a simple construction system to define apartments of different sizes, responding to a heterogeneous housing need for households of one to four people."
      },
      "cartella": "15-wohnen",
      "copertina": "pianta-terra",
      "colonne": [
        {
          "titolo": {
            "it": "Lavoro digitale",
            "en": "Digital work"
          },
          "immagini": [
            "pieni-vuoti",
            "planimetria",
            "pianta-interrato",
            "pianta-terra",
            "pianta-primo",
            "pianta-secondo",
            "pianta-sesto",
            "sezione-1",
            "sezione-2",
            "sezione-3",
            "prospetto-1",
            "prospetto-2",
            "prospetto-3",
            "prospetto-4",
            "assonometria-costruttiva",
            "schemi",
            "appartamento-ballatoio",
            "appartamento-linea",
            "duplex-ingresso",
            "duplex-superiore"
          ]
        },
        {
          "titolo": {
            "it": "Lavoro analogico",
            "en": "Analogue work"
          },
          "immagini": [
            "modello-1",
            "modello-2",
            "modello-3",
            "assonometria",
            "schizzo-1",
            "schizzo-2",
            "schizzo-3",
            "schizzo-4",
            "schizzo-5",
            "schizzo-6"
          ]
        }
      ],
      "immagini": [
        [
          "pianta-interrato",
          1112,
          786,
          "Piano interrato",
          "Basement"
        ],
        [
          "pianta-terra",
          1112,
          786,
          "Piano terra",
          "Ground floor"
        ],
        [
          "pianta-primo",
          1112,
          786,
          "Primo piano",
          "First floor"
        ],
        [
          "pianta-secondo",
          786,
          1112,
          "Secondo piano",
          "Second floor"
        ],
        [
          "pianta-sesto",
          1112,
          786,
          "Sesto piano",
          "Sixth floor"
        ],
        [
          "prospetto-1",
          1112,
          786,
          "Prospetto 1",
          "Elevation 1"
        ],
        [
          "prospetto-2",
          1112,
          786,
          "Prospetto 2",
          "Elevation 2"
        ],
        [
          "prospetto-3",
          1112,
          786,
          "Prospetto 3",
          "Elevation 3"
        ],
        [
          "prospetto-4",
          1112,
          786,
          "Prospetto 4",
          "Elevation 4"
        ],
        [
          "appartamento-ballatoio",
          786,
          1112,
          "Appartamento a ballatoio, 1:50",
          "Gallery-access apartment, 1:50"
        ],
        [
          "appartamento-linea",
          786,
          1112,
          "Appartamento in linea, 1:50",
          "Stair-access apartment, 1:50"
        ],
        [
          "duplex-ingresso",
          786,
          1112,
          "Duplex, piano d'ingresso, 1:50",
          "Duplex, entrance level, 1:50"
        ],
        [
          "duplex-superiore",
          786,
          1112,
          "Duplex, piano superiore, 1:50",
          "Duplex, upper level, 1:50"
        ],
        [
          "modello-1",
          1112,
          765,
          "Modello",
          "Model"
        ],
        [
          "modello-2",
          1112,
          741,
          "Modello, dettaglio delle facciate",
          "Model, detail of the façades"
        ],
        [
          "modello-3",
          741,
          1112,
          "Modello sul cavalletto",
          "Model on its trestle"
        ],
        [
          "assonometria",
          1112,
          1048,
          "Assonometria a colori dei tre edifici nel Sendlinger Loch",
          "Colour axonometric view of the three buildings in the Sendlinger Loch"
        ],
        [
          "schizzo-1",
          786,
          1112,
          "",
          ""
        ],
        [
          "schizzo-2",
          786,
          1112,
          "",
          ""
        ],
        [
          "schizzo-3",
          1112,
          786,
          "",
          ""
        ],
        [
          "schizzo-4",
          1112,
          786,
          "",
          ""
        ],
        [
          "schizzo-5",
          1112,
          786,
          "",
          ""
        ],
        [
          "schizzo-6",
          1112,
          786,
          "",
          ""
        ],
        [
          "pieni-vuoti",
          786,
          1112,
          "Pieni e vuoti, 1:5000",
          "Figure-ground plan, 1:5000"
        ],
        [
          "planimetria",
          1112,
          786,
          "Planimetria",
          "Site plan"
        ],
        [
          "sezione-1",
          1112,
          786,
          "Sezione 1",
          "Section 1"
        ],
        [
          "sezione-2",
          1112,
          786,
          "Sezione 2",
          "Section 2"
        ],
        [
          "sezione-3",
          1112,
          786,
          "Sezione 3",
          "Section 3"
        ],
        [
          "assonometria-costruttiva",
          786,
          1112,
          "Assonometria costruttiva",
          "Construction axonometric view"
        ],
        [
          "schemi",
          1112,
          786,
          "Schemi",
          "Diagrams"
        ]
      ],
      "mappa": "https://earth.google.com/web/search/Alramstra%C3%9Fe+14%2C+M%C3%BCnchen",
      "alta": [
        "pieni-vuoti",
        "planimetria",
        "pianta-interrato",
        "pianta-terra",
        "pianta-primo",
        "pianta-secondo",
        "pianta-sesto",
        "sezione-1",
        "sezione-2",
        "sezione-3",
        "prospetto-1",
        "prospetto-2",
        "prospetto-3",
        "prospetto-4",
        "assonometria-costruttiva",
        "schemi",
        "appartamento-ballatoio",
        "appartamento-linea",
        "duplex-ingresso",
        "duplex-superiore",
        "modello-1",
        "modello-2",
        "modello-3",
        "assonometria",
        "schizzo-1",
        "schizzo-2",
        "schizzo-3",
        "schizzo-4",
        "schizzo-5",
        "schizzo-6"
      ]
    },
    {
      "id": "clementina",
      "socio": "ghersi",
      "titolo": {
        "it": "Centro culturale in via Clementina",
        "en": "Cultural centre on Via Clementina"
      },
      "luogo": {
        "it": "Roma",
        "en": "Rome"
      },
      "anno": 2021,
      "tipologia": {
        "it": "Edificio pubblico",
        "en": "Public building"
      },
      "stato": {
        "it": "Universitario",
        "en": "Academic"
      },
      "contesto": {
        "it": "Laboratorio di Progettazione II, Sapienza Università di Roma",
        "en": "Design Studio II, Sapienza Università di Roma"
      },
      "docenti": "Anna Giovannelli",
      "descrizione": {
        "it": "In un contesto in cui apprendimento e lavoro non sono più confinati a luoghi specifici, gli spazi al servizio della comunità diventano un tema sempre più importante per le città. Il centro di via Clementina, nel centro di Roma, ospita spazi di apprendimento aperti, laboratori, sale studio e un auditorium. Il passo strutturale deriva dallo studio dell'isolato: tre campate da nove metri, separate da una campata di servizio di tre metri e mezzo. L'attacco a terra reinterpreta il dislivello di due metri e mezzo della strada, con un ingresso centrale aperto, simile a una piazza coperta, e un ingresso laterale vetrato. Ai piani superiori gli spazi nascono dall'intersezione di piani, in una sequenza di ambienti concavi e convessi.",
        "en": "In a changing context where learning and working are no longer confined to specific places, spaces serving the community are an increasingly important theme for cities. The centre on Via Clementina, in central Rome, houses open learning spaces, workshops, study rooms and an auditorium. The structural spacing comes from a study of the block: three nine-metre bays, separated by a three-and-a-half-metre service bay. The ground floor reinterprets the street's two-and-a-half-metre change in level, with an open central entrance resembling a covered square and a glazed side entrance. On the upper floors, spaces arise from the intersection of planes, in a sequence of concave and convex rooms."
      },
      "cartella": "clementina",
      "copertina": "modello-alto",
      "coperturaIntera": true,
      "immagini": [
        [
          "modello-alto",
          1600,
          929,
          "Modello visto dall'alto",
          "Model seen from above"
        ],
        [
          "modello-corte",
          1600,
          1311,
          "Modello, lato della corte",
          "Model, courtyard side"
        ],
        [
          "modello-interni",
          1600,
          818,
          "Modello, gli spazi interni",
          "Model, the interior"
        ],
        [
          "tavola",
          1600,
          1195,
          "Prospetto, pianta e sezioni",
          "Elevation, plan and sections"
        ],
        [
          "esploso",
          1200,
          1600,
          "Esploso assonometrico",
          "Exploded axonometric view"
        ],
        [
          "griglia",
          1600,
          1012,
          "Griglia dei diagrammi",
          "Grid of diagrams"
        ]
      ],
      "alta": [
        "modello-alto",
        "modello-corte",
        "modello-interni",
        "tavola",
        "esploso",
        "griglia"
      ],
      "mappa": "https://earth.google.com/web/search/Via%20Clementina%2C%20Roma"
    },
    {
      "id": "monti",
      "socio": "parroccini",
      "titolo": {
        "it": "Centro culturale in via Clementina",
        "en": "Cultural centre on Via Clementina"
      },
      "luogo": {
        "it": "Roma",
        "en": "Rome"
      },
      "anno": 2021,
      "tipologia": {
        "it": "Edificio pubblico",
        "en": "Public building"
      },
      "stato": {
        "it": "Universitario",
        "en": "Academic"
      },
      "contesto": {
        "it": "Laboratorio di Progettazione II, Sapienza Università di Roma",
        "en": "Design Studio II, Sapienza Università di Roma"
      },
      "docenti": "Anna Giovannelli",
      "descrizione": {
        "it": "Progetto per un centro culturale nel Rione Monti, con aule studio, biblioteca, caffetteria e auditorium. L'edificio in via Clementina parte dalla comprensione delle dinamiche che hanno portato la città a svilupparsi in quest'area, tra questioni amministrative e commerciali che hanno determinato i tipi edilizi. Il principio insediativo del lotto gotico è la regola che governa la composizione: come nella città storica, una successione di setti divide idealmente il lotto in porzioni spaziali, che possono slittare e svilupparsi da una parte e dall'altra del fronte urbano.",
        "en": "Design for a cultural centre in the Rione Monti, with study rooms, a library, a café and an auditorium. The building on Via Clementina starts from understanding the forces that shaped the city's growth in this area, from the administrative and commercial questions that determined its building types. The settlement principle of the Gothic plot is the rule governing the composition: as in the historic city, a succession of walls ideally divides the plot into spatial portions, which can shift and extend on either side of the urban front."
      },
      "cartella": "monti",
      "copertina": "modello-alto",
      "coperturaIntera": true,
      "immagini": [
        [
          "modello-alto",
          1600,
          740,
          "Modello visto dall'alto",
          "Model seen from above"
        ],
        [
          "modello-piani",
          778,
          1600,
          "Modello, i tre livelli",
          "Model, the three levels"
        ],
        [
          "modello-contesto",
          1600,
          729,
          "Modello nel contesto",
          "Model in its context"
        ],
        [
          "tavola",
          1600,
          1139,
          "Prospetti, sezione prospettica e assonometrie",
          "Elevations, perspective section and axonometric views"
        ],
        [
          "esploso",
          1200,
          1600,
          "Esploso assonometrico",
          "Exploded axonometric view"
        ],
        [
          "griglia",
          1600,
          1012,
          "Griglia dei diagrammi",
          "Grid of diagrams"
        ]
      ],
      "alta": [
        "modello-alto",
        "modello-piani",
        "tavola",
        "esploso",
        "griglia"
      ],
      "mappa": "https://earth.google.com/web/search/Via%20Clementina%2C%20Roma"
    },
    {
      "id": "rionale",
      "socio": "telve",
      "titolo": {
        "it": "Centro culturale in via Clementina",
        "en": "Cultural centre on Via Clementina"
      },
      "luogo": {
        "it": "Roma",
        "en": "Rome"
      },
      "anno": 2021,
      "tipologia": {
        "it": "Edificio pubblico",
        "en": "Public building"
      },
      "stato": {
        "it": "Universitario",
        "en": "Academic"
      },
      "contesto": {
        "it": "Laboratorio di Progettazione II, Sapienza Università di Roma",
        "en": "Design Studio II, Sapienza Università di Roma"
      },
      "docenti": "Anna Giovannelli",
      "descrizione": {
        "it": "Il progetto si pone come un edificio pubblico a servizio del complesso monumentale Angelo Mai nel Rione Monti. I temi approfonditi sono il linguaggio dell'inserimento nel contesto storico, esplicitato nei prospetti verso la strada e il cortile, insieme al dialogo tra spazi di uso collettivo (laboratori e biblioteca) con spazi di carattere pubblico. Il carattere degli isolati di Monti, con un rapporto con la strada netto e definito, genera un forte contrasto tra la facciata esterna chiusa e l'interno aperto verso il cortile tramite svuotamenti di volume. Il piano terra, quasi pubblico, ospita lo spazio espositivo, la libreria e la caffetteria.",
        "en": "The project is conceived as a public building serving the Angelo Mai monumental complex in the Monti district. The themes explored include the language of insertion into the historic context, made explicit in the elevations facing the street and the courtyard, together with the dialogue between spaces of collective use (workshops and a library) and spaces of a public character. The character of the Monti city blocks, with a sharp, well-defined relationship to the street, generates a strong contrast between the closed external façade and the interior, opened toward the courtyard through volumetric voids. The ground floor, almost public in nature, houses the exhibition space, the library and the café."
      },
      "cartella": "02-rionale",
      "copertina": "foto-3",
      "coperturaIntera": true,
      "immagini": [
        [
          "foto-3",
          960,
          788,
          "Modello visto dall'alto",
          "Model seen from above"
        ],
        [
          "foto-1",
          960,
          532,
          "Modello visto di fronte",
          "Model, front view"
        ],
        [
          "disegno-1",
          1112,
          689,
          "Prospetto a mano",
          "Hand-drawn elevation"
        ],
        [
          "disegno-2",
          1038,
          806,
          "Assonometria",
          "Axonometric view"
        ],
        [
          "esploso",
          1200,
          1600,
          "Esploso assonometrico",
          "Exploded axonometric view"
        ],
        [
          "griglia",
          1600,
          693,
          "Griglia dei diagrammi",
          "Grid of diagrams"
        ]
      ],
      "mappa": "https://earth.google.com/web/@41.89596263,12.49241558,44.4674897a,94.70249472d,35y,221.79231323h,0t,0r/data=CgRCAggBOgMKATBKDQj___________8BEAA"
    }
  ]
};
