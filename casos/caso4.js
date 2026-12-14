/* ACTA CERO: En el aire. Reescritura narrativa 3, parte 1. */
ACTA.registerCase("caso4", {
  "titulo": "En el aire · experimental",
  "numero": 4,
  "guardado": 3,
  "intro": "Una voz al aire, una cabina cerrada y una artista de efectos sonoros acusada de homicidio.",
  "FISCAL": "fiscal",
  "FISCAL_PRESS": [],
  "CHARS": {
    "ines": {
      "name": "Justo",
      "skin": "#f0c39d",
      "hair": "#3b2416",
      "suit": "#1f3a6b",
      "accent": "#e6c34a",
      "style": "long",
      "voice": 820,
      "pos": "defensa"
    },
    "chayo": {
      "name": "Chayo",
      "skin": "#f0c8a8",
      "hair": "#6a3a22",
      "suit": "#9a2a38",
      "accent": "#f2a0b0",
      "style": "long",
      "voice": 980,
      "pos": "defensa"
    },
    "fiscal": {
      "name": "Fiscal Penna",
      "skin": "#f2cfac",
      "hair": "#7a5230",
      "suit": "#6b1d2a",
      "accent": "#e2b23c",
      "style": "slick",
      "voice": 300,
      "pos": "fiscalia"
    },
    "jueza": {
      "name": "Jueza Ossandón",
      "skin": "#dba97f",
      "hair": "#d9d9d9",
      "suit": "#17171c",
      "accent": "#f2f2f2",
      "style": "bun",
      "voice": 620,
      "pos": "juez"
    },
    "eduardo": {
      "name": "Estuardo",
      "skin": "#d6a27a",
      "hair": "#3a2e26",
      "suit": "#c8a878",
      "accent": "#b8502a",
      "style": "messy",
      "voice": 360,
      "pos": "estrado"
    },
    "lola": {
      "name": "Lola",
      "skin": "#eac49e",
      "hair": "#3d2c26",
      "suit": "#c89124",
      "accent": "#694b2e",
      "style": "messy",
      "voice": 900,
      "pos": "estrado",
      "look": {
        "outfit": "cardigan",
        "fem": 1
      }
    },
    "eliana": {
      "name": "Eliana",
      "skin": "#e2b997",
      "hair": "#a69d93",
      "suit": "#5c766e",
      "accent": "#d9cab0",
      "style": "bun",
      "voice": 680,
      "pos": "estrado",
      "look": {
        "outfit": "cardigan",
        "fem": 1
      }
    },
    "ramiro": {
      "name": "Ramiro",
      "skin": "#deb69a",
      "hair": "#332b26",
      "suit": "#515763",
      "accent": "#b68353",
      "style": "slick",
      "voice": 390,
      "pos": "estrado"
    }
  },
  "EVIDENCE": [
    {
      "id": "credencial",
      "name": "Credencial",
      "desc": "Justo Valdivia. Defensor penal público.",
      "icon": "🪪",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación"
    }
  ],
  "EVIMG": {
    "credencial": "assets/pruebas/credencial.png",
    "escena": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23515c63%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%2381786b%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2233%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2266%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2299%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22132%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22198%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22231%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2283%22%20width%3D%22124%22%20height%3D%2212%22%20fill%3D%22%23a28261%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Crect%20x%3D%22120%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Cpath%20d%3D%22M62%2083V41L110%2065%22%20stroke%3D%22%23a0a6ab%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2259%22%20width%3D%2226%22%20height%3D%2213%22%20rx%3D%225%22%20fill%3D%22%23c4c7c7%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2218%22%20width%3D%2278%22%20height%3D%2255%22%20fill%3D%22%237c8e90%22%2F%3E%3Crect%20x%3D%22170%22%20y%3D%2222%22%20width%3D%2264%22%20height%3D%2245%22%20fill%3D%22%2335464d%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2272%22%20width%3D%2278%22%20height%3D%226%22%20fill%3D%22%23b5a38a%22%2F%3E%3Cpath%20d%3D%22M154%20142l48%20-15%2025%2024%20-46%2016z%22%20fill%3D%22%23344e53%22%20stroke%3D%22%2326383a%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M181%20167l-5%2022m46%20-39%2012%2022%22%20stroke%3D%22%23303b3e%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%2294%22%20y%3D%2272%22%20width%3D%2214%22%20height%3D%2211%22%20fill%3D%22%23f3ead6%22%2F%3E%3C%2Fsvg%3E",
    "ensayo": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2358656b%22%2F%3E%3Ccircle%20cx%3D%22170%22%20cy%3D%2255%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M150%20136L155%2070Q170%2063%20185%2070L192%20136Z%22%20fill%3D%22%23776357%22%20stroke%3D%22%2335413c%22%2F%3E%3Cpath%20d%3D%22M37%20151L54%2062L115%2088%22%20stroke%3D%22%23b7bfc1%22%20stroke-width%3D%229%22%20fill%3D%22none%22%2F%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%22150%22%20r%3D%2222%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M20%20145h36%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M52%20168l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%2220%22%20fill%3D%22%23222%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2214%22%20font-family%3D%22sans-serif%22%20font-size%3D%2211%22%20fill%3D%22%23eee%22%3EENSAYO%20%C2%B7%2018%3A23%3C%2Ftext%3E%3C%2Fsvg%3E",
    "f41": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2379837a%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2222%22%20width%3D%2248%22%20height%3D%22139%22%20fill%3D%22%23454e48%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2225%22%20width%3D%2242%22%20height%3D%2240%22%20fill%3D%22%2385928a%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2228%22%20width%3D%2294%22%20height%3D%2274%22%20fill%3D%22%2342534d%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2298%22%20width%3D%2294%22%20height%3D%225%22%20fill%3D%22%23b8bbb1%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2248%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M173%20129L178%2063Q193%2056%20208%2063L215%20129Z%22%20fill%3D%22%2364695d%22%20stroke%3D%22%2335413c%22%2F%3E%3Ccircle%20cx%3D%22121%22%20cy%3D%2289%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M101%20170L106%20104Q121%2097%20136%20104L143%20170Z%22%20fill%3D%22%23788473%22%20stroke%3D%22%2335413c%22%2F%3E%3Cpath%20d%3D%22M135%20108L162%2091%22%20stroke%3D%22%23a6ac9c%22%20stroke-width%3D%229%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%2280%22%20width%3D%2215%22%20height%3D%2213%22%20fill%3D%22%23edead9%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%2217%22%20fill%3D%22%23252d29%22%2F%3E%3Ctext%20x%3D%227%22%20y%3D%2212%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23eee%22%3ECAM%2001%20%2002%2F12%20%2018%3A41%3A26%3C%2Ftext%3E%3C%2Fsvg%3E",
    "f54": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2379837a%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2222%22%20width%3D%2248%22%20height%3D%22139%22%20fill%3D%22%23454e48%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2225%22%20width%3D%2242%22%20height%3D%2240%22%20fill%3D%22%2385928a%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2228%22%20width%3D%2294%22%20height%3D%2274%22%20fill%3D%22%2342534d%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2298%22%20width%3D%2294%22%20height%3D%225%22%20fill%3D%22%23b8bbb1%22%2F%3E%3Ccircle%20cx%3D%22125%22%20cy%3D%2253%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M105%20134L110%2068Q125%2061%20140%2068L147%20134Z%22%20fill%3D%22%23404a46%22%20stroke%3D%22%2335413c%22%2F%3E%3Cpath%20d%3D%22M110%2081L85%20123M138%2081L168%20125%22%20stroke%3D%22%23404a46%22%20stroke-width%3D%2213%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%22107%22%20width%3D%2251%22%20height%3D%2255%22%20fill%3D%22%23c2c5b5%22%2F%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%22132%22%20r%3D%2217%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M68%20127h26%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M90%20145l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%2217%22%20fill%3D%22%23252d29%22%2F%3E%3Ctext%20x%3D%227%22%20y%3D%2212%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23eee%22%3ECAM%2001%20%2002%2F12%20%2018%3A54%3A09%3C%2Ftext%3E%3C%2Fsvg%3E",
    "foto": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2367716e%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%23746c61%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%2215%22%20width%3D%2254%22%20height%3D%22122%22%20fill%3D%22%23655548%22%2F%3E%3Ccircle%20cx%3D%22216%22%20cy%3D%22145%22%20r%3D%2219%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M201%20140h30%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M227%20160l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2218%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23eee%22%3E03%2F12%20%C2%B7%20SALA%20DE%20CONTROL%3C%2Ftext%3E%3C%2Fsvg%3E",
    "pericia": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23e7e0cd%22%2F%3E%3Ctext%20x%3D%2212%22%20y%3D%2217%22%20font-family%3D%22sans-serif%22%20font-size%3D%2212%22%20fill%3D%22%23343e43%22%3EPERICIA%20COMPLEMENTARIA%3C%2Ftext%3E%3Ctext%20x%3D%2212%22%20y%3D%2239%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3EInstalado%3C%2Ftext%3E%3Ctext%20x%3D%22145%22%20y%3D%2239%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3ESeparado%3C%2Ftext%3E%3Crect%20x%3D%2215%22%20y%3D%2276%22%20width%3D%2264%22%20height%3D%2236%22%20fill%3D%22%23717b83%22%2F%3E%3Crect%20x%3D%2279%22%20y%3D%2258%22%20width%3D%2230%22%20height%3D%2272%22%20fill%3D%22%23929ca2%22%2F%3E%3Crect%20x%3D%2276%22%20y%3D%2275%22%20width%3D%225%22%20height%3D%2239%22%20fill%3D%22%23ae4e40%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2294%22%20r%3D%2236%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M161%2089h64%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M221%20126l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2294%22%20r%3D%2216%22%20fill%3D%22%23b15a4d%22%20stroke%3D%22%23535b60%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%2212%22%20y%3D%22156%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3ELa%20cara%20de%20uni%C3%B3n%20queda%20cubierta%3C%2Ftext%3E%3Ctext%20x%3D%2212%22%20y%3D%22170%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3Ecuando%20la%20pieza%20est%C3%A1%20instalada.%3C%2Ftext%3E%3C%2Fsvg%3E",
    "pieza": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23d8d8cd%22%2F%3E%3Ccircle%20cx%3D%22128%22%20cy%3D%2295%22%20r%3D%2258%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M74%2090h108%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M178%20149l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3C%2Fsvg%3E"
  },
  "EVX": {
    "autopsia": {
      "id": "autopsia",
      "name": "Autopsia",
      "desc": "Ismael Salinas. Muerte entre 18:30 y 19:10. Una lesión contundente en la cabeza. Peritaje del objeto pendiente.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación"
    },
    "accesos": {
      "id": "accesos",
      "name": "Registro de accesos",
      "desc": "18:20 entran Lola e Ismael. 18:34 sale Lola. 18:46 entra Ramiro; sale 18:54. 19:02 entra Lola; sale 19:04. No hay otros accesos. La cámara registra puerta y ventanilla.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación"
    },
    "escena": {
      "id": "escena",
      "name": "Foto de la cabina",
      "desc": "Soporte de micrófono en el suelo. Sangre de Ismael en el brazo metálico. En la imagen falta el contrapeso.",
      "icon": "📷",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23515c63%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%2381786b%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2233%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2266%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2299%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22132%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22198%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22231%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2283%22%20width%3D%22124%22%20height%3D%2212%22%20fill%3D%22%23a28261%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Crect%20x%3D%22120%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Cpath%20d%3D%22M62%2083V41L110%2065%22%20stroke%3D%22%23a0a6ab%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2259%22%20width%3D%2226%22%20height%3D%2213%22%20rx%3D%225%22%20fill%3D%22%23c4c7c7%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2218%22%20width%3D%2278%22%20height%3D%2255%22%20fill%3D%22%237c8e90%22%2F%3E%3Crect%20x%3D%22170%22%20y%3D%2222%22%20width%3D%2264%22%20height%3D%2245%22%20fill%3D%22%2335464d%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2272%22%20width%3D%2278%22%20height%3D%226%22%20fill%3D%22%23b5a38a%22%2F%3E%3Cpath%20d%3D%22M154%20142l48%20-15%2025%2024%20-46%2016z%22%20fill%3D%22%23344e53%22%20stroke%3D%22%2326383a%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M181%20167l-5%2022m46%20-39%2012%2022%22%20stroke%3D%22%23303b3e%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%2294%22%20y%3D%2272%22%20width%3D%2214%22%20height%3D%2211%22%20fill%3D%22%23f3ead6%22%2F%3E%3C%2Fsvg%3E"
    },
    "ensayo": {
      "id": "ensayo",
      "name": "Video del ensayo",
      "desc": "18:23. Saludo de Ismael, una tos, dos golpes de una tapa y la voz de Lola: «¡Pucha, se me cayó!». Contrapeso con franja roja instalado.",
      "icon": "🎞️",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2358656b%22%2F%3E%3Ccircle%20cx%3D%22170%22%20cy%3D%2255%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M150%20136L155%2070Q170%2063%20185%2070L192%20136Z%22%20fill%3D%22%23776357%22%20stroke%3D%22%2335413c%22%2F%3E%3Cpath%20d%3D%22M37%20151L54%2062L115%2088%22%20stroke%3D%22%23b7bfc1%22%20stroke-width%3D%229%22%20fill%3D%22none%22%2F%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%22150%22%20r%3D%2222%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M20%20145h36%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M52%20168l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%2220%22%20fill%3D%22%23222%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2214%22%20font-family%3D%22sans-serif%22%20font-size%3D%2211%22%20fill%3D%22%23eee%22%3EENSAYO%20%C2%B7%2018%3A23%3C%2Ftext%3E%3C%2Fsvg%3E"
    },
    "emision": {
      "id": "emision",
      "name": "Audio de emisión",
      "desc": "19:00. Mismo saludo, tos y dos golpes, sin la intervención de Lola. Continúa una cortina musical.",
      "icon": "📻",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación"
    },
    "consola": {
      "id": "consola",
      "name": "Esquema de consola",
      "desc": "M1: micrófono de cabina. P1: reproductor. Ambas entradas pueden emitirse por radio.",
      "icon": "🎚️",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación"
    },
    "f41": {
      "id": "f41",
      "name": "Fotograma 18:41",
      "desc": "Ismael recibe una taza por la ventanilla. Eliana confirma que conversaron personalmente. Hora sincronizada con el registro de accesos.",
      "icon": "📷",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2379837a%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2222%22%20width%3D%2248%22%20height%3D%22139%22%20fill%3D%22%23454e48%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2225%22%20width%3D%2242%22%20height%3D%2240%22%20fill%3D%22%2385928a%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2228%22%20width%3D%2294%22%20height%3D%2274%22%20fill%3D%22%2342534d%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2298%22%20width%3D%2294%22%20height%3D%225%22%20fill%3D%22%23b8bbb1%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2248%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M173%20129L178%2063Q193%2056%20208%2063L215%20129Z%22%20fill%3D%22%2364695d%22%20stroke%3D%22%2335413c%22%2F%3E%3Ccircle%20cx%3D%22121%22%20cy%3D%2289%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M101%20170L106%20104Q121%2097%20136%20104L143%20170Z%22%20fill%3D%22%23788473%22%20stroke%3D%22%2335413c%22%2F%3E%3Cpath%20d%3D%22M135%20108L162%2091%22%20stroke%3D%22%23a6ac9c%22%20stroke-width%3D%229%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%2280%22%20width%3D%2215%22%20height%3D%2213%22%20fill%3D%22%23edead9%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%2217%22%20fill%3D%22%23252d29%22%2F%3E%3Ctext%20x%3D%227%22%20y%3D%2212%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23eee%22%3ECAM%2001%20%2002%2F12%20%2018%3A41%3A26%3C%2Ftext%3E%3C%2Fsvg%3E"
    },
    "f54": {
      "id": "f54",
      "name": "Fotograma 18:54",
      "desc": "Ramiro sale de la cabina con una carpeta y un objeto circular en la mano derecha.",
      "icon": "📷",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2379837a%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2222%22%20width%3D%2248%22%20height%3D%22139%22%20fill%3D%22%23454e48%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2225%22%20width%3D%2242%22%20height%3D%2240%22%20fill%3D%22%2385928a%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2228%22%20width%3D%2294%22%20height%3D%2274%22%20fill%3D%22%2342534d%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2298%22%20width%3D%2294%22%20height%3D%225%22%20fill%3D%22%23b8bbb1%22%2F%3E%3Ccircle%20cx%3D%22125%22%20cy%3D%2253%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M105%20134L110%2068Q125%2061%20140%2068L147%20134Z%22%20fill%3D%22%23404a46%22%20stroke%3D%22%2335413c%22%2F%3E%3Cpath%20d%3D%22M110%2081L85%20123M138%2081L168%20125%22%20stroke%3D%22%23404a46%22%20stroke-width%3D%2213%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%22107%22%20width%3D%2251%22%20height%3D%2255%22%20fill%3D%22%23c2c5b5%22%2F%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%22132%22%20r%3D%2217%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M68%20127h26%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M90%20145l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%2217%22%20fill%3D%22%23252d29%22%2F%3E%3Ctext%20x%3D%227%22%20y%3D%2212%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23eee%22%3ECAM%2001%20%2002%2F12%20%2018%3A54%3A09%3C%2Ftext%3E%3C%2Fsvg%3E"
    },
    "foto": {
      "id": "foto",
      "name": "Foto del control",
      "desc": "3 de diciembre. Un disco metálico con franja roja y muesca sujeta la puerta de la sala de control.",
      "icon": "📷",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2367716e%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%23746c61%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%2215%22%20width%3D%2254%22%20height%3D%22122%22%20fill%3D%22%23655548%22%2F%3E%3Ccircle%20cx%3D%22216%22%20cy%3D%22145%22%20r%3D%2219%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M201%20140h30%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M227%20160l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2218%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23eee%22%3E03%2F12%20%C2%B7%20SALA%20DE%20CONTROL%3C%2Ftext%3E%3C%2Fsvg%3E"
    },
    "facturas": {
      "id": "facturas",
      "name": "Facturas de mantenimiento",
      "desc": "Pagos a RC Servicios, empresa vinculada a Ramiro. Las reparaciones no constan realizadas. Ismael preparaba una revisión.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación"
    },
    "pieza": {
      "id": "pieza",
      "name": "Contrapeso",
      "desc": "Pieza recuperada en el control. Franja roja y muesca coinciden con las imágenes. Sangre de la víctima.",
      "icon": "⚙️",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación"
    },
    "pericia": {
      "id": "pericia",
      "name": "Pericia complementaria",
      "desc": "La lesión corresponde a la cara de unión del contrapeso, cubierta cuando está instalado. El examen identifica la pieza recuperada como la misma del video.",
      "icon": "📋",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23e7e0cd%22%2F%3E%3Ctext%20x%3D%2212%22%20y%3D%2217%22%20font-family%3D%22sans-serif%22%20font-size%3D%2212%22%20fill%3D%22%23343e43%22%3EPERICIA%20COMPLEMENTARIA%3C%2Ftext%3E%3Ctext%20x%3D%2212%22%20y%3D%2239%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3EInstalado%3C%2Ftext%3E%3Ctext%20x%3D%22145%22%20y%3D%2239%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3ESeparado%3C%2Ftext%3E%3Crect%20x%3D%2215%22%20y%3D%2276%22%20width%3D%2264%22%20height%3D%2236%22%20fill%3D%22%23717b83%22%2F%3E%3Crect%20x%3D%2279%22%20y%3D%2258%22%20width%3D%2230%22%20height%3D%2272%22%20fill%3D%22%23929ca2%22%2F%3E%3Crect%20x%3D%2276%22%20y%3D%2275%22%20width%3D%225%22%20height%3D%2239%22%20fill%3D%22%23ae4e40%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2294%22%20r%3D%2236%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M161%2089h64%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M221%20126l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2294%22%20r%3D%2216%22%20fill%3D%22%23b15a4d%22%20stroke%3D%22%23535b60%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%2212%22%20y%3D%22156%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3ELa%20cara%20de%20uni%C3%B3n%20queda%20cubierta%3C%2Ftext%3E%3Ctext%20x%3D%2212%22%20y%3D%22170%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3Ecuando%20la%20pieza%20est%C3%A1%20instalada.%3C%2Ftext%3E%3C%2Fsvg%3E"
    }
  },
  "PROFILES": [
    {
      "id": "ines",
      "who": "ines",
      "name": "Justo",
      "desc": "Defensor penal público."
    },
    {
      "id": "chayo",
      "who": "chayo",
      "name": "Chayo",
      "desc": "Fotoperiodista."
    },
    {
      "id": "fiscal",
      "who": "fiscal",
      "name": "Fiscal Penna",
      "desc": "Máximo Penna. Fiscal."
    },
    {
      "id": "jueza",
      "who": "jueza",
      "name": "Jueza Ossandón",
      "desc": "Preside el juicio."
    },
    {
      "id": "eduardo",
      "who": "eduardo",
      "name": "Estuardo",
      "desc": "Investigador."
    },
    {
      "id": "lola",
      "who": "lola",
      "name": "Lola",
      "desc": "Dolores Rojas, artista de efectos de Radio La Boya. Acusada."
    },
    {
      "id": "eliana",
      "who": "eliana",
      "name": "Eliana",
      "desc": "Recepcionista de Radio La Boya."
    },
    {
      "id": "ramiro",
      "who": "ramiro",
      "name": "Ramiro",
      "desc": "Productor de Radio La Boya."
    },
    {
      "id": "ismael",
      "name": "Ismael Salinas",
      "icon": "📻",
      "desc": "Locutor y director de Radio La Boya. La víctima."
    }
  ],
  "WRONG": [
    [
      {
        "who": "ines",
        "text": "¡Esta prueba contradice su declaración!",
        "bubble": "objecion",
        "pose": "point",
        "anim": "slam"
      },
      {
        "who": "jueza",
        "text": "¿Qué parte de la declaración?"
      },
      {
        "who": "ines",
        "text": "La parte que..."
      },
      {
        "who": "fiscal",
        "text": "Puede tomarse un momento. La prueba no se va a mover."
      },
      {
        "who": "jueza",
        "text": "Objeción infundada.",
        "damage": true,
        "mood": "disappoint"
      }
    ],
    [
      {
        "who": "ines",
        "text": "¡Su Señoría, mire esto!",
        "bubble": "objecion",
        "pose": "point"
      },
      {
        "who": "jueza",
        "text": "Ya la vimos, abogado. ¿Qué demuestra?"
      },
      {
        "who": "ines",
        "text": "(Nada sobre lo que acaba de decir. Genial.)",
        "mood": "sweat"
      },
      {
        "who": "jueza",
        "text": "Se lo descuento a la defensa.",
        "damage": true,
        "mood": "disappoint"
      }
    ]
  ],
  "CROSS": {
    "saludo": {
      "who": "eliana",
      "title": "El saludo de las siete",
      "music": "interrogatorio",
      "loopHint": [
        {
          "who": "ines",
          "text": "(La testigo habla de algo que oyó, no de algo que vio.)",
          "mood": "think"
        }
      ],
      "statements": [
        {
          "id": "a",
          "text": "Estuve en recepción toda la tarde.",
          "press": [
            {
              "who": "ines",
              "text": "¿No salió de recepción?"
            },
            {
              "who": "eliana",
              "text": "A la cocina, por supuesto."
            },
            {
              "who": "jueza",
              "text": "Eso cuenta como salir, testigo."
            },
            {
              "who": "eliana",
              "text": "Ah. Entonces salí unas quince veces."
            }
          ]
        },
        {
          "id": "b",
          "text": "A las siete comenzó el programa de don Ismael.",
          "press": [
            {
              "who": "ines",
              "text": "¿Cómo sabe que eran las siete?"
            },
            {
              "who": "eliana",
              "text": "Terminó el aviso de la carnicería."
            },
            {
              "who": "ines",
              "text": "¿La vaca?"
            },
            {
              "who": "eliana",
              "text": "La vaca."
            },
            {
              "who": "jueza",
              "text": "¿Y la vaca da la hora?"
            },
            {
              "who": "eliana",
              "text": "Todos los días a las siete, señora jueza."
            }
          ]
        },
        {
          "id": "c",
          "text": "Reconocí su saludo. Lo hacía todos los lunes.",
          "press": [
            {
              "who": "ines",
              "text": "¿Nunca se equivocaba de saludo?"
            },
            {
              "who": "eliana",
              "text": "Una vez dijo buenos días."
            },
            {
              "who": "ines",
              "text": "¿Y qué hizo?"
            },
            {
              "who": "eliana",
              "text": "Dijo que era para los que recién se estaban levantando."
            }
          ]
        },
        {
          "id": "d",
          "text": "Lo escuché en directo. Hasta lo oí toser.",
          "press": [
            {
              "who": "ines",
              "text": "¿Lo tenía a la vista?"
            },
            {
              "who": "eliana",
              "text": "No, estaba contando las monedas de la caja."
            },
            {
              "who": "ines",
              "text": "¿Entonces lo oyó por el receptor?"
            },
            {
              "who": "eliana",
              "text": "Por la radio que tengo en el mesón."
            }
          ],
          "contra": "ensayo",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Escuche otra vez esa tos, Su Señoría!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "ensayo"
            },
            {
              "who": null,
              "text": "Emisión: una tos. Dos golpes. El saludo continúa.",
              "pos": "negro"
            },
            {
              "who": null,
              "text": "Ensayo: la misma tos y los mismos golpes. «¡Pucha, se me cayó!»",
              "pos": "negro"
            },
            {
              "who": "lola",
              "text": "¡Esa era la tapa buena!",
              "pos": "defensa"
            },
            {
              "who": "jueza",
              "text": "¿Cómo dice?"
            },
            {
              "who": "lola",
              "text": "La que se me cayó. La otra no suena así.",
              "pos": "defensa"
            },
            {
              "who": "ines",
              "text": "El ensayo y la emisión contienen los mismos sonidos."
            },
            {
              "who": "ines",
              "text": "Incluso la pausa antes de que Ismael siga hablando."
            },
            {
              "who": "jueza",
              "text": "Pero en la emisión no se oye a la señorita Rojas."
            },
            {
              "who": "ines",
              "text": "¡Porque es el saludo del ensayo, no uno en directo!",
              "pose": "point"
            },
            {
              "who": "eliana",
              "text": "..."
            },
            {
              "who": "eliana",
              "text": "¿Entonces él ya no me podía oír?"
            },
            {
              "who": "fiscal",
              "text": "Eso todavía no lo sabemos.",
              "bubble": "objecion",
              "pose": "point"
            },
            {
              "who": "fiscal",
              "text": "Un locutor puede estar vivo mientras se emite su grabación."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "fiscal",
              "text": "Ya no puedo asegurar que estuviera vivo a las siete. ¿Puede usted asegurar que no?"
            }
          ]
        },
        {
          "id": "e",
          "text": "Poco después Lola entró y encontró el cuerpo.",
          "press": [
            {
              "who": "ines",
              "text": "¿Vio que Lola llevara algo?"
            },
            {
              "who": "eliana",
              "text": "El pan. Lo había encargado yo."
            },
            {
              "who": "ines",
              "text": "¿Y cuando salió?"
            },
            {
              "who": "eliana",
              "text": "Nada. Ni siquiera me dijo qué había pasado. Me tiró del brazo."
            }
          ]
        }
      ]
    },
    "respaldo": {
      "who": "ramiro",
      "title": "Una grabación de respaldo",
      "music": "interrogatorio",
      "statements": [
        {
          "id": "a",
          "text": "Ismael siempre tenía grabaciones de respaldo.",
          "press": [
            {
              "who": "ines",
              "text": "Ayer me dijo que era en directo."
            },
            {
              "who": "ramiro",
              "text": "El programa, abogado. El saludo dura treinta segundos."
            },
            {
              "who": "ines",
              "text": "Me pudo haber dicho que esos treinta segundos eran distintos."
            },
            {
              "who": "ramiro",
              "text": "Llevamos más de treinta segundos hablando de ellos."
            }
          ]
        },
        {
          "id": "b",
          "text": "Entré para dejarle unas facturas.",
          "press": [
            {
              "who": "ines",
              "text": "¿Cuántas facturas?"
            },
            {
              "who": "ramiro",
              "text": "Una carpeta."
            },
            {
              "who": "ines",
              "text": "¿De qué eran?"
            },
            {
              "who": "ramiro",
              "text": "Mantenimiento."
            },
            {
              "who": "ines",
              "text": "¿Y qué tenía que decirle de ellas?"
            },
            {
              "who": "ramiro",
              "text": "Nada. Solo se las dejé."
            }
          ]
        },
        {
          "id": "c",
          "text": "Estaba de espaldas. No me respondió.",
          "press": [
            {
              "who": "ines",
              "text": "¿Le habló?"
            },
            {
              "who": "ramiro",
              "text": "Le dije que le había dejado las facturas."
            },
            {
              "who": "ines",
              "text": "¿Y qué respondió?"
            },
            {
              "who": "ramiro",
              "text": "No respondió."
            },
            {
              "who": "ines",
              "text": "¿Le vio la cara?"
            },
            {
              "who": "ramiro",
              "text": "Estaba de espaldas."
            },
            {
              "who": "jueza",
              "text": "Señor Cifuentes. ¿Puede decir que lo vio vivo?"
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "ramiro",
              "text": "No, Su Señoría."
            }
          ],
          "ends": true
        },
        {
          "id": "d",
          "text": "A las siete reproduje el saludo que teníamos preparado.",
          "press": [
            {
              "who": "ines",
              "text": "¿Quién puso el archivo al aire?"
            },
            {
              "who": "ramiro",
              "text": "Yo."
            },
            {
              "who": "ines",
              "text": "¿Era parte de la programación habitual?"
            },
            {
              "who": "ramiro",
              "text": "Era un archivo de respaldo."
            }
          ]
        },
        {
          "id": "e",
          "text": "Pensé que hablaría al terminar la cortina.",
          "press": [
            {
              "who": "ines",
              "text": "¿Qué hizo cuando no habló?"
            },
            {
              "who": "ramiro",
              "text": "Puse música."
            },
            {
              "who": "ines",
              "text": "¿No fue a buscarlo?"
            },
            {
              "who": "ramiro",
              "text": "No alcancé. Lola salió gritando."
            }
          ]
        }
      ],
      "loopHint": [
        {
          "who": "ines",
          "text": "(¿Hasta dónde llega lo que Ramiro observó personalmente?)",
          "mood": "think"
        }
      ]
    },
    "pieza": {
      "who": "ramiro",
      "title": "Un objeto sin importancia",
      "music": "interrogatorio",
      "statements": [
        {
          "id": "a",
          "text": "Entré a entregar unas facturas.",
          "press": [
            {
              "who": "ines",
              "text": "¿Facturas de RC Servicios?"
            },
            {
              "who": "ramiro",
              "text": "Sí."
            },
            {
              "who": "jueza",
              "text": "¿Qué significa RC?"
            },
            {
              "who": "ramiro",
              "text": "Ramiro Cifuentes."
            },
            {
              "who": "fiscal",
              "text": "Es la empresa del testigo. La fiscalía verificó el vínculo."
            }
          ]
        },
        {
          "id": "b",
          "text": "No toqué el micrófono ni sus accesorios.",
          "press": [
            {
              "who": "ines",
              "text": "¿No lo acomodó ni un poco?"
            },
            {
              "who": "ramiro",
              "text": "Ismael lo dejaba a su altura. Si alguien lo movía, se daba cuenta."
            },
            {
              "who": "ines",
              "text": "¿Tan cuidadoso era?"
            },
            {
              "who": "ramiro",
              "text": "Más que yo."
            }
          ]
        },
        {
          "id": "c",
          "text": "El contrapeso llevaba varios días en el control.",
          "press": [
            {
              "who": "ines",
              "text": "¿Desde antes del lunes?"
            },
            {
              "who": "ramiro",
              "text": "Sí."
            }
          ],
          "contra": "ensayo",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡El lunes todavía estaba en el micrófono!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "ensayo"
            },
            {
              "who": "ramiro",
              "text": "Tenemos más de uno."
            },
            {
              "who": "ines",
              "text": "¿También les pintan la misma raya?"
            },
            {
              "who": "fiscal",
              "text": "El informe confirma que la muesca y la marca corresponden a la pieza recuperada.",
              "show": "pericia"
            },
            {
              "who": "ramiro",
              "text": "Entonces me confundí de día."
            },
            {
              "who": "jueza",
              "text": "¿De día o de lugar?"
            },
            {
              "who": "ramiro",
              "text": "Bueno... Lola también estaba ahí. Pudo sacarla ella."
            },
            {
              "who": "fiscal",
              "text": "La grabación es de las seis veintitrés. Lola salió a las seis treinta y cuatro."
            },
            {
              "who": "fiscal",
              "text": "Son once minutos que la defensa aún debe explicar."
            }
          ],
          "sigue": true,
          "revela": [
            "f"
          ]
        },
        {
          "id": "d",
          "text": "Lo utilizaba como tope de puerta.",
          "press": [
            {
              "who": "ines",
              "text": "¿Por qué lo guardó ayer?"
            },
            {
              "who": "ramiro",
              "text": "Su amiga empezó a hacerle fotos a todo."
            },
            {
              "who": "chayo",
              "text": "¿Le molestó la foto?",
              "pos": "defensa"
            },
            {
              "who": "ramiro",
              "text": "¡Me molestó que me moviera la puerta!"
            }
          ]
        },
        {
          "id": "e",
          "text": "Cuando salí, solo llevaba mi carpeta.",
          "press": [
            {
              "who": "ines",
              "text": "¿La carpeta en qué mano?"
            },
            {
              "who": "ramiro",
              "text": "¿Qué sé yo? En una de las dos."
            },
            {
              "who": "ines",
              "text": "¿Y en la otra?"
            },
            {
              "who": "ramiro",
              "text": "Nada."
            }
          ],
          "contra": "f54",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡La cámara no dice lo mismo!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "f54"
            },
            {
              "who": "jueza",
              "text": "A ver, abogado. Muéstreme la parte de la imagen que contradice al testigo."
            }
          ],
          "requiere": "c"
        },
        {
          "id": "f",
          "text": "Lola pudo retirar esa pieza después del ensayo.",
          "press": [
            {
              "who": "ines",
              "text": "¿La vio retirar esa pieza?"
            },
            {
              "who": "ramiro",
              "text": "No."
            },
            {
              "who": "ines",
              "text": "¿Vio la pieza en otro lugar después del ensayo?"
            },
            {
              "who": "ramiro",
              "text": "Ya dije que no me acuerdo."
            }
          ],
          "hidden": true
        }
      ],
      "loopHint": [
        {
          "who": "ines",
          "text": "(Dice que llevaba días en el control. ¿Qué sabemos de ese objeto antes del crimen?)",
          "mood": "think"
        }
      ]
    },
    "caida": {
      "who": "ramiro",
      "title": "La caída",
      "music": "interrogatorio",
      "statements": [
        {
          "id": "a",
          "text": "Ismael y yo discutimos por las facturas.",
          "press": [
            {
              "who": "ines",
              "text": "¿Ismael descubrió que los trabajos no se hicieron?"
            },
            {
              "who": "ramiro",
              "text": "¡Se iban a hacer!"
            },
            {
              "who": "fiscal",
              "text": "¿Cuándo?"
            },
            {
              "who": "ramiro",
              "text": "En enero."
            },
            {
              "who": "fiscal",
              "text": "Eso es lo que le iba a decir a Ismael, ¿verdad?"
            },
            {
              "who": "ramiro",
              "text": "..."
            }
          ]
        },
        {
          "id": "b",
          "text": "Se levantó y perdió el equilibrio.",
          "press": [
            {
              "who": "ines",
              "text": "¿En qué posición estaba usted?"
            },
            {
              "who": "ramiro",
              "text": "Frente a él."
            },
            {
              "who": "ines",
              "text": "¿Lo vio tropezar?"
            },
            {
              "who": "ramiro",
              "text": "Lo vi caer."
            }
          ]
        },
        {
          "id": "c",
          "text": "Se golpeó contra el contrapeso, aún instalado.",
          "press": [
            {
              "who": "ines",
              "text": "¿La pieza estaba unida al soporte?"
            },
            {
              "who": "ramiro",
              "text": "¡Sí! La saqué después."
            },
            {
              "who": "ines",
              "text": "¿No al revés?"
            },
            {
              "who": "ramiro",
              "text": "¿Cómo se va a golpear contra algo que no está ahí?"
            }
          ],
          "contra": "pericia",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Señor Cifuentes, mire esta cara de la pieza!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "pericia"
            },
            {
              "who": "ines",
              "text": "El peritaje dice que la lesión corresponde a la cara de unión."
            },
            {
              "who": "jueza",
              "text": "¿La que queda contra el soporte?"
            },
            {
              "who": "ines",
              "text": "Exactamente. Si estaba instalada, esa superficie quedaba cubierta."
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "¡Su versión exige que la misma cara esté cubierta y expuesta a la vez!",
              "pose": "point"
            },
            {
              "who": "ramiro",
              "text": "¡Eso no significa que yo lo golpeara!"
            },
            {
              "who": "fiscal",
              "text": "No. Significa que no pudo caerse de la forma que acaba de describir."
            },
            {
              "who": "fiscal",
              "text": "¿Tiene otra explicación, señor Cifuentes?"
            },
            {
              "who": "ramiro",
              "text": "..."
            }
          ]
        },
        {
          "id": "d",
          "text": "Lo ayudé a levantarse y retiré la pieza después.",
          "press": [
            {
              "who": "ines",
              "text": "¿Lo ayudó a ponerse de pie?"
            },
            {
              "who": "ramiro",
              "text": "Sí."
            },
            {
              "who": "ines",
              "text": "¿Y no llamó a nadie?"
            },
            {
              "who": "ramiro",
              "text": "No pensé que fuera grave."
            },
            {
              "who": "jueza",
              "text": "¿Le preguntó si necesitaba un médico?"
            },
            {
              "who": "ramiro",
              "text": "No."
            }
          ]
        },
        {
          "id": "e",
          "text": "Cuando salí, Ismael estaba consciente.",
          "press": [
            {
              "who": "ines",
              "text": "¿Qué fue lo último que le dijo?"
            },
            {
              "who": "ramiro",
              "text": "Que lo dejara tranquilo."
            },
            {
              "who": "ines",
              "text": "¿Con esas palabras?"
            },
            {
              "who": "ramiro",
              "text": "¡Sí!"
            }
          ]
        }
      ],
      "loopHint": [
        {
          "who": "ines",
          "text": "(El informe distingue dos posiciones de la misma pieza.)",
          "mood": "think"
        }
      ]
    }
  },
  "INV": {
    "dia1": {
      "start": "radioRecepcion",
      "fecha": "3 de diciembre",
      "hora": 788,
      "paso": 20,
      "music": "investigacion",
      "done": {
        "ev": [
          "autopsia",
          "accesos",
          "escena",
          "ensayo",
          "consola",
          "foto"
        ],
        "flags": [
          "contacto",
          "lolaTrabajo",
          "lolaNoche",
          "acepta",
          "cafe",
          "ramiroPrograma",
          "permiso",
          "elianaLola"
        ]
      },
      "hints": {
        "autopsia": "(Estuardo tiene la carpeta, en la cabina.)",
        "accesos": "(Pide el registro al detective.)",
        "escena": "(Revisa el micrófono en la cabina.)",
        "ensayo": "(Estuardo tiene el video de Lola.)",
        "consola": "(Mira la consola del productor.)",
        "foto": "(Revisa la puerta de la sala de control.)",
        "lolaTrabajo": "(Todavía no conozco bien el trabajo de Lola.)",
        "lolaNoche": "(Pregúntale a Lola por el hallazgo.)",
        "cafe": "(La recepcionista pudo haber visto algo.)",
        "ramiroPrograma": "(Pregunta al productor por el programa.)",
        "contacto": "(Pregunta por la entrevista de Chayo en recepción.)",
        "acepta": "(Antes de investigar, tengo que hablar con Lola y comprometerme a defenderla.)",
        "permiso": "(Estuardo está en la comisaría. Necesito su autorización.)",
        "elianaLola": "(La señora Eliana conoce a Lola desde hace años.)"
      },
      "end": [
        {
          "who": "chayo",
          "text": "Oye, ¿comiste?",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "No.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Traje pan.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "¿De la radio?",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Eliana compró demasiado. Dijo que se había acostumbrado a comprar para cinco.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "...",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Déjame revisar una vez más lo de Lola.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Ya. Te dejo el pan acá.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Gracias.",
          "pos": "oficina"
        }
      ],
      "places": {
        "locutorio": {
          "name": "Centro de detención",
          "moves": [
            "radioRecepcion",
            "comisaria",
            "oficina"
          ],
          "music": "detencion",
          "people": [
            {
              "who": "lola",
              "back": [
                {
                  "who": "lola",
                  "text": "¿Encontró mis cosas, abogado?"
                }
              ]
            }
          ],
          "enter": [
            {
              "who": "ines",
              "text": "¿Dolores Rojas?"
            },
            {
              "who": "lola",
              "text": "Sí.",
              "name": "???"
            },
            {
              "who": "ines",
              "text": "Soy Justo Valdivia. Vengo de Radio La Boya."
            },
            {
              "who": "lola",
              "text": "¿Puede repetir eso último?"
            },
            {
              "who": "ines",
              "text": "¿Lo de la radio?"
            },
            {
              "who": "lola",
              "text": "Su nombre."
            },
            {
              "who": "ines",
              "text": "Justo Valdivia."
            },
            {
              "who": "lola",
              "text": "Diga «ese combate terminó por descalificación»."
            },
            {
              "who": "ines",
              "text": "¿Perdón?"
            },
            {
              "who": "lola",
              "text": "Por favor."
            },
            {
              "who": "ines",
              "text": "Ese combate terminó por descalificación."
            },
            {
              "who": "lola",
              "text": "¡JUSTITO!",
              "mood": "shock"
            },
            {
              "who": "ines",
              "text": "¡NOOO!"
            },
            {
              "who": "lola",
              "text": "¡¿Es usted?! ¡No se parece en nada a como me lo imaginaba!"
            },
            {
              "who": "ines",
              "text": "¿Cómo me imaginabas?"
            },
            {
              "who": "lola",
              "text": "Viejo."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "lola",
              "text": "¡Pero viejo, viejo!"
            },
            {
              "who": "ines",
              "text": "Ya entendí."
            },
            {
              "who": "lola",
              "text": "¿Y no viene con el caballero que llama después de usted?"
            },
            {
              "who": "ines",
              "text": "¿El que dice que la lucha libre es falsa?"
            },
            {
              "who": "lola",
              "text": "¡Ese!"
            },
            {
              "who": "ines",
              "text": "¡No lo conozco!"
            },
            {
              "who": "lola",
              "text": "Ah. Pensaba que eran amigos."
            },
            {
              "who": "ines",
              "text": "(He discutido con ese hombre durante dos años.)"
            },
            {
              "who": "lola",
              "text": "Qué chico es Valparaíso."
            },
            {
              "who": "ines",
              "text": "Sí."
            },
            {
              "who": "lola",
              "text": "..."
            },
            {
              "who": "lola",
              "text": "¿Cómo está la señora Eliana?"
            },
            {
              "who": "ines",
              "text": "Preocupada. Me dio el número de tu mamá."
            },
            {
              "who": "lola",
              "text": "¡¿Mi mamá fue a la radio?!"
            },
            {
              "who": "ines",
              "text": "Sí."
            },
            {
              "who": "lola",
              "text": "Le dije que no fuera. Cuando se pone nerviosa empieza a regalarle cosas a la gente."
            },
            {
              "who": "ines",
              "text": "¿Cosas?"
            },
            {
              "who": "lola",
              "text": "Comida, plata... Una vez le regaló su chaleco a un doctor."
            },
            {
              "who": "ines",
              "text": "¿Por qué?"
            },
            {
              "who": "lola",
              "text": "Porque tenía frío."
            },
            {
              "who": "ines",
              "text": "Ah."
            },
            {
              "who": "lola",
              "text": "Oiga. ¿Cuánto cobra usted?"
            },
            {
              "who": "ines",
              "text": "Nada. Soy defensor público."
            },
            {
              "who": "lola",
              "text": "..."
            },
            {
              "who": "lola",
              "text": "Ah, qué bueno."
            },
            {
              "who": "lola",
              "text": "Qué bueno.",
              "mood": "down"
            },
            {
              "who": "ines",
              "text": "¿Estás bien?"
            },
            {
              "who": "lola",
              "text": "Pensé que mi mamá iba a tener que vender algo."
            },
            {
              "who": "ines",
              "text": "Tranquila. Cuéntame qué ocurrió ayer."
            }
          ],
          "talk": [
            {
              "id": "lola_tr",
              "who": "lola",
              "t": "Los efectos sonoros",
              "lines": [
                {
                  "who": "ines",
                  "text": "Me contaron lo del perro."
                },
                {
                  "who": "lola",
                  "text": "Era un lobo."
                },
                {
                  "who": "ines",
                  "text": "Ah."
                },
                {
                  "who": "lola",
                  "text": "Hay una diferencia enorme. Mire."
                },
                {
                  "who": "ines",
                  "text": "¡No hace falta!"
                },
                {
                  "who": "lola",
                  "text": "¡Auuuuu!"
                },
                {
                  "who": null,
                  "text": "¡Señorita Rojas!"
                },
                {
                  "who": "lola",
                  "text": "¡Perdón!"
                },
                {
                  "who": "ines",
                  "text": "¿También puedes hacer voces?"
                },
                {
                  "who": "lola",
                  "text": "De niños, sí. De viejitas también. Los hombres me cuestan."
                },
                {
                  "who": "ines",
                  "text": "¿Y la voz de Ismael?"
                },
                {
                  "who": "lola",
                  "text": "Dijo que con uno teníamos suficiente."
                },
                {
                  "who": "lola",
                  "text": "Era pesado. Pero era divertido."
                },
                {
                  "who": "ines",
                  "text": "¿Qué estabas grabando ayer?"
                },
                {
                  "who": "lola",
                  "text": "Una demostración. Quería mandarla a otras radios."
                },
                {
                  "who": "ines",
                  "text": "¿Te ibas de La Boya?"
                },
                {
                  "who": "lola",
                  "text": "Me debía tres meses de sueldo."
                },
                {
                  "who": "lola",
                  "text": "Pero yo no me quería ir.",
                  "flag": "lolaTrabajo"
                }
              ]
            },
            {
              "id": "lola_aniv",
              "who": "lola",
              "t": "El aniversario",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Qué estaban preparando para el viernes?"
                },
                {
                  "who": "lola",
                  "text": "Un programa especial. Queríamos invitar a algunos auditores."
                },
                {
                  "who": "lola",
                  "text": "A usted."
                },
                {
                  "who": "ines",
                  "text": "¿A mí?"
                },
                {
                  "who": "lola",
                  "text": "Don Ismael tenía una lista. Usted estaba con un signo de exclamación."
                },
                {
                  "who": "ines",
                  "text": "¿Eso es bueno?"
                },
                {
                  "who": "lola",
                  "text": "No sé. El caballero que dice que la lucha es falsa tenía dos."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "ines",
                  "text": "(¿Por qué él tenía dos?)"
                },
                {
                  "who": "lola",
                  "text": "Ismael quería que yo hablara un poquito al micrófono."
                },
                {
                  "who": "ines",
                  "text": "¿Y qué ibas a decir?"
                },
                {
                  "who": "lola",
                  "text": "No sé. Por eso estaba practicando."
                }
              ]
            },
            {
              "id": "lola_no",
              "who": "lola",
              "t": "La noche del crimen",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿A qué hora llegaste a la radio?"
                },
                {
                  "who": "lola",
                  "text": "Como a las cinco. Habíamos quedado de grabar el video."
                },
                {
                  "who": "ines",
                  "text": "¿Discutieron?"
                },
                {
                  "who": "lola",
                  "text": "Sí. Le dije que estaba cansada de trabajar gratis."
                },
                {
                  "who": "lola",
                  "text": "Que iba a tener que volver a ayudar a mi mamá. Arregla ropa."
                },
                {
                  "who": "ines",
                  "text": "Entiendo."
                },
                {
                  "who": "lola",
                  "text": "Y yo no sé coser."
                },
                {
                  "who": "lola",
                  "text": "No sirvo para eso."
                },
                {
                  "who": "ines",
                  "text": "¿Qué te respondió Ismael?"
                },
                {
                  "who": "lola",
                  "text": "Que grabáramos mi demostración. Que me iba a ayudar a encontrar algo mejor."
                },
                {
                  "who": "ines",
                  "text": "¿Aceptaste?"
                },
                {
                  "who": "lola",
                  "text": "Sí. Pero después volvimos a discutir."
                },
                {
                  "who": "ines",
                  "text": "¿Por qué?"
                },
                {
                  "who": "lola",
                  "text": "Hablaba como si yo ya me hubiera ido. Y yo todavía estaba ahí."
                },
                {
                  "who": "ines",
                  "text": "¿Qué pasó después?"
                },
                {
                  "who": "lola",
                  "text": "Eliana me mandó a comprar pan. Salí como a las seis y media."
                },
                {
                  "who": "ines",
                  "text": "¿Ismael estaba vivo cuando saliste?"
                },
                {
                  "who": "lola",
                  "text": "¡Sí! Estaba ordenando papeles."
                },
                {
                  "who": "ines",
                  "text": "¿Había alguien más?"
                },
                {
                  "who": "lola",
                  "text": "No."
                },
                {
                  "who": "ines",
                  "text": "¿Y al regresar?"
                },
                {
                  "who": "lola",
                  "text": "La radio estaba sonando. Estaba hablando don Ismael.",
                  "music": null
                },
                {
                  "who": "lola",
                  "text": "Hasta dije «permiso» cuando abrí la puerta."
                },
                {
                  "who": "lola",
                  "text": "Dejé el pan sobre la mesa."
                },
                {
                  "who": "lola",
                  "text": "Vi la silla botada."
                },
                {
                  "who": "lola",
                  "text": "Y después lo vi a él."
                },
                {
                  "who": "lola",
                  "text": "Le toqué el hombro. Le dije que se levantara."
                },
                {
                  "who": "lola",
                  "text": "Y afuera seguía hablando.",
                  "flag": "lolaNoche"
                },
                {
                  "who": "lola",
                  "text": "Abogado... ¿cómo puede pasar eso?"
                },
                {
                  "who": "ines",
                  "text": "Todavía no lo sé."
                }
              ]
            },
            {
              "id": "lola_arresto",
              "who": "lola",
              "t": "La detención",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Qué te preguntaron los policías?"
                },
                {
                  "who": "lola",
                  "text": "Por el micrófono. Yo lo acomodo todos los días."
                },
                {
                  "who": "lola",
                  "text": "También me preguntaron si había discutido con Ismael."
                },
                {
                  "who": "lola",
                  "text": "Les dije que sí. ¿No debí decirles?"
                },
                {
                  "who": "ines",
                  "text": "Está bien que hayas contado la verdad."
                },
                {
                  "who": "lola",
                  "text": "Ah."
                },
                {
                  "who": "lola",
                  "text": "Entonces... ¿por qué estoy aquí?"
                },
                {
                  "who": "ines",
                  "text": "(Esa es una buena pregunta.)"
                }
              ]
            },
            {
              "id": "lola_def",
              "who": "lola",
              "t": "¿Puedo defenderte?",
              "lines": [
                {
                  "who": "ines",
                  "text": "Necesito hacerte una última pregunta."
                },
                {
                  "who": "lola",
                  "text": "Sí."
                },
                {
                  "who": "ines",
                  "text": "¿Tú mataste a Ismael Salinas?"
                },
                {
                  "who": "lola",
                  "text": "No."
                },
                {
                  "who": "lola",
                  "text": "Cuando salí a comprar el pan, todavía estaba enojada con él."
                },
                {
                  "who": "lola",
                  "text": "Ni siquiera me despedí."
                },
                {
                  "who": "lola",
                  "text": "Pero yo no lo maté."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "lola",
                  "text": "¿Me cree?"
                },
                {
                  "who": "ines",
                  "text": "Te creo."
                },
                {
                  "who": "ines",
                  "text": "Ahora necesito conseguir pruebas."
                },
                {
                  "who": "lola",
                  "text": "La policía tiene mi celular. Ahí está el video."
                },
                {
                  "who": "ines",
                  "text": "Voy a hablar con ellos."
                },
                {
                  "who": "lola",
                  "text": "Si habla con mi mamá... dígale que no tiene que vender nada."
                },
                {
                  "who": "ines",
                  "text": "Claro."
                },
                {
                  "who": "lola",
                  "text": "¡Y que no le regale el chaleco a nadie!"
                },
                {
                  "who": "ines",
                  "text": "También.",
                  "flag": "acepta"
                }
              ],
              "req": {
                "flags": [
                  "lolaTrabajo",
                  "lolaNoche"
                ]
              }
            }
          ],
          "req": {
            "flags": [
              "contacto"
            ]
          },
          "present": {
            "lola": {
              "credencial": [
                {
                  "who": "lola",
                  "text": "¿Esa foto es de ahora?"
                },
                {
                  "who": "ines",
                  "text": "Sí."
                },
                {
                  "who": "lola",
                  "text": "Ah. Pensé que se veía más joven en la foto."
                },
                {
                  "who": "ines",
                  "text": "(Voy a guardar esto.)"
                }
              ],
              "default": [
                {
                  "who": "lola",
                  "text": "No sé qué es eso, abogado."
                },
                {
                  "who": "ines",
                  "text": "Ya. Sigamos."
                }
              ]
            }
          }
        },
        "radioRecepcion": {
          "name": "Radio La Boya · recepción",
          "moves": [
            "locutorio",
            "radioControl",
            "radioCabina",
            "comisaria",
            "oficina"
          ],
          "people": [
            {
              "who": "eliana",
              "back": [
                {
                  "who": "eliana",
                  "text": "¿Cómo le fue, mijito?"
                }
              ]
            }
          ],
          "enter": [
            {
              "who": "ines",
              "text": "Parece más pequeña desde aquí."
            },
            {
              "who": "chayo",
              "text": "Justo, acabamos de entrar."
            },
            {
              "who": "ines",
              "text": "Ya estamos al fondo."
            },
            {
              "who": "eliana",
              "text": "Radio La Boya, buenas tardes.",
              "name": "???"
            },
            {
              "who": "eliana",
              "text": "..."
            },
            {
              "who": "eliana",
              "text": "No, señora. Nosotros no vendemos boyas."
            },
            {
              "who": "chayo",
              "text": "Buenas tardes. Tengo una entrevista con Ismael Salinas."
            },
            {
              "who": "eliana",
              "text": "¿La señorita del diario?"
            },
            {
              "who": "chayo",
              "text": "Sí. Rosario Catalán."
            },
            {
              "who": "eliana",
              "text": "A ver... Rosario..."
            },
            {
              "who": "eliana",
              "text": "..."
            },
            {
              "who": "chayo",
              "text": "¿Hay algún problema?"
            },
            {
              "who": "eliana",
              "text": "No, mijita. Es que..."
            },
            {
              "who": "eliana",
              "text": "¡Ay, el teléfono otra vez!"
            },
            {
              "who": "eliana",
              "text": "Radio La Boya, buenas tardes."
            },
            {
              "who": "eliana",
              "text": "No. Las venden en el puerto."
            },
            {
              "who": "ines",
              "text": "¿Les preguntan mucho por las boyas?"
            },
            {
              "who": "eliana",
              "text": "Desde que nos pusieron en la guía de pesca."
            },
            {
              "who": "ines",
              "text": "¿Hace cuánto?"
            },
            {
              "who": "eliana",
              "text": "Ocho años."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "chayo",
              "text": "Soy Rosario. Él es Justo."
            },
            {
              "who": "eliana",
              "text": "Eliana Riquelme. Encantada."
            },
            {
              "who": "eliana",
              "text": "¿Usted es el de la voz?"
            },
            {
              "who": "ines",
              "text": "¿Qué voz?"
            },
            {
              "who": "eliana",
              "text": "El que va a grabar el aviso de la farmacia."
            },
            {
              "who": "ines",
              "text": "No."
            },
            {
              "who": "eliana",
              "text": "Ah. Tiene una bonita voz."
            },
            {
              "who": "ines",
              "text": "Muchas gracias."
            },
            {
              "who": "chayo",
              "text": "Es abogado."
            },
            {
              "who": "eliana",
              "text": "Qué lástima."
            },
            {
              "who": "ines",
              "text": "(¿Por qué?)",
              "mood": "think"
            },
            {
              "who": "ramiro",
              "text": "¡Eliana! ¡La señora de la pesca otra vez!",
              "name": "???"
            },
            {
              "who": "eliana",
              "text": "¡Dígale que no!"
            },
            {
              "who": "ramiro",
              "text": "¡Ya le dije! Ahora me está contando qué va a hacer con la boya."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "chayo",
              "text": "No preguntes."
            },
            {
              "who": "ramiro",
              "text": "Buenos días... Buenas tardes. ¿Vienen por la entrevista?"
            },
            {
              "who": "chayo",
              "text": "Sí."
            },
            {
              "who": "ramiro",
              "text": "La suspendimos."
            },
            {
              "who": "chayo",
              "text": "¿Para cuándo?"
            },
            {
              "who": "ramiro",
              "text": "Indefinidamente."
            },
            {
              "who": "chayo",
              "text": "Bueno. También podría entrevistarlo a usted."
            },
            {
              "who": "ramiro",
              "text": "No."
            },
            {
              "who": "chayo",
              "text": "¿Está enfermo don Ismael?"
            },
            {
              "who": "ramiro",
              "text": "Eliana. ¿No le avisaste?"
            },
            {
              "who": "eliana",
              "text": "No alcancé."
            },
            {
              "who": "ramiro",
              "text": "Ismael falleció anoche.",
              "music": null
            },
            {
              "who": "chayo",
              "text": "¿Qué?"
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "eliana",
              "text": "La Lolita lo encontró en la cabina."
            },
            {
              "who": "ramiro",
              "text": "Se la llevó la policía."
            },
            {
              "who": "chayo",
              "text": "Pero esta mañana estaban transmitiendo."
            },
            {
              "who": "ramiro",
              "text": "Tenemos programas grabados."
            },
            {
              "who": "ines",
              "text": "¿La muchacha está detenida?"
            },
            {
              "who": "eliana",
              "text": "Sí, mijito."
            },
            {
              "who": "eliana",
              "text": "¿Dijo que es abogado?"
            },
            {
              "who": "ines",
              "text": "Defensor público."
            },
            {
              "who": "eliana",
              "text": "Le tengo que mostrar algo."
            },
            {
              "who": "eliana",
              "text": "La mamá de Lola dejó su número. Por favor, hable con ella.",
              "flag": "contacto"
            },
            {
              "who": "ines",
              "text": "Claro."
            },
            {
              "who": "chayo",
              "text": "Justo. Voy a avisarle al diario."
            },
            {
              "who": "chayo",
              "text": "No me mandaron a cubrir un homicidio."
            },
            {
              "who": "ines",
              "text": "Ya."
            },
            {
              "who": "ines",
              "text": "(Vine a conocer a un locutor...)",
              "mood": "think"
            },
            {
              "who": "ines",
              "text": "(Y ahora tengo el número de la mamá de una sospechosa.)"
            }
          ],
          "talk": [
            {
              "id": "el_rel",
              "who": "eliana",
              "t": "Don Ismael",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Todavía hacía el programa de los resultados deportivos?"
                },
                {
                  "who": "eliana",
                  "text": "Hasta ayer. ¿Usted lo escuchaba?"
                },
                {
                  "who": "ines",
                  "text": "De vez en cuando."
                },
                {
                  "who": "chayo",
                  "text": "¿De vez en cuando? ¡Si hasta llamabas!"
                },
                {
                  "who": "ines",
                  "text": "Una vez."
                },
                {
                  "who": "chayo",
                  "text": "¿Una vez?"
                },
                {
                  "who": "ines",
                  "text": "Algunas."
                },
                {
                  "who": "eliana",
                  "text": "Espere. ¿Cómo se llama?"
                },
                {
                  "who": "ines",
                  "text": "Justo Valdivia."
                },
                {
                  "who": "eliana",
                  "text": "¿Justo? ¿Justito?"
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "¡¿JUSTITO DEL CERRO?!"
                },
                {
                  "who": "ines",
                  "text": "¡No!"
                },
                {
                  "who": "chayo",
                  "text": "¿Justito del Cerro?"
                },
                {
                  "who": "ines",
                  "text": "¡Ese no era mi nombre!"
                },
                {
                  "who": "eliana",
                  "text": "¡El muchacho que corregía los resultados de la lucha libre!"
                },
                {
                  "who": "chayo",
                  "text": "¡Ja!",
                  "mood": "happy"
                },
                {
                  "who": "ines",
                  "text": "Chayo..."
                },
                {
                  "who": "eliana",
                  "text": "Ismael decía que iba a contratarlo algún día."
                },
                {
                  "who": "ines",
                  "text": "¿En serio?"
                },
                {
                  "who": "eliana",
                  "text": "Para que dejara de llamarnos."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "Estaba preparando fotos dedicadas a los auditores para el aniversario."
                },
                {
                  "who": "eliana",
                  "text": "Si encuentro la suya, se la guardo."
                },
                {
                  "who": "ines",
                  "text": "Gracias."
                },
                {
                  "who": "chayo",
                  "text": "¿Quiere que dejemos el reportaje para otro momento?"
                },
                {
                  "who": "eliana",
                  "text": "No, mijita. Treinta años son treinta años."
                },
                {
                  "who": "chayo",
                  "text": "Entiendo."
                }
              ]
            },
            {
              "id": "el_lola",
              "who": "eliana",
              "t": "Lola Rojas",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Hace cuánto trabaja Lola aquí?"
                },
                {
                  "who": "eliana",
                  "text": "Cuatro años. Llegó preguntando si necesitábamos cantante."
                },
                {
                  "who": "chayo",
                  "text": "¿Canta?"
                },
                {
                  "who": "eliana",
                  "text": "Horrible."
                },
                {
                  "who": "ines",
                  "text": "Ah."
                },
                {
                  "who": "eliana",
                  "text": "Ismael la escuchó imitar un perro y la contrató ese mismo día."
                },
                {
                  "who": "chayo",
                  "text": "¿Un perro?"
                },
                {
                  "who": "eliana",
                  "text": "Un perro."
                },
                {
                  "who": "ines",
                  "text": "(Debí probar eso cuando busqué trabajo.)"
                },
                {
                  "who": "eliana",
                  "text": "Le despejamos un rinconcito en la cabina."
                },
                {
                  "who": "ines",
                  "text": "¿Se llevaba bien con él?"
                },
                {
                  "who": "eliana",
                  "text": "Discutían por la plata. Él decía que no podía seguir pagándole tan poco."
                },
                {
                  "who": "eliana",
                  "text": "Y ella le decía que entonces le pagara más."
                },
                {
                  "who": "chayo",
                  "text": "Tiene sentido."
                },
                {
                  "who": "eliana",
                  "text": "El problema era conseguir de dónde."
                },
                {
                  "who": "ines",
                  "text": "¿Cree que Lola lo mató?"
                },
                {
                  "who": "eliana",
                  "text": "Ayer me pidió que la acompañara a comprar pan."
                },
                {
                  "who": "eliana",
                  "text": "Le dije que no podía dejar el teléfono solo."
                },
                {
                  "who": "eliana",
                  "text": "Si hubiera ido..."
                },
                {
                  "who": "ines",
                  "text": "Señora Eliana."
                },
                {
                  "who": "eliana",
                  "text": "..."
                },
                {
                  "who": "ines",
                  "text": "¿Cree que lo mató?"
                },
                {
                  "who": "eliana",
                  "text": "No, mijito. No.",
                  "flag": "elianaLola"
                }
              ]
            },
            {
              "id": "el_cafe",
              "who": "eliana",
              "t": "La noche anterior",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Cuándo fue la última vez que habló con Ismael?"
                },
                {
                  "who": "eliana",
                  "text": "Cuando le llevé el café. Antes de las siete."
                },
                {
                  "who": "ines",
                  "text": "¿Le abrió la puerta?"
                },
                {
                  "who": "eliana",
                  "text": "No. Por la ventanilla."
                },
                {
                  "who": "ines",
                  "text": "¿Y de qué hablaron?"
                },
                {
                  "who": "eliana",
                  "text": "Del azúcar. Le había puesto dos cucharadas."
                },
                {
                  "who": "eliana",
                  "text": "Quería tres."
                },
                {
                  "who": "ines",
                  "text": "¿Y después?"
                },
                {
                  "who": "eliana",
                  "text": "A las siete lo escuché saludar por la radio."
                },
                {
                  "who": "eliana",
                  "text": "Le dije buenas noches."
                },
                {
                  "who": "chayo",
                  "text": "¿Le habla a la radio?"
                },
                {
                  "who": "eliana",
                  "text": "Todos los días."
                },
                {
                  "who": "ines",
                  "text": "¿Y está segura de que eran las siete?"
                },
                {
                  "who": "eliana",
                  "text": "Por el programa, joven. No por el reloj de la pared."
                },
                {
                  "who": "eliana",
                  "text": "Ese lleva una semana en las doce.",
                  "flag": "cafe"
                }
              ]
            },
            {
              "id": "el_prod",
              "who": "eliana",
              "t": "Ramiro",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Qué tal es el productor?"
                },
                {
                  "who": "eliana",
                  "text": "Es bueno para su pega."
                },
                {
                  "who": "eliana",
                  "text": "Pero no le cuente un chiste antes de las noticias."
                },
                {
                  "who": "chayo",
                  "text": "¿Por qué?"
                },
                {
                  "who": "eliana",
                  "text": "Le corta el final."
                },
                {
                  "who": "chayo",
                  "text": "¿Y cómo se lleva con Lola?"
                },
                {
                  "who": "eliana",
                  "text": "Le pide un trueno de tres segundos y ella hace uno de siete."
                },
                {
                  "who": "eliana",
                  "text": "Se enojan, se arreglan. Así todos los días."
                }
              ]
            }
          ],
          "examine": [
            {
              "id": "reloj",
              "t": "Reloj",
              "area": [
                35,
                5,
                37,
                37
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "Son las doce. Qué hambre."
                },
                {
                  "who": "chayo",
                  "text": "Justo, son las dos menos cuarto."
                },
                {
                  "who": "ines",
                  "text": "Mi estómago le cree al reloj grande."
                },
                {
                  "who": "chayo",
                  "text": "Tu estómago lleva atrasado dos horas."
                }
              ]
            },
            {
              "id": "ventana",
              "t": "Ventanilla",
              "area": [
                164,
                30,
                65,
                55
              ],
              "lines": [
                {
                  "who": "chayo",
                  "text": "¿Esto se abre?"
                },
                {
                  "who": "eliana",
                  "text": "Sí. Para pasarle café al locutor sin abrir la puerta."
                },
                {
                  "who": "ines",
                  "text": "¿Cabe alguien por ahí?"
                },
                {
                  "who": "eliana",
                  "text": "Si tiene el tamaño de una taza."
                },
                {
                  "who": "ines",
                  "text": "(Bien. Descarto un hombre del tamaño de una taza.)"
                }
              ]
            },
            {
              "id": "radio",
              "t": "Radio",
              "area": [
                21,
                38,
                47,
                27
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "Debe ser raro escuchar la misma emisora todo el día."
                },
                {
                  "who": "eliana",
                  "text": "Cuando llego a la casa la prendo de nuevo."
                },
                {
                  "who": "chayo",
                  "text": "¿No se aburre?"
                },
                {
                  "who": "eliana",
                  "text": "En mi casa puedo cambiar de radio."
                },
                {
                  "who": "chayo",
                  "text": "Ah."
                },
                {
                  "who": "ines",
                  "text": "(Eso también es una ventaja de mi trabajo. En casa no tengo que escuchar a Penna.)"
                }
              ]
            },
            {
              "id": "tazas",
              "t": "Tazas conmemorativas",
              "area": [
                72,
                47,
                22,
                18
              ],
              "lines": [
                {
                  "who": "chayo",
                  "text": "«Para el mejor locutor»."
                },
                {
                  "who": "eliana",
                  "text": "Dos mil pesos."
                },
                {
                  "who": "chayo",
                  "text": "Deme una."
                },
                {
                  "who": "ines",
                  "text": "¿Para quién?"
                },
                {
                  "who": "chayo",
                  "text": "Mi mamá."
                },
                {
                  "who": "ines",
                  "text": "Pero no es locutora."
                },
                {
                  "who": "chayo",
                  "text": "Tú nunca la has escuchado por teléfono."
                }
              ]
            }
          ]
        },
        "radioControl": {
          "name": "Radio La Boya · control",
          "moves": [
            "radioRecepcion",
            "radioCabina"
          ],
          "people": [
            {
              "who": "ramiro"
            }
          ],
          "enter": [
            {
              "who": "ramiro",
              "text": "Cinco, cuatro, tres, dos..."
            },
            {
              "who": null,
              "text": "*Cortina musical.*"
            },
            {
              "who": "ramiro",
              "text": "Perfecto."
            },
            {
              "who": "chayo",
              "text": "¿Ahora podemos?"
            },
            {
              "who": "ramiro",
              "text": "Sí. ¿Qué necesitan?"
            },
            {
              "who": "chayo",
              "text": "Una foto de la consola y otra de usted."
            },
            {
              "who": "ramiro",
              "text": "¿Cuánto tarda?"
            },
            {
              "who": "chayo",
              "text": "Depende de si sale con los ojos cerrados."
            },
            {
              "who": "ramiro",
              "text": "No me pasa."
            },
            {
              "who": "chayo",
              "text": "Ya. Mire acá."
            },
            {
              "who": "chayo",
              "text": "...",
              "sfx": "foto"
            },
            {
              "who": "chayo",
              "text": "Otra."
            },
            {
              "who": "ramiro",
              "text": "¿Por qué?"
            },
            {
              "who": "chayo",
              "text": "Ojos cerrados."
            },
            {
              "who": "ines",
              "text": "(Me voy a reír por dentro.)"
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "ramiro",
              "text": "Abogado, mientras ella trabaja, pregunte."
            }
          ],
          "talk": [
            {
              "id": "r_prog",
              "who": "ramiro",
              "t": "El programa",
              "lines": [
                {
                  "who": "ines",
                  "text": "Ayer a las siete, ¿Ismael estaba en directo?"
                },
                {
                  "who": "ramiro",
                  "text": "Por supuesto. El programa de los lunes."
                },
                {
                  "who": "ines",
                  "text": "¿Estaba usted en el control?"
                },
                {
                  "who": "ramiro",
                  "text": "Sí."
                },
                {
                  "who": "ines",
                  "text": "¿Lo vio hablar?"
                },
                {
                  "who": "ramiro",
                  "text": "Tengo audífonos."
                },
                {
                  "who": "ines",
                  "text": "No le pregunté si lo escuchó."
                },
                {
                  "who": "ramiro",
                  "text": "Abogado, para hacer radio no hace falta mirar a nadie."
                },
                {
                  "who": "chayo",
                  "text": "¿Ni siquiera por esa ventana?"
                },
                {
                  "who": "ramiro",
                  "text": "Es para ver si necesita algo."
                },
                {
                  "who": "ines",
                  "text": "¿Y ayer necesitaba algo?"
                },
                {
                  "who": "ramiro",
                  "text": "No que yo recuerde."
                },
                {
                  "who": "ines",
                  "text": "¿Lo vio o no lo vio?"
                },
                {
                  "who": "ramiro",
                  "text": "Ya le respondí cómo funciona mi trabajo.",
                  "flag": "ramiroPrograma"
                }
              ]
            },
            {
              "id": "r_din",
              "who": "ramiro",
              "t": "Las cuentas",
              "lines": [
                {
                  "who": "ines",
                  "text": "Lola dice que le deben tres meses."
                },
                {
                  "who": "ramiro",
                  "text": "Si pago todos los sueldos, no pago la luz."
                },
                {
                  "who": "ines",
                  "text": "¿Ismael estaba de acuerdo con eso?"
                },
                {
                  "who": "ramiro",
                  "text": "¿Usted cree que a mí me gusta deber plata?"
                },
                {
                  "who": "chayo",
                  "text": "¿Y los avisos? ¿No alcanzan?"
                },
                {
                  "who": "ramiro",
                  "text": "Una carnicería, una farmacia, dos almacenes."
                },
                {
                  "who": "ramiro",
                  "text": "Eso no mantiene una radio."
                },
                {
                  "who": "ines",
                  "text": "¿Quién lleva las cuentas?"
                },
                {
                  "who": "ramiro",
                  "text": "Entre Ismael y yo."
                },
                {
                  "who": "ramiro",
                  "text": "Esta semana revisábamos los gastos de mantenimiento."
                },
                {
                  "who": "ines",
                  "text": "¿Por el aniversario?"
                },
                {
                  "who": "ramiro",
                  "text": "Por la reunión de la directiva."
                }
              ]
            },
            {
              "id": "r_lola",
              "who": "ramiro",
              "t": "Lola",
              "lines": [
                {
                  "who": "chayo",
                  "text": "¿Cuánto tiempo lleva trabajando con ella?"
                },
                {
                  "who": "ramiro",
                  "text": "Cuatro años."
                },
                {
                  "who": "chayo",
                  "text": "¿Es buena?"
                },
                {
                  "who": "ramiro",
                  "text": "Sí."
                },
                {
                  "who": "ramiro",
                  "text": "Pero si le pido un trueno de tres segundos..."
                },
                {
                  "who": "ines",
                  "text": "Me dijeron que hace uno de siete."
                },
                {
                  "who": "ramiro",
                  "text": "¡Exactamente!"
                },
                {
                  "who": "chayo",
                  "text": "¿Y no se puede cortar?"
                },
                {
                  "who": "ramiro",
                  "text": "Sí. Pero ella dice que hay que respetar la tormenta."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "ramiro",
                  "text": "¿Ve con quién trabajo?"
                }
              ]
            }
          ],
          "examine": [
            {
              "id": "mezcla",
              "t": "Consola",
              "area": [
                10,
                81,
                180,
                56
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "M1. P1."
                },
                {
                  "who": "chayo",
                  "text": "Parecen nombres de planetas."
                },
                {
                  "who": "ramiro",
                  "text": "Micrófono y reproductor."
                },
                {
                  "who": "ines",
                  "text": "¿Los dos salen al aire?"
                },
                {
                  "who": "ramiro",
                  "text": "Sí. Elijo qué fuente se escucha."
                },
                {
                  "who": "chayo",
                  "text": "¿Y eso rojo?"
                },
                {
                  "who": "ramiro",
                  "text": "No."
                },
                {
                  "who": "chayo",
                  "text": "Ni siquiera lo he tocado."
                },
                {
                  "who": "ramiro",
                  "text": "Por eso.",
                  "evidence": "consola"
                },
                {
                  "who": "ines",
                  "text": "¿Puedo quedarme con el esquema?"
                },
                {
                  "who": "ramiro",
                  "text": "Con el papel, sí."
                }
              ]
            },
            {
              "id": "tope",
              "t": "Tope de puerta",
              "area": [
                202,
                121,
                42,
                36
              ],
              "lines": [
                {
                  "who": "chayo",
                  "text": "Necesito abrir un poquito más la puerta."
                },
                {
                  "who": "ines",
                  "text": "Hay un tope."
                },
                {
                  "who": "chayo",
                  "text": "Ya lo vi. ¡Uf!"
                },
                {
                  "who": "ramiro",
                  "text": "Déjelo ahí."
                },
                {
                  "who": "chayo",
                  "text": "Tiene una rayita roja."
                },
                {
                  "who": "ramiro",
                  "text": "Para que no se pierda."
                },
                {
                  "who": "chayo",
                  "text": "Listo. Ahora que no salga movida..."
                },
                {
                  "who": "chayo",
                  "text": "Ya.",
                  "evidence": "foto",
                  "sfx": "foto"
                },
                {
                  "who": "ramiro",
                  "text": "¿Terminamos?"
                },
                {
                  "who": "ines",
                  "text": "(Qué ganas de decirle que necesito otras diez fotos.)"
                }
              ]
            }
          ],
          "req": {
            "flags": [
              "acepta"
            ]
          }
        },
        "radioCabina": {
          "name": "Radio La Boya · cabina",
          "moves": [
            "radioRecepcion",
            "radioControl",
            "comisaria"
          ],
          "people": [
            {
              "who": "eduardo"
            }
          ],
          "enter": [
            {
              "who": "eduardo",
              "text": "Por aquí. Cuidado con el cable."
            },
            {
              "who": "chayo",
              "text": "¿Puedo sacar fotos?"
            },
            {
              "who": "eduardo",
              "text": "Del lugar, sí. De mi cuaderno, no."
            },
            {
              "who": "ines",
              "text": "¿Todavía está dibujando?"
            },
            {
              "who": "eduardo",
              "text": "..."
            },
            {
              "who": "eduardo",
              "text": "Esta vez parece una silla."
            },
            {
              "who": "chayo",
              "text": "A ver."
            },
            {
              "who": "eduardo",
              "text": "¡No!"
            }
          ],
          "talk": [
            {
              "id": "d_escena",
              "who": "eduardo",
              "t": "La escena",
              "lines": [
                {
                  "who": "eduardo",
                  "text": "La posición de los objetos es la de la foto policial."
                },
                {
                  "who": "ines",
                  "text": "¿La silla cayó hacia atrás?"
                },
                {
                  "who": "eduardo",
                  "text": "Eso parece. No sabemos qué la hizo caer."
                },
                {
                  "who": "ines",
                  "text": "¿Y el soporte?"
                },
                {
                  "who": "eduardo",
                  "text": "Tenía sangre. Huellas de Lola y del productor."
                },
                {
                  "who": "chayo",
                  "text": "¿Los dos lo usaban?"
                },
                {
                  "who": "eduardo",
                  "text": "Sí. Las huellas, solas, no identifican al agresor."
                },
                {
                  "who": "ines",
                  "text": "Entonces lo que sostiene la acusación es la hora."
                },
                {
                  "who": "eduardo",
                  "text": "Por ahora, sí."
                }
              ]
            }
          ],
          "examine": [
            {
              "id": "micro",
              "t": "Soporte",
              "area": [
                28,
                35,
                105,
                60
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Ese brazo soportaba el micrófono?"
                },
                {
                  "who": "eduardo",
                  "text": "Sí. Lo retiramos para el peritaje."
                },
                {
                  "who": "eduardo",
                  "text": "Aquí tiene la fotografía tomada al llegar.",
                  "evidence": "escena"
                },
                {
                  "who": "ines",
                  "text": "¿Había sangre en el brazo?"
                },
                {
                  "who": "eduardo",
                  "text": "Sí. Pero falta determinar qué superficie produjo la lesión."
                },
                {
                  "who": "ines",
                  "text": "Entendido."
                }
              ]
            },
            {
              "id": "taza",
              "t": "Taza",
              "area": [
                88,
                64,
                27,
                22
              ],
              "lines": [
                {
                  "who": "chayo",
                  "text": "Otra de las tazas del aniversario."
                },
                {
                  "who": "ines",
                  "text": "«Para el mejor locutor»."
                },
                {
                  "who": "chayo",
                  "text": "Mi mamá tiene una igual ahora."
                },
                {
                  "who": "ines",
                  "text": "Ah."
                },
                {
                  "who": "chayo",
                  "text": "..."
                },
                {
                  "who": "chayo",
                  "text": "Oye, ¿tú crees que se la puedo regalar con una foto de Ismael?"
                },
                {
                  "who": "ines",
                  "text": "Creo que le gustaría."
                }
              ]
            },
            {
              "id": "ventana2",
              "t": "Ventanilla",
              "area": [
                160,
                16,
                85,
                65
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "Desde acá se ve el mesón."
                },
                {
                  "who": "eduardo",
                  "text": "Sí. La cámara del pasillo toma una parte de la ventanilla."
                },
                {
                  "who": "ines",
                  "text": "¿Incluso a quien se asoma?"
                },
                {
                  "who": "eduardo",
                  "text": "Si se acerca lo suficiente."
                },
                {
                  "who": "chayo",
                  "text": "Entonces puede verse la cara del locutor."
                },
                {
                  "who": "eduardo",
                  "text": "Depende de la posición. Hay que revisar el video."
                }
              ]
            }
          ],
          "req": {
            "flags": [
              "permiso"
            ]
          }
        },
        "comisaria": {
          "name": "Comisaría · oficina de investigación",
          "bg": "comisaria",
          "req": {
            "flags": [
              "acepta"
            ]
          },
          "moves": [
            "radioRecepcion",
            "locutorio",
            "oficina"
          ],
          "people": [
            {
              "who": "eduardo"
            }
          ],
          "enter": [
            {
              "who": "eduardo",
              "text": "¡Valdivia! Justamente lo estaba buscando."
            },
            {
              "who": "ines",
              "text": "Detective Estuardo."
            },
            {
              "who": "eduardo",
              "text": "¿Tiene buena memoria visual?"
            },
            {
              "who": "ines",
              "text": "Más o menos."
            },
            {
              "who": "eduardo",
              "text": "Perfecto. Mire esto."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "eduardo",
              "text": "¿Qué ve?"
            },
            {
              "who": "ines",
              "text": "¿Un caballo?"
            },
            {
              "who": "eduardo",
              "text": "¡Es una silla!"
            },
            {
              "who": "ines",
              "text": "Ah. Ahora que me lo dice..."
            },
            {
              "who": "eduardo",
              "text": "Ya."
            },
            {
              "who": "eduardo",
              "text": "La encontré así, volcada. Quiero saber cómo estaba antes."
            },
            {
              "who": "ines",
              "text": "¿No tienen fotos?"
            },
            {
              "who": "eduardo",
              "text": "De después del hallazgo."
            },
            {
              "who": "eduardo",
              "text": "Si lo dibujo, puedo probar distintas posiciones."
            },
            {
              "who": "ines",
              "text": "¿Y el caballo?"
            },
            {
              "who": "eduardo",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "La silla, perdón."
            }
          ],
          "talk": [
            {
              "id": "d_carp",
              "who": "eduardo",
              "t": "La carpeta de investigación",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Puedo ver el informe de autopsia?"
                },
                {
                  "who": "eduardo",
                  "text": "Aquí está. El intervalo es amplio."
                },
                {
                  "who": "eduardo",
                  "text": "Entre las seis y media y las siete y diez.",
                  "evidence": "autopsia"
                },
                {
                  "who": "ines",
                  "text": "¿Cuarenta minutos?"
                },
                {
                  "who": "eduardo",
                  "text": "Sí. Por eso importa tanto cuándo salió la gente."
                },
                {
                  "who": "eduardo",
                  "text": "Este es el informe de accesos de la cámara.",
                  "evidence": "accesos"
                },
                {
                  "who": "ines",
                  "text": "¿Y la grabación completa?"
                },
                {
                  "who": "eduardo",
                  "text": "La copia está en revisión. Lo que pidió el fiscal inicialmente fueron los ingresos."
                },
                {
                  "who": "ines",
                  "text": "¿Puedo solicitar todo el pasillo?"
                },
                {
                  "who": "eduardo",
                  "text": "Sí. Voy a dejar la solicitud."
                },
                {
                  "who": "ines",
                  "text": "Gracias."
                },
                {
                  "who": "eduardo",
                  "text": "Ahora bien. La víctima habló a las siete y Lola entró después."
                },
                {
                  "who": "ines",
                  "text": "Eso afirma la fiscalía."
                },
                {
                  "who": "eduardo",
                  "text": "Exactamente. No es una conclusión de la autopsia."
                }
              ]
            },
            {
              "id": "d_video",
              "who": "eduardo",
              "t": "La demostración",
              "lines": [
                {
                  "who": "ines",
                  "text": "Lola dice que grabó un video antes del programa."
                },
                {
                  "who": "eduardo",
                  "text": "Sí. Lo tenemos."
                },
                {
                  "who": "eduardo",
                  "text": "Mire.",
                  "evidence": "ensayo"
                },
                {
                  "who": null,
                  "text": "18:23. Ismael ensaya el saludo. Tose. Dos golpes metálicos."
                },
                {
                  "who": null,
                  "text": "Lola: «¡Pucha, se me cayó!»."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "eduardo",
                  "text": "Es la tapa de una olla, según declaró."
                },
                {
                  "who": "ines",
                  "text": "¿Y por qué guardó el video?"
                },
                {
                  "who": "eduardo",
                  "text": "Era su demostración de trabajo."
                },
                {
                  "who": "ines",
                  "text": "¿Qué les pareció?"
                },
                {
                  "who": "eduardo",
                  "text": "No soy crítico de cine, Valdivia."
                },
                {
                  "who": "eduardo",
                  "text": "Pero la tapa se le cayó bastante bien."
                }
              ]
            },
            {
              "id": "d_perm",
              "who": "eduardo",
              "t": "Visitar la cabina",
              "lines": [
                {
                  "who": "ines",
                  "text": "Necesito revisar la escena."
                },
                {
                  "who": "eduardo",
                  "text": "El cuerpo ya fue retirado. El soporte está en pericia."
                },
                {
                  "who": "ines",
                  "text": "¿Puedo entrar?"
                },
                {
                  "who": "eduardo",
                  "text": "Conmigo. Nada de mover objetos."
                },
                {
                  "who": "ines",
                  "text": "De acuerdo."
                },
                {
                  "who": "eduardo",
                  "text": "Y si encuentra algo, me avisa. No se lo eche al bolsillo."
                },
                {
                  "who": "ines",
                  "text": "¡Nunca he hecho eso!"
                },
                {
                  "who": "eduardo",
                  "text": "Mejor. Así seguimos.",
                  "flag": "permiso"
                }
              ]
            }
          ]
        },
        "oficina": {
          "name": "Defensoría · oficina de Justo",
          "bg": "oficina",
          "req": {
            "flags": [
              "contacto"
            ]
          },
          "moves": [
            "radioRecepcion",
            "locutorio",
            "comisaria"
          ],
          "people": [
            {
              "who": "chayo"
            }
          ],
          "enter": [
            {
              "who": "chayo",
              "text": "¿Cómo te fue?"
            },
            {
              "who": "ines",
              "text": "Voy a investigar lo que pasó."
            },
            {
              "who": "chayo",
              "text": "Mi editor quería una foto de la sospechosa."
            },
            {
              "who": "ines",
              "text": "Chayo..."
            },
            {
              "who": "chayo",
              "text": "Ya sé. Le dije que mande a otro."
            },
            {
              "who": "ines",
              "text": "Si soy su abogado, no puedo llevarte a entrevistarla."
            },
            {
              "who": "chayo",
              "text": "Por eso. Yo sigo con el aniversario."
            },
            {
              "who": "ines",
              "text": "¿Y te dejaron?"
            },
            {
              "who": "chayo",
              "text": "Dijo que más me vale que el reportaje sea bueno."
            },
            {
              "who": "ines",
              "text": "Ah."
            },
            {
              "who": "chayo",
              "text": "¿Me invitas a almorzar?"
            },
            {
              "who": "ines",
              "text": "¿Por qué?"
            },
            {
              "who": "chayo",
              "text": "Probablemente me van a descontar plata."
            },
            {
              "who": "ines",
              "text": "(Debí quedarme trabajando.)"
            }
          ],
          "talk": [
            {
              "id": "c_report",
              "who": "chayo",
              "t": "El reportaje",
              "lines": [
                {
                  "who": "chayo",
                  "text": "Eliana me pasó un álbum de la radio."
                },
                {
                  "who": "ines",
                  "text": "¿Salgo en alguna foto?"
                },
                {
                  "who": "chayo",
                  "text": "No."
                },
                {
                  "who": "ines",
                  "text": "Ah."
                },
                {
                  "who": "chayo",
                  "text": "Pero salían los nombres de unos auditores."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "chayo",
                  "text": "Justito del Cerro."
                },
                {
                  "who": "ines",
                  "text": "No."
                },
                {
                  "who": "chayo",
                  "text": "¡Pero si ni siquiera he preguntado!"
                },
                {
                  "who": "ines",
                  "text": "No lo pongas en el diario."
                },
                {
                  "who": "chayo",
                  "text": "Ya. Te voy a cobrar derechos de silencio."
                }
              ]
            }
          ]
        }
      }
    },
    "dia2": {
      "start": "radioRecepcion",
      "fecha": "4 de diciembre",
      "hora": 805,
      "paso": 25,
      "music": "investigacion",
      "done": {
        "ev": [
          "f41",
          "f54",
          "facturas"
        ],
        "flags": [
          "piezaIdentificada"
        ]
      },
      "hints": {
        "f41": "(Habla con Estuardo en la cabina. Tiene las imágenes completas.)",
        "f54": "(El detective tiene la grabación del pasillo.)",
        "facturas": "(Eliana lleva la correspondencia de la radio.)",
        "piezaIdentificada": "(Compara el video del ensayo y la foto del control. Preséntale la foto al detective.)"
      },
      "end": [
        {
          "who": "chayo",
          "text": "¿Comiste algo hoy?",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "No.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "La señora Eliana mandó dos panes. Uno era para Lola.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Entonces guardémoslo.",
          "pos": "oficina"
        }
      ],
      "places": {
        "radioRecepcion": {
          "name": "Radio La Boya · recepción",
          "moves": [
            "radioCabina",
            "radioControl"
          ],
          "people": [
            {
              "who": "eliana"
            }
          ],
          "enter": [
            {
              "who": "eliana",
              "text": "Le tengo un pan a la Lola."
            },
            {
              "who": "ines",
              "text": "No salió todavía, señora Eliana."
            },
            {
              "who": "eliana",
              "text": "Ah."
            },
            {
              "who": "eliana",
              "text": "Entonces lo guardo."
            }
          ],
          "talk": [
            {
              "id": "cafe2",
              "who": "eliana",
              "t": "La última vez",
              "lines": [
                {
                  "who": "ines",
                  "text": "El café. ¿Se lo tomó delante de usted?"
                },
                {
                  "who": "eliana",
                  "text": "Sí. Me lo devolvió porque tenía dos cucharadas de azúcar."
                },
                {
                  "who": "eliana",
                  "text": "Le puse la tercera ahí mismo, en la ventanilla."
                },
                {
                  "who": "ines",
                  "text": "¿Y vio que se lo tomara?"
                },
                {
                  "who": "eliana",
                  "text": "Sí. Hasta me dijo que el agua estaba fría."
                }
              ]
            },
            {
              "id": "fact",
              "who": "eliana",
              "t": "Las facturas",
              "lines": [
                {
                  "who": "eliana",
                  "text": "Estos duplicados eran para la reunión de don Ismael.",
                  "evidence": "facturas"
                },
                {
                  "who": "chayo",
                  "text": "Aquí dice que repararon el amplificador."
                },
                {
                  "who": "eliana",
                  "text": "¿Ah, sí? Hace dos meses que tengo que darle un golpe para que suene."
                },
                {
                  "who": "ines",
                  "text": "¿Quién vino a repararlo?"
                },
                {
                  "who": "eliana",
                  "text": "Cuando venga le pregunto."
                }
              ]
            }
          ]
        },
        "radioCabina": {
          "name": "Radio La Boya · cabina",
          "moves": [
            "radioRecepcion",
            "radioControl"
          ],
          "people": [
            {
              "who": "eduardo"
            }
          ],
          "enter": [
            {
              "who": "eduardo",
              "text": "Tenemos el video completo. Penna insistió en que revisáramos la ventanilla."
            },
            {
              "who": "eduardo",
              "text": "Llamé a la señora Eliana para que vea un momento."
            }
          ],
          "talk": [
            {
              "id": "d_img",
              "who": "eduardo",
              "t": "La grabación del pasillo",
              "lines": [
                {
                  "who": "eduardo",
                  "text": "Párelo ahí. Seis cuarenta y uno. ¿Es él?",
                  "evidence": "f41"
                },
                {
                  "who": "eliana",
                  "text": "Sí. Ese es el café."
                },
                {
                  "who": "ines",
                  "text": "¿Estaban hablando?"
                },
                {
                  "who": "eliana",
                  "text": "Ahí me está pidiendo la tercera cucharada."
                },
                {
                  "who": "eliana",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "Mire. La taza está un poco chueca. Esa era la que le gustaba a él.",
                  "mood": "down"
                },
                {
                  "who": "eduardo",
                  "text": "Le voy a guardar esta imagen, señora."
                },
                {
                  "who": "eliana",
                  "text": "Gracias."
                },
                {
                  "who": "eduardo",
                  "text": "Ahora vea esta otra. Seis cincuenta y cuatro.",
                  "evidence": "f54"
                },
                {
                  "who": "eduardo",
                  "text": "Cifuentes sale con algo en la mano."
                }
              ]
            },
            {
              "id": "d_pieza",
              "who": "eduardo",
              "t": "La pieza que falta",
              "lines": [
                {
                  "who": "eduardo",
                  "text": "El peritaje dice que al soporte le falta una pieza: el contrapeso."
                },
                {
                  "who": "ines",
                  "text": "En el video todavía se ve instalado."
                },
                {
                  "who": "eduardo",
                  "text": "¿Ha visto algo parecido en la radio?"
                }
              ]
            }
          ],
          "present": {
            "eduardo": {
              "foto": [
                {
                  "who": "chayo",
                  "text": "Esta foto la saqué ayer. Yo misma levanté ese fierro."
                },
                {
                  "who": "eduardo",
                  "text": "La rayita y la muesca... Espere, déjeme poner las dos fotos juntas."
                },
                {
                  "who": "eduardo",
                  "text": "Es la pieza del ensayo. Voy a pedir autorización para revisar el control.",
                  "flag": "piezaIdentificada"
                },
                {
                  "who": "ines",
                  "text": "(La tuvimos delante desde ayer.)",
                  "mood": "think"
                }
              ],
              "default": [
                {
                  "who": "eduardo",
                  "text": "Eso no me dice dónde estaba el contrapeso después del crimen."
                }
              ]
            }
          }
        },
        "radioControl": {
          "name": "Radio La Boya · control",
          "moves": [
            "radioRecepcion",
            "radioCabina"
          ],
          "people": [],
          "enter": [
            {
              "who": "chayo",
              "text": "¿Te fijas en algo?"
            },
            {
              "who": "ines",
              "text": "Ramiro no está."
            },
            {
              "who": "chayo",
              "text": "La puerta. Se cierra sola."
            }
          ],
          "examine": [
            {
              "id": "tope2",
              "t": "Puerta",
              "area": [
                202,
                121,
                42,
                36
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "Ayer había un tope aquí."
                },
                {
                  "who": "chayo",
                  "text": "Por suerte saqué la foto antes de que nos echara."
                }
              ]
            },
            {
              "id": "cal",
              "t": "Calendario",
              "area": [
                15,
                15,
                155,
                42
              ],
              "lines": [
                {
                  "who": "chayo",
                  "text": "Mira, almuerzo de dieciocho minutos."
                },
                {
                  "who": "ines",
                  "text": "¿Y cuánto duró nuestra entrevista?"
                },
                {
                  "who": "chayo",
                  "text": "Cuatro y medio."
                },
                {
                  "who": "ines",
                  "text": "Qué ganas de haberle durado diecinueve."
                }
              ]
            }
          ],
          "bg": "radioControlDia2"
        }
      }
    }
  },
  "SCRIPT": [
    {
      "cmd": "music",
      "track": "suspenso"
    },
    {
      "cmd": "cine",
      "img": null,
      "text": "2 de diciembre · 19:00. Radio La Boya."
    },
    {
      "cmd": "cine",
      "img": null,
      "text": "«Para los que vienen llegando...»"
    },
    {
      "cmd": "cine",
      "img": null,
      "text": "Una tos. Dos golpes metálicos.",
      "sfx": "thud"
    },
    {
      "cmd": "cine",
      "img": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23515c63%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%2381786b%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2233%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2266%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2299%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22132%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22198%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22231%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2283%22%20width%3D%22124%22%20height%3D%2212%22%20fill%3D%22%23a28261%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Crect%20x%3D%22120%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Cpath%20d%3D%22M62%2083V41L110%2065%22%20stroke%3D%22%23a0a6ab%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2259%22%20width%3D%2226%22%20height%3D%2213%22%20rx%3D%225%22%20fill%3D%22%23c4c7c7%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2218%22%20width%3D%2278%22%20height%3D%2255%22%20fill%3D%22%237c8e90%22%2F%3E%3Crect%20x%3D%22170%22%20y%3D%2222%22%20width%3D%2264%22%20height%3D%2245%22%20fill%3D%22%2335464d%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2272%22%20width%3D%2278%22%20height%3D%226%22%20fill%3D%22%23b5a38a%22%2F%3E%3Cpath%20d%3D%22M154%20142l48%20-15%2025%2024%20-46%2016z%22%20fill%3D%22%23344e53%22%20stroke%3D%22%2326383a%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M181%20167l-5%2022m46%20-39%2012%2022%22%20stroke%3D%22%23303b3e%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%2294%22%20y%3D%2272%22%20width%3D%2214%22%20height%3D%2211%22%20fill%3D%22%23f3ead6%22%2F%3E%3C%2Fsvg%3E",
      "text": "«¡Buenas noches, Valparaíso!»"
    },
    {
      "cmd": "cine",
      "img": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23515c63%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%2381786b%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2233%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2266%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2299%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22132%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22198%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22231%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2283%22%20width%3D%22124%22%20height%3D%2212%22%20fill%3D%22%23a28261%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Crect%20x%3D%22120%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Cpath%20d%3D%22M62%2083V41L110%2065%22%20stroke%3D%22%23a0a6ab%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2259%22%20width%3D%2226%22%20height%3D%2213%22%20rx%3D%225%22%20fill%3D%22%23c4c7c7%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2218%22%20width%3D%2278%22%20height%3D%2255%22%20fill%3D%22%237c8e90%22%2F%3E%3Crect%20x%3D%22170%22%20y%3D%2222%22%20width%3D%2264%22%20height%3D%2245%22%20fill%3D%22%2335464d%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2272%22%20width%3D%2278%22%20height%3D%226%22%20fill%3D%22%23b5a38a%22%2F%3E%3Cpath%20d%3D%22M154%20142l48%20-15%2025%2024%20-46%2016z%22%20fill%3D%22%23344e53%22%20stroke%3D%22%2326383a%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M181%20167l-5%2022m46%20-39%2012%2022%22%20stroke%3D%22%23303b3e%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%2294%22%20y%3D%2272%22%20width%3D%2214%22%20height%3D%2211%22%20fill%3D%22%23f3ead6%22%2F%3E%3C%2Fsvg%3E",
      "text": "Una silla volcada. Nadie responde."
    },
    {
      "cmd": "music",
      "track": null
    },
    {
      "cmd": "card",
      "t1": "— Día 1 —",
      "t2": "Investigación"
    },
    {
      "cmd": "location",
      "text": "3 de diciembre · 09:24\nDefensoría Penal Pública",
      "pos": "oficina"
    },
    {
      "cmd": "music",
      "track": "investigacion"
    },
    {
      "who": "ines",
      "text": "(Si termino este escrito antes de las diez, tengo la mañana libre.)",
      "pos": "oficina",
      "mood": "think"
    },
    {
      "who": null,
      "text": "*Ffffff...*",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": null,
      "text": "*Fffff...*",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Chayo.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Shhh.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Llevas mucho rato haciendo eso?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Desde que llegué.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¡Estoy tratando de trabajar!",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Y yo de ganar.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Ganar qué?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Escucha.",
      "pos": "oficina"
    },
    {
      "who": null,
      "text": "Radio La Boya. ¡Última oportunidad de llevarse una once para cuatro en la Cafetería Vienesa!",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Ah.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Ah?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Una vez fui a la Vienesa.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Y?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Es cara.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¡Por eso estoy participando!",
      "pos": "oficina"
    },
    {
      "who": null,
      "text": "Identifique el sonido misterioso.",
      "pos": "oficina"
    },
    {
      "who": null,
      "text": "*Chirrido metálico. Tres golpecitos.*",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Te suena?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Un ascensor.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Seguro?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Completamente.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¡Lo sabía!",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Espera. ¿Para cuántos era?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Cuatro.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Quiénes van?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Mi mamá, mi tía, mi hermana y yo.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Qué?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¡Pero si yo te di la respuesta!",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Quieres ir?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¡No!",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Entonces...",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "(He negociado bastante mal esto.)",
      "pos": "oficina",
      "mood": "think"
    },
    {
      "who": "chayo",
      "text": "¡Aló! Rosario Catalán. La respuesta es un ascensor.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Cómo que no?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Qué pasó?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "No es un ascensor.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¡Pregúntale si es de los antiguos!",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Ya le pregunté.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": null,
      "text": "¡Tenemos ganadora! El sonido era una cortina metálica de almacén.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Bueno. Se parece.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Es el ascensor de la calle Prat. Lo que pasa es que...",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Ya, Justo. No te pongas a apelar al concurso.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "A mi mamá le hace ilusión ir a esa cafetería.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Podemos llevarla algún día.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Tú invitas?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Podemos seguir participando.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Ja.",
      "pos": "oficina",
      "mood": "happy"
    },
    {
      "who": null,
      "text": "Este viernes Radio La Boya cumple treinta años. ¡No se pierdan nuestro programa especial!",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¡Ah! Tengo que ir allá.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿A reclamar?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "A hacer un reportaje. Me encargaron entrevistar al locutor de la noche.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Don Ismael?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Lo conoces?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Lo escucho a veces.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿El que da los resultados de la lucha libre?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Sí.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Quieres acompañarme?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Tengo trabajo.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Ya. Me voy a las doce y media.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿A qué hora dijo que podía recibirte?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "A la una.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "(Tengo una hora de almuerzo.)",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Te espero abajo.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "(Y si era la cortina de un ascensor...)",
      "pos": "oficina",
      "mood": "think"
    },
    {
      "cmd": "invest",
      "ref": "dia1"
    },
    {
      "cmd": "card",
      "t1": "— Día 2 —",
      "t2": "Juicio"
    },
    {
      "cmd": "location",
      "text": "4 de diciembre · 08:50\nSala de espera",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Abogado, ¿puedo entrar con los audífonos?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "No.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¿Y si no los enchufo?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Tampoco.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Ya.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "...Es que me da cosa tener las orejas al aire.",
      "mood": "down",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Déjamelos. Te los devuelvo cuando salgamos.",
      "pos": "lobby"
    },
    {
      "cmd": "gavel"
    },
    {
      "who": "jueza",
      "text": "Se abre la sesión."
    },
    {
      "who": "fiscal",
      "text": "A las siete comienza el programa de Ismael Salinas."
    },
    {
      "who": "fiscal",
      "text": "A las siete y dos entra la acusada. A las siete y cuatro sale pidiendo ayuda."
    },
    {
      "who": "fiscal",
      "text": "Nadie más entra durante ese intervalo. Además, los dos discutieron por dinero."
    },
    {
      "who": "fiscal",
      "text": "El saludo de las siete.",
      "evidence": "emision"
    },
    {
      "who": "jueza",
      "text": "Escuchemos a la testigo."
    },
    {
      "cmd": "cross",
      "ref": "saludo"
    },
    {
      "who": "fiscal",
      "text": "Escuchemos al responsable de la emisión."
    },
    {
      "cmd": "cross",
      "ref": "respaldo"
    },
    {
      "who": "ines",
      "text": "¡Si no lo vio vivo, pudo morir antes de las siete!",
      "pose": "point"
    },
    {
      "who": "fiscal",
      "text": "Sí. Mucho antes."
    },
    {
      "who": "ines",
      "text": "..."
    },
    {
      "who": "fiscal",
      "text": "Vuelva a las seis treinta y cuatro, Valdivia.",
      "show": "accesos"
    },
    {
      "who": "fiscal",
      "text": "¿Con quién estaba sola la víctima a esa hora?"
    },
    {
      "who": "ines",
      "text": "..."
    },
    {
      "who": "fiscal",
      "text": "Con su clienta. Usted abrió el intervalo de muerte. Ella sigue dentro de él."
    },
    {
      "cmd": "choice",
      "who": "jueza",
      "text": "¿Qué conclusión permite el registro de accesos?",
      "options": [
        {
          "t": "Ramiro es necesariamente culpable.",
          "ok": false,
          "w": [
            {
              "who": "jueza",
              "text": "El registro no distingue todavía entre ambos.",
              "mood": "disappoint",
              "damage": true
            }
          ]
        },
        {
          "t": "Ambos tuvieron oportunidad.",
          "ok": true
        },
        {
          "t": "Lola queda libre de sospecha.",
          "ok": false,
          "w": [
            {
              "who": "jueza",
              "text": "La acusada también estuvo dentro antes de las siete.",
              "mood": "disappoint",
              "damage": true
            }
          ]
        }
      ],
      "ok": [
        {
          "who": "ines",
          "text": "No permite distinguir entre ellos."
        },
        {
          "who": "fiscal",
          "text": "Correcto."
        }
      ]
    },
    {
      "who": "jueza",
      "text": "Necesitamos nuevos antecedentes. Se suspende la audiencia hasta mañana."
    },
    {
      "cmd": "gavel"
    },
    {
      "cmd": "location",
      "text": "4 de diciembre · 11:10\nSala de espera",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¿Y ahora?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Mañana volvemos al tribunal.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¿Me van a llevar de nuevo allá?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Sí.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Toma. Tus audífonos.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Guárdemelos.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿No los quieres?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Dijo que me los iba a devolver cuando saliéramos.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Todavía no salimos.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "Justo. Vamos a la radio.",
      "pos": "lobby"
    },
    {
      "cmd": "invest",
      "ref": "dia2"
    },
    {
      "cmd": "card",
      "t1": "— Día 3 —",
      "t2": "Juicio final"
    },
    {
      "cmd": "location",
      "text": "5 de diciembre · 09:00\nTribunal de Valparaíso",
      "pos": "sala"
    },
    {
      "cmd": "gavel"
    },
    {
      "who": "fiscal",
      "text": "La fiscalía recuperó el contrapeso en la sala de control.",
      "evidence": "pieza"
    },
    {
      "who": "fiscal",
      "text": "Contiene sangre de Ismael. El informe identifica la cara de la pieza que produjo la lesión.",
      "evidence": "pericia"
    },
    {
      "who": "jueza",
      "text": "Ayer dejamos pendiente una pregunta, abogado."
    },
    {
      "cmd": "present",
      "who": "jueza",
      "text": "Presente esa prueba.",
      "prompt": "Ismael estaba vivo después de las 18:34",
      "answer": "f41",
      "ok": [
        {
          "who": "ines",
          "text": "¡A las seis cuarenta y uno recibió café!",
          "bubble": "tomaya",
          "pose": "point",
          "show": "f41"
        },
        {
          "who": "fiscal",
          "text": "Eliana confirma que habló con él. Queda descartada la primera visita."
        }
      ],
      "wrong": [
        {
          "who": "jueza",
          "text": "Esto no sitúa a la víctima viva después de las 18:34.",
          "mood": "disappoint",
          "damage": true
        }
      ]
    },
    {
      "who": "fiscal",
      "text": "Pero la acusada volvió después de las siete."
    },
    {
      "who": "jueza",
      "text": "Señor Cifuentes, puede guardar silencio y consultar a un abogado."
    },
    {
      "who": "ramiro",
      "text": "No necesito uno. No hice nada."
    },
    {
      "cmd": "cross",
      "ref": "pieza"
    },
    {
      "cmd": "senalar",
      "img": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2379837a%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2222%22%20width%3D%2248%22%20height%3D%22139%22%20fill%3D%22%23454e48%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2225%22%20width%3D%2242%22%20height%3D%2240%22%20fill%3D%22%2385928a%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2228%22%20width%3D%2294%22%20height%3D%2274%22%20fill%3D%22%2342534d%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2298%22%20width%3D%2294%22%20height%3D%225%22%20fill%3D%22%23b8bbb1%22%2F%3E%3Ccircle%20cx%3D%22125%22%20cy%3D%2253%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M105%20134L110%2068Q125%2061%20140%2068L147%20134Z%22%20fill%3D%22%23404a46%22%20stroke%3D%22%2335413c%22%2F%3E%3Cpath%20d%3D%22M110%2081L85%20123M138%2081L168%20125%22%20stroke%3D%22%23404a46%22%20stroke-width%3D%2213%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%22107%22%20width%3D%2251%22%20height%3D%2255%22%20fill%3D%22%23c2c5b5%22%2F%3E%3Ccircle%20cx%3D%2281%22%20cy%3D%22132%22%20r%3D%2217%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M68%20127h26%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M90%20145l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%2217%22%20fill%3D%22%23252d29%22%2F%3E%3Ctext%20x%3D%227%22%20y%3D%2212%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23eee%22%3ECAM%2001%20%2002%2F12%20%2018%3A54%3A09%3C%2Ftext%3E%3C%2Fsvg%3E",
      "area": [
        58,
        109,
        47,
        47
      ],
      "wrong": [
        {
          "who": "jueza",
          "text": "Señale el objeto que no mencionó el testigo.",
          "mood": "disappoint",
          "damage": true
        }
      ]
    },
    {
      "who": "ines",
      "text": "¡En esta mano llevaba algo más!",
      "pose": "point",
      "show": "f54"
    },
    {
      "who": "ramiro",
      "text": "Es un objeto redondo."
    },
    {
      "who": "ines",
      "text": "Sí. ¿Qué objeto?"
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "jueza",
      "text": "No le preguntaron la forma, testigo."
    },
    {
      "who": "ramiro",
      "text": "¡Era el contrapeso! ¿Y qué? ¡Trabajo ahí!"
    },
    {
      "who": "fiscal",
      "text": "Contiene sangre de Ismael."
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "fiscal",
      "text": "No le estamos preguntando quién era el dueño."
    },
    {
      "cmd": "cross",
      "ref": "caida"
    },
    {
      "cmd": "choice",
      "who": "jueza",
      "text": "¿Qué consiguió al reproducir el saludo?",
      "options": [
        {
          "t": "Ocultar su visita.",
          "ok": false,
          "w": [
            {
              "who": "jueza",
              "text": "La visita quedó registrada.",
              "mood": "disappoint",
              "damage": true
            }
          ]
        },
        {
          "t": "Hacer parecer que Ismael seguía vivo.",
          "ok": true
        },
        {
          "t": "Que se oyera la voz de Lola.",
          "ok": false,
          "w": [
            {
              "who": "jueza",
              "text": "La emisión no contiene su voz.",
              "mood": "disappoint",
              "damage": true
            }
          ]
        }
      ],
      "ok": [
        {
          "who": "ines",
          "text": "La emisión creó una apariencia de vida posterior a su visita.",
          "pose": "papel"
        },
        {
          "who": "ines",
          "text": "Usted salió de la cabina con la pieza que produjo la lesión."
        },
        {
          "who": "ines",
          "text": "¡Antes de que Lola regresara!",
          "pose": "point",
          "anim": "slam"
        },
        {
          "who": "fiscal",
          "text": "Y su relato sobre cómo se produjo el golpe es incompatible con la pericia."
        }
      ]
    },
    {
      "cmd": "music",
      "track": "persecucion"
    },
    {
      "who": "ines",
      "text": "¡A las siete no escuchamos a Ismael! ¡Escuchamos la coartada de este hombre!",
      "bubble": "objecion",
      "pose": "point",
      "anim": "slam"
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "ramiro",
      "text": "Un segundo.",
      "mood": "sweat"
    },
    {
      "who": "jueza",
      "text": "¿Va a responder?"
    },
    {
      "who": "ramiro",
      "text": "¡Un segundo!",
      "mood": "shock",
      "anim": "tremble"
    },
    {
      "cmd": "music",
      "track": null
    },
    {
      "who": "ramiro",
      "text": "No tengo nada preparado.",
      "mood": "down",
      "wait": 700
    },
    {
      "who": "ramiro",
      "text": "Me dijo que el martes entregaba las facturas."
    },
    {
      "who": "ramiro",
      "text": "Yo iba a devolver esa plata. De verdad."
    },
    {
      "who": "ramiro",
      "text": "Le pedí hasta enero. No quiso."
    },
    {
      "who": "ramiro",
      "text": "Discutimos."
    },
    {
      "who": "ramiro",
      "text": "...Le pegué.",
      "mood": "down"
    },
    {
      "who": "ramiro",
      "text": "Cuando cayó le dije: Ismael. Ismael."
    },
    {
      "who": "ramiro",
      "text": "Esperé a que me contestara."
    },
    {
      "who": "ramiro",
      "text": "Después miré el reloj. Faltaban seis minutos para el programa."
    },
    {
      "who": "lola",
      "text": "Ramiro.",
      "pos": "defensa",
      "mood": "down"
    },
    {
      "who": "lola",
      "text": "Cuando me llevaban detenida, ¿tú estabas en el control?",
      "pos": "defensa"
    },
    {
      "who": "ramiro",
      "text": "Sí."
    },
    {
      "who": "lola",
      "text": "Te pedí que llamaras a mi mamá.",
      "pos": "defensa"
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "lola",
      "text": "¿La llamaste?",
      "pos": "defensa"
    },
    {
      "who": "ramiro",
      "text": "No."
    },
    {
      "who": "lola",
      "text": "Ya.",
      "pos": "defensa",
      "mood": "down"
    },
    {
      "who": "fiscal",
      "text": "Su Señoría. La fiscalía solicita la absolución de Dolores Rojas."
    },
    {
      "who": "fiscal",
      "text": "Y la remisión de estos antecedentes para investigar a Cifuentes."
    },
    {
      "who": "jueza",
      "text": "Así se dispone."
    },
    {
      "cmd": "verdict",
      "text": "NO CULPABLE",
      "good": true
    },
    {
      "cmd": "music",
      "track": "victoria"
    },
    {
      "cmd": "location",
      "text": "5 de diciembre · Sala de espera",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Abogado.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Sí?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Ahora sí.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Ah. Tus audífonos.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Gracias.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¿Me los puedo poner aquí?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Aquí sí.",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Valdivia.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Fiscal?",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Mañana le entregarán a su clienta el inventario de sus pertenencias.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¿Están los dos cocos?",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Dos mitades de coco.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¡Ahí está el error! ¡Son cuatro mitades!",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Hable con Estuardo.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Gracias por lo de la cámara.",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "No se acostumbre a que le revisen las pruebas por segunda vez.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¿Vamos a comer?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¿Puedo ir?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Claro.",
      "pos": "lobby"
    },
    {
      "cmd": "location",
      "text": "Una semana después · Radio La Boya",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "¿Me sacó dos fotos?",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "Sí. Para que elija.",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "¿Y en cuál salgo más joven?",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "Las saqué con tres segundos de diferencia.",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "La primera.",
      "pos": "radioRecepcion"
    },
    {
      "who": "lola",
      "text": "¡Abogado! ¡Me dieron veinte minutos de programa!",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¿De qué?",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "De...",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Siéntese. Se me acaba de ocurrir algo.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "No, no, no.",
      "pos": "radioCabina"
    },
    {
      "cmd": "music",
      "track": null
    },
    {
      "who": "lola",
      "text": "Buenas noches, Valparaíso. Soy Dolores Rojas. Me dicen Lola.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Hoy voy a hacerles compañía yo.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Y me traje a un abogado. Salude.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "Buenas noches.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¿Y qué nos va a contar?",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¿No tiene nada que decir?",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¿Puedo presentar una prueba?",
      "mood": "sweat",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¡Esto no es un juicio!",
      "pos": "radioCabina"
    },
    {
      "who": "chayo",
      "text": "¡Ja!",
      "sfx": "foto",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Mejor les hago una cabra.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "...Todavía suena a oveja.",
      "pos": "radioCabina"
    },
    {
      "who": null,
      "text": "FIN DEL CASO 4 — En el aire.",
      "pos": "negro"
    },
    {
      "cmd": "end"
    }
  ],
  "BGLABELS": {
    "radioRecepcion": "RADIO LA BOYA",
    "radioControl": "SALA DE CONTROL",
    "radioCabina": "CABINA"
  },
  "BG_PROVISIONAL": {
    "radioRecepcion": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%238f9b92%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%23685f53%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2264%22%20width%3D%22106%22%20height%3D%2260%22%20fill%3D%22%23614c39%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%2262%22%20width%3D%22114%22%20height%3D%229%22%20fill%3D%22%23ad8b62%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%2240%22%20width%3D%2240%22%20height%3D%2222%22%20fill%3D%22%23333f42%22%2F%3E%3Crect%20x%3D%2274%22%20y%3D%2249%22%20width%3D%2216%22%20height%3D%2212%22%20fill%3D%22%23eadac0%22%2F%3E%3Crect%20x%3D%22156%22%20y%3D%2220%22%20width%3D%2282%22%20height%3D%22105%22%20fill%3D%22%23514b42%22%2F%3E%3Crect%20x%3D%22169%22%20y%3D%2233%22%20width%3D%2255%22%20height%3D%2243%22%20fill%3D%22%23526e76%22%2F%3E%3Crect%20x%3D%22169%22%20y%3D%2277%22%20width%3D%2255%22%20height%3D%227%22%20fill%3D%22%23c6ae88%22%2F%3E%3Ccircle%20cx%3D%2252%22%20cy%3D%2223%22%20r%3D%2215%22%20fill%3D%22%23eee4cc%22%20stroke%3D%22%23404540%22%2F%3E%3Cpath%20d%3D%22M52%2013V23L43%2025%22%20stroke%3D%22%23333%22%20fill%3D%22none%22%2F%3E%3Ctext%20x%3D%22156%22%20y%3D%2215%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23eee%22%3ECABINA%3C%2Ftext%3E%3C%2Fsvg%3E",
    "radioControl": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2359666c%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%234d4c48%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2214%22%20width%3D%22160%22%20height%3D%2246%22%20fill%3D%22%23354750%22%2F%3E%3Crect%20x%3D%2221%22%20y%3D%2220%22%20width%3D%22148%22%20height%3D%2234%22%20fill%3D%22%2368828a%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2283%22%20width%3D%22174%22%20height%3D%2245%22%20fill%3D%22%23313c40%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%22128%22%20width%3D%22174%22%20height%3D%227%22%20fill%3D%22%2393866f%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2217%22%20y%3D%2299%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2235%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%22103%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2250%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2247%22%20y%3D%22107%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2265%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2262%22%20y%3D%2299%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2280%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2277%22%20y%3D%22103%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2295%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2292%22%20y%3D%22107%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22110%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%22107%22%20y%3D%2299%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22125%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%22122%22%20y%3D%22103%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22140%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%22137%22%20y%3D%22107%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22155%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%22152%22%20y%3D%2299%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22205%22%20y%3D%2216%22%20width%3D%2242%22%20height%3D%22109%22%20fill%3D%22%235d5046%22%2F%3E%3Ccircle%20cx%3D%22221%22%20cy%3D%22139%22%20r%3D%2213%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M212%20134h18%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M226%20148l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3C%2Fsvg%3E",
    "radioCabina": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23515c63%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%2381786b%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2233%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2266%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2299%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22132%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22198%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22231%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2283%22%20width%3D%22124%22%20height%3D%2212%22%20fill%3D%22%23a28261%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Crect%20x%3D%22120%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Cpath%20d%3D%22M62%2083V41L110%2065%22%20stroke%3D%22%23a0a6ab%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2259%22%20width%3D%2226%22%20height%3D%2213%22%20rx%3D%225%22%20fill%3D%22%23c4c7c7%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2218%22%20width%3D%2278%22%20height%3D%2255%22%20fill%3D%22%237c8e90%22%2F%3E%3Crect%20x%3D%22170%22%20y%3D%2222%22%20width%3D%2264%22%20height%3D%2245%22%20fill%3D%22%2335464d%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2272%22%20width%3D%2278%22%20height%3D%226%22%20fill%3D%22%23b5a38a%22%2F%3E%3Cpath%20d%3D%22M154%20142l48%20-15%2025%2024%20-46%2016z%22%20fill%3D%22%23344e53%22%20stroke%3D%22%2326383a%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M181%20167l-5%2022m46%20-39%2012%2022%22%20stroke%3D%22%23303b3e%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%2294%22%20y%3D%2272%22%20width%3D%2214%22%20height%3D%2211%22%20fill%3D%22%23f3ead6%22%2F%3E%3C%2Fsvg%3E",
    "radioControlDia2": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2359666c%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%234d4c48%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2214%22%20width%3D%22160%22%20height%3D%2246%22%20fill%3D%22%23354750%22%2F%3E%3Crect%20x%3D%2221%22%20y%3D%2220%22%20width%3D%22148%22%20height%3D%2234%22%20fill%3D%22%2368828a%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2283%22%20width%3D%22174%22%20height%3D%2245%22%20fill%3D%22%23313c40%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%22128%22%20width%3D%22174%22%20height%3D%227%22%20fill%3D%22%2393866f%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2217%22%20y%3D%2299%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2235%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2232%22%20y%3D%22103%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2250%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2247%22%20y%3D%22107%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2265%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2262%22%20y%3D%2299%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2280%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2277%22%20y%3D%22103%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%2295%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%2292%22%20y%3D%22107%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22110%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%22107%22%20y%3D%2299%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22125%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%22122%22%20y%3D%22103%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22140%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%22137%22%20y%3D%22107%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22155%22%20y%3D%2291%22%20width%3D%223%22%20height%3D%2225%22%20fill%3D%22%23b6bbc1%22%2F%3E%3Crect%20x%3D%22152%22%20y%3D%2299%22%20width%3D%229%22%20height%3D%225%22%20fill%3D%22%23b68b57%22%2F%3E%3Crect%20x%3D%22205%22%20y%3D%2216%22%20width%3D%2242%22%20height%3D%22109%22%20fill%3D%22%235d5046%22%2F%3E%3C%2Fsvg%3E"
  }
});
