/* ACTA CERO: En el aire. Versión narrativa 3 completa. Guion, investigación y juicio nativos. */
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
      "desc": "Ismael Salinas. Muerte entre 18:30 y 19:10. Lesión craneal única, incapacitante desde el impacto según el informe. No habría podido conversar después. Objeto pendiente de identificar.",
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
      "desc": "Foto policial. Soporte sin contrapeso. Sangre en el soporte; huellas de Lola y Ramiro. La lesión aún no se atribuye a una pieza.",
      "icon": "📷",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23515c63%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%2381786b%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2233%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2266%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2299%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22132%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22198%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22231%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2283%22%20width%3D%22124%22%20height%3D%2212%22%20fill%3D%22%23a28261%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Crect%20x%3D%22120%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Cpath%20d%3D%22M62%2083V41L110%2065%22%20stroke%3D%22%23a0a6ab%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2259%22%20width%3D%2226%22%20height%3D%2213%22%20rx%3D%225%22%20fill%3D%22%23c4c7c7%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2218%22%20width%3D%2278%22%20height%3D%2255%22%20fill%3D%22%237c8e90%22%2F%3E%3Crect%20x%3D%22170%22%20y%3D%2222%22%20width%3D%2264%22%20height%3D%2245%22%20fill%3D%22%2335464d%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2272%22%20width%3D%2278%22%20height%3D%226%22%20fill%3D%22%23b5a38a%22%2F%3E%3Cpath%20d%3D%22M154%20142l48%20-15%2025%2024%20-46%2016z%22%20fill%3D%22%23344e53%22%20stroke%3D%22%2326383a%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M181%20167l-5%2022m46%20-39%2012%2022%22%20stroke%3D%22%23303b3e%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%2294%22%20y%3D%2272%22%20width%3D%2214%22%20height%3D%2211%22%20fill%3D%22%23f3ead6%22%2F%3E%3C%2Fsvg%3E"
    },
    "ensayo": {
      "id": "ensayo",
      "name": "Video del ensayo",
      "desc": "18:23. Ensayo de la introducción completa. Saludo, tos, dos golpes de tapa, voz de Lola. Contrapeso marcado instalado.",
      "icon": "🎞️",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%2358656b%22%2F%3E%3Ccircle%20cx%3D%22170%22%20cy%3D%2255%22%20r%3D%2215%22%20fill%3D%22%23b2b8a6%22%2F%3E%3Cpath%20d%3D%22M150%20136L155%2070Q170%2063%20185%2070L192%20136Z%22%20fill%3D%22%23776357%22%20stroke%3D%22%2335413c%22%2F%3E%3Cpath%20d%3D%22M37%20151L54%2062L115%2088%22%20stroke%3D%22%23b7bfc1%22%20stroke-width%3D%229%22%20fill%3D%22none%22%2F%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%22150%22%20r%3D%2222%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M20%20145h36%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M52%20168l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%2220%22%20fill%3D%22%23222%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2214%22%20font-family%3D%22sans-serif%22%20font-size%3D%2211%22%20fill%3D%22%23eee%22%3EENSAYO%20%C2%B7%2018%3A23%3C%2Ftext%3E%3C%2Fsvg%3E"
    },
    "emision": {
      "id": "emision",
      "name": "Audio de emisión",
      "desc": "19:00–19:03. Introducción de tres minutos: saludo, tos y dos golpes. Falta la voz de Lola. La voz grabada continúa hasta 19:03.",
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
      "desc": "Pericia: tejido de la víctima en la irregularidad de la cara de unión. Su forma coincide con la lesión. La cara queda cubierta al instalarse. Identidad de pieza confirmada.",
      "icon": "📋",
      "tipo": "Prueba",
      "origen": "Carpeta de investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23e7e0cd%22%2F%3E%3Ctext%20x%3D%2212%22%20y%3D%2217%22%20font-family%3D%22sans-serif%22%20font-size%3D%2212%22%20fill%3D%22%23343e43%22%3EPERICIA%20COMPLEMENTARIA%3C%2Ftext%3E%3Ctext%20x%3D%2212%22%20y%3D%2239%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3EInstalado%3C%2Ftext%3E%3Ctext%20x%3D%22145%22%20y%3D%2239%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3ESeparado%3C%2Ftext%3E%3Crect%20x%3D%2215%22%20y%3D%2276%22%20width%3D%2264%22%20height%3D%2236%22%20fill%3D%22%23717b83%22%2F%3E%3Crect%20x%3D%2279%22%20y%3D%2258%22%20width%3D%2230%22%20height%3D%2272%22%20fill%3D%22%23929ca2%22%2F%3E%3Crect%20x%3D%2276%22%20y%3D%2275%22%20width%3D%225%22%20height%3D%2239%22%20fill%3D%22%23ae4e40%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2294%22%20r%3D%2236%22%20fill%3D%22%238d979d%22%20stroke%3D%22%23363e46%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M161%2089h64%22%20stroke%3D%22%23a83130%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M221%20126l5%20-7%204%204%22%20fill%3D%22%23333e46%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2294%22%20r%3D%2216%22%20fill%3D%22%23b15a4d%22%20stroke%3D%22%23535b60%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%2212%22%20y%3D%22156%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3ELa%20cara%20de%20uni%C3%B3n%20queda%20cubierta%3C%2Ftext%3E%3Ctext%20x%3D%2212%22%20y%3D%22170%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23343e43%22%3Ecuando%20la%20pieza%20est%C3%A1%20instalada.%3C%2Ftext%3E%3C%2Fsvg%3E"
    },
    "trayecto": {
      "id": "trayecto",
      "name": "Recorrido de Lola",
      "desc": "Video continuo, 18:54–19:04: Lola llega de la calle a las 19:02 con pan, va directo a cabina. Sale hacia Eliana. No entra al control ni recibe objetos por la ventanilla.",
      "icon": "🎞️",
      "tipo": "Prueba",
      "origen": "Cámara del pasillo"
    },
    "registro": {
      "id": "registro",
      "name": "Registro de emisión",
      "desc": "Historial de edición y emisión: 18:56 exportación de SALUDO_02 desde el ensayo. 19:00–19:03 P1 reproduce ese archivo, M1 cerrado. Activación manual.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Sistema de emisión de La Boya"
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
              "text": "¿Desde qué hora estuvo en recepción?"
            },
            {
              "who": "eliana",
              "text": "Desde las dos."
            },
            {
              "who": "ines",
              "text": "¿Y no salió nunca?"
            },
            {
              "who": "eliana",
              "text": "A la cocina."
            },
            {
              "who": "jueza",
              "text": "Eso cuenta como salir."
            },
            {
              "who": "eliana",
              "text": "Ah. Entonces salí unas quince veces."
            },
            {
              "who": "ines",
              "text": "¿Quince?"
            },
            {
              "who": "eliana",
              "text": "Teníamos que preparar el café de todos."
            },
            {
              "who": "ines",
              "text": "¿También el de Ismael?"
            },
            {
              "who": "eliana",
              "text": "Sí. Él se lo tomaba en la cabina."
            },
            {
              "who": "ines",
              "text": "(El café. Voy a tener que volver a ese tema.)"
            }
          ]
        },
        {
          "id": "b",
          "text": "A las siete comenzó el programa de don Ismael.",
          "press": [
            {
              "who": "ines",
              "text": "¿Cómo supo que eran las siete?"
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
              "text": "Todos los lunes a las siete, señora jueza."
            },
            {
              "who": "jueza",
              "text": "..."
            },
            {
              "who": "jueza",
              "text": "Comprendo."
            },
            {
              "who": "ines",
              "text": "¿El programa de Ismael venía inmediatamente después?"
            },
            {
              "who": "eliana",
              "text": "Sí. Siempre."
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
            },
            {
              "who": "ines",
              "text": "(Más de algún auditor se habrá sentido aludido.)"
            },
            {
              "who": "jueza",
              "text": "¿El lunes reconoció su voz?"
            },
            {
              "who": "eliana",
              "text": "Claro. Llevo treinta años escuchándola."
            }
          ]
        },
        {
          "id": "d",
          "text": "Lo escuché en directo. Hasta lo oí toser.",
          "press": [
            {
              "who": "ines",
              "text": "¿Lo tenía a la vista mientras hablaba?"
            },
            {
              "who": "eliana",
              "text": "Estaba contando la plata de la caja."
            },
            {
              "who": "ines",
              "text": "¿Y de dónde salía la voz?"
            },
            {
              "who": "eliana",
              "text": "De la radio de mi mesón."
            },
            {
              "who": "ines",
              "text": "¿La puerta de la cabina estaba cerrada?"
            },
            {
              "who": "eliana",
              "text": "Sí."
            },
            {
              "who": "ines",
              "text": "¿La ventanilla?"
            },
            {
              "who": "eliana",
              "text": "También. Para que no pasara el ruido."
            },
            {
              "who": "ines",
              "text": "Entonces no lo vio hablar."
            },
            {
              "who": "eliana",
              "text": "Lo escuché toser, joven. A Ismael se le conoce la tos."
            },
            {
              "who": "ines",
              "text": "(Toser...)"
            }
          ],
          "contra": "ensayo",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Quisiera que escucháramos otra vez esa tos!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "ensayo"
            },
            {
              "who": "jueza",
              "text": "¿La tos?"
            },
            {
              "who": "ines",
              "text": "Primero, el fragmento emitido a las siete."
            },
            {
              "who": null,
              "text": "«Para los que vienen llegando...»",
              "pos": "negro"
            },
            {
              "who": null,
              "text": "*Una tos. Dos golpes metálicos.*",
              "pos": "negro"
            },
            {
              "who": null,
              "text": "«...y para los que tienen la suerte de estar llegando a ninguna parte».",
              "pos": "negro"
            },
            {
              "who": "ines",
              "text": "Ahora el ensayo que grabó Lola."
            },
            {
              "who": null,
              "text": "«Para los que vienen llegando...»",
              "pos": "negro"
            },
            {
              "who": null,
              "text": "*Una tos. Dos golpes metálicos.*",
              "pos": "negro"
            },
            {
              "who": null,
              "text": "«¡Pucha, se me cayó!».",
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
              "text": "La de la olla. La otra no suena así.",
              "pos": "defensa"
            },
            {
              "who": "jueza",
              "text": "¿Una tapa?"
            },
            {
              "who": "lola",
              "text": "Sí. Son dos golpes, porque primero me pegó en el zapato.",
              "pos": "defensa"
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "Exactamente. Los mismos sonidos y las mismas pausas."
            },
            {
              "who": "ines",
              "text": "En la grabación de las siete falta la intervención de Lola."
            },
            {
              "who": "jueza",
              "text": "¿Qué nos indica eso?"
            },
            {
              "who": "ines",
              "text": "¡Que el saludo de las siete fue tomado del ensayo!",
              "pose": "point"
            },
            {
              "who": "eliana",
              "text": "¡Pero si yo lo escuché!",
              "mood": "shock"
            },
            {
              "who": "ines",
              "text": "Sí. No discuto eso."
            },
            {
              "who": "ines",
              "text": "Lo que discuto es que estuviera hablando en ese momento."
            },
            {
              "who": "eliana",
              "text": "..."
            },
            {
              "who": "eliana",
              "text": "¿Entonces yo le dije buenas noches y él no estaba hablando?",
              "mood": "down"
            },
            {
              "who": "fiscal",
              "text": "Un momento.",
              "bubble": "objecion",
              "pose": "point"
            },
            {
              "who": "fiscal",
              "text": "La grabación demuestra que la voz no era en directo. No que Ismael estuviera muerto."
            },
            {
              "who": "ines",
              "text": "Pero eso significa que la hora..."
            },
            {
              "who": "fiscal",
              "text": "Ya no puedo asegurar que estuviera vivo a las siete."
            },
            {
              "who": "fiscal",
              "text": "¿Puede usted asegurar que no?"
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "jueza",
              "text": "Es una diferencia importante."
            },
            {
              "who": "ines",
              "text": "(La jueza tiene razón. Me adelanté.)",
              "mood": "think"
            }
          ]
        },
        {
          "id": "e",
          "text": "Poco después Lola entró y encontró el cuerpo.",
          "press": [
            {
              "who": "ines",
              "text": "¿Lola llevaba algo cuando regresó?"
            },
            {
              "who": "eliana",
              "text": "Una bolsa de pan."
            },
            {
              "who": "ines",
              "text": "¿Para ella?"
            },
            {
              "who": "eliana",
              "text": "Para todos. Yo se lo había encargado."
            },
            {
              "who": "ines",
              "text": "¿Y cuando salió?"
            },
            {
              "who": "eliana",
              "text": "Nada. Me agarró del chaleco."
            },
            {
              "who": "ines",
              "text": "¿Le dijo qué pasaba?"
            },
            {
              "who": "eliana",
              "text": "No. Tuve que entrar para entender."
            },
            {
              "who": "eliana",
              "text": "..."
            },
            {
              "who": "jueza",
              "text": "Bien, testigo. No es necesario que vuelva a describir el cuerpo."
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
              "text": "Ayer me dijo que el programa salió en directo."
            },
            {
              "who": "ramiro",
              "text": "El saludo era una introducción. El programa debía continuar en directo."
            },
            {
              "who": "ines",
              "text": "¿Por qué no me habló de la grabación?"
            },
            {
              "who": "ramiro",
              "text": "No me preguntó por la programación minuto a minuto."
            },
            {
              "who": "ines",
              "text": "Le pregunté si lo vio hablar."
            },
            {
              "who": "ramiro",
              "text": "Y le expliqué cómo funciona una radio."
            },
            {
              "who": "ines",
              "text": "Eso no es una respuesta."
            },
            {
              "who": "jueza",
              "text": "Señor Cifuentes, conteste la pregunta sin rodeos."
            },
            {
              "who": "ramiro",
              "text": "Sí, señora jueza."
            },
            {
              "who": "ines",
              "text": "(Ahora sé lo que se siente cuando me lo dicen a mí.)",
              "mood": "think"
            }
          ]
        },
        {
          "id": "b",
          "text": "Entré para dejarle unas facturas.",
          "press": [
            {
              "who": "ines",
              "text": "¿Qué le llevaba?"
            },
            {
              "who": "ramiro",
              "text": "Una carpeta."
            },
            {
              "who": "ines",
              "text": "¿Con qué?"
            },
            {
              "who": "ramiro",
              "text": "Facturas."
            },
            {
              "who": "ines",
              "text": "¿Cuántas?"
            },
            {
              "who": "ramiro",
              "text": "No las conté."
            },
            {
              "who": "ines",
              "text": "¿Y de qué eran?"
            },
            {
              "who": "ramiro",
              "text": "Mantenimiento."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "jueza",
              "text": "¿Desea saber algo más específico, abogado?"
            },
            {
              "who": "ines",
              "text": "Sí, Su Señoría. Pero vamos avanzando de una palabra a la vez."
            }
          ]
        },
        {
          "id": "c",
          "text": "Estaba de espaldas. No me respondió.",
          "press": [
            {
              "who": "ines",
              "text": "¿Le habló al entrar?"
            },
            {
              "who": "ramiro",
              "text": "Le dije que le había dejado las facturas."
            },
            {
              "who": "ines",
              "text": "¿Y qué le respondió?"
            },
            {
              "who": "ramiro",
              "text": "Nada."
            },
            {
              "who": "ines",
              "text": "¿Nada de nada?"
            },
            {
              "who": "ramiro",
              "text": "No me contestó."
            },
            {
              "who": "ines",
              "text": "¿Se acercó a la silla?"
            },
            {
              "who": "ramiro",
              "text": "No. Estaba de espaldas."
            },
            {
              "who": "ines",
              "text": "¿Lo vio moverse?"
            },
            {
              "who": "ramiro",
              "text": "No que yo recuerde."
            },
            {
              "who": "jueza",
              "text": "Testigo, necesitamos una respuesta precisa."
            },
            {
              "who": "jueza",
              "text": "¿Puede afirmar que lo vio vivo cuando entró?"
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "ramiro",
              "text": "No, Su Señoría.",
              "mood": "down"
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
              "text": "¿Lo había solicitado Ismael?"
            },
            {
              "who": "ramiro",
              "text": "Era parte del programa."
            },
            {
              "who": "ines",
              "text": "¿Lo había solicitado Ismael?"
            },
            {
              "who": "ramiro",
              "text": "Teníamos grabaciones de respaldo."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "Su Señoría, solicito el registro técnico de la emisión."
            },
            {
              "who": "fiscal",
              "text": "Se lo pediremos a la emisora."
            },
            {
              "who": "jueza",
              "text": "Así se dispone."
            }
          ]
        },
        {
          "id": "e",
          "text": "Pensé que hablaría al terminar la cortina.",
          "press": [
            {
              "who": "ines",
              "text": "¿Y cuando terminó la introducción?"
            },
            {
              "who": "ramiro",
              "text": "Puse música."
            },
            {
              "who": "ines",
              "text": "¿No le pareció extraño que el locutor no hablara?"
            },
            {
              "who": "ramiro",
              "text": "Claro que sí."
            },
            {
              "who": "ines",
              "text": "¿Fue a buscarlo?"
            },
            {
              "who": "ramiro",
              "text": "No alcancé. Lola salió gritando."
            },
            {
              "who": "ines",
              "text": "¿Cuándo fue eso?"
            },
            {
              "who": "ramiro",
              "text": "A eso de las siete y cuatro."
            },
            {
              "who": "ines",
              "text": "(El intervalo encaja con el registro.)"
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
              "text": "¿De qué empresa eran las facturas?"
            },
            {
              "who": "ramiro",
              "text": "RC Servicios."
            },
            {
              "who": "jueza",
              "text": "¿RC?"
            },
            {
              "who": "ramiro",
              "text": "Ramiro Cifuentes."
            },
            {
              "who": "jueza",
              "text": "¿Suya?"
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "fiscal",
              "text": "El vínculo fue verificado. La empresa pertenece al testigo."
            },
            {
              "who": "ines",
              "text": "¿Lo sabía Ismael?"
            },
            {
              "who": "ramiro",
              "text": "Él sabía en qué se gastaba la plata de la radio."
            },
            {
              "who": "ines",
              "text": "(Eso no es lo mismo.)"
            }
          ]
        },
        {
          "id": "b",
          "text": "No toqué el micrófono ni sus accesorios.",
          "press": [
            {
              "who": "ines",
              "text": "¿No tocó el soporte ni una vez?"
            },
            {
              "who": "ramiro",
              "text": "Ismael lo dejaba a su altura."
            },
            {
              "who": "ines",
              "text": "¿Era tan cuidadoso?"
            },
            {
              "who": "ramiro",
              "text": "Sí. Si alguien lo cambiaba, se daba cuenta al sentarse."
            },
            {
              "who": "ines",
              "text": "¿Y si alguien necesitaba usarlo?"
            },
            {
              "who": "ramiro",
              "text": "Lo acomodaba después."
            },
            {
              "who": "ines",
              "text": "Entiendo."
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
              "text": "¡La pieza estaba en la cabina el lunes!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "ensayo"
            },
            {
              "who": "ramiro",
              "text": "Tenemos más de un soporte."
            },
            {
              "who": "ines",
              "text": "Mire la fotografía de la sala de control."
            },
            {
              "who": "ines",
              "text": "La misma franja de pintura.",
              "show": "foto"
            },
            {
              "who": "jueza",
              "text": "¿Se puede distinguir la muesca?"
            },
            {
              "who": "fiscal",
              "text": "El examen confirma que ambas imágenes corresponden a la pieza recuperada.",
              "show": "pericia"
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "ramiro",
              "text": "Me habré confundido de día."
            },
            {
              "who": "jueza",
              "text": "Usted declaró que llevaba varios días allí."
            },
            {
              "who": "ramiro",
              "text": "Ya. Entonces estaba en el micrófono ese lunes."
            },
            {
              "who": "ines",
              "text": "Y al día siguiente lo vimos en el control."
            },
            {
              "who": "ines",
              "text": "¿Quién lo trasladó?"
            },
            {
              "who": "ramiro",
              "text": "¡Yo qué sé! ¡Lola también estaba ahí!"
            },
            {
              "who": "fiscal",
              "text": "La grabación es de las seis veintitrés."
            },
            {
              "who": "fiscal",
              "text": "La acusada salió a las seis treinta y cuatro."
            },
            {
              "who": "fiscal",
              "text": "Esos once minutos todavía permiten que ella haya movido la pieza."
            },
            {
              "who": "ines",
              "text": "(Me falta saber quién la sacó.)"
            },
            {
              "who": "jueza",
              "text": "Incorpore esa posibilidad al testimonio."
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
              "text": "¿Por qué la guardó ayer?"
            },
            {
              "who": "ramiro",
              "text": "Su amiga empezó a sacar fotos a todo."
            },
            {
              "who": "chayo",
              "text": "¿Le molestó la foto?",
              "pos": "defensa"
            },
            {
              "who": "ramiro",
              "text": "¡Me molestó que me moviera la puerta!"
            },
            {
              "who": "jueza",
              "text": "¿La puerta?"
            },
            {
              "who": "ramiro",
              "text": "Si no pongo algo, se cierra sola."
            },
            {
              "who": "ines",
              "text": "¿Y necesitaba dejarla abierta?"
            },
            {
              "who": "ramiro",
              "text": "Para pasar con los papeles."
            },
            {
              "who": "ines",
              "text": "(Me interesa más lo que llevaba cuando salió de la otra puerta.)"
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
            },
            {
              "who": "ines",
              "text": "¿Está seguro?"
            },
            {
              "who": "ramiro",
              "text": "Abogado. Son dos manos. Una carpeta."
            },
            {
              "who": "jueza",
              "text": "La respuesta quedó registrada."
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
              "text": "¿Vio a Lola retirar el contrapeso?"
            },
            {
              "who": "ramiro",
              "text": "No."
            },
            {
              "who": "ines",
              "text": "¿Lo vio ya separado cuando entró?"
            },
            {
              "who": "ramiro",
              "text": "No me acuerdo."
            },
            {
              "who": "ines",
              "text": "¿Entonces su declaración se basa en una posibilidad?"
            },
            {
              "who": "ramiro",
              "text": "¡Usted lleva dos días hablando de posibilidades!"
            },
            {
              "who": "fiscal",
              "text": "Y esta habrá que comprobarla."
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
              "text": "¿Ismael descubrió que las reparaciones no se hicieron?"
            },
            {
              "who": "ramiro",
              "text": "¡Los trabajos se iban a hacer!"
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
              "text": "Las facturas indican que ya se pagaron."
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "ramiro",
              "text": "Él quería hablar con la directiva."
            },
            {
              "who": "ines",
              "text": "¿Qué iba a decirles?"
            },
            {
              "who": "ramiro",
              "text": "No sé."
            },
            {
              "who": "ines",
              "text": "(Lo sabía perfectamente.)"
            }
          ]
        },
        {
          "id": "b",
          "text": "Se levantó y perdió el equilibrio.",
          "press": [
            {
              "who": "ines",
              "text": "¿Dónde estaba usted?"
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
            },
            {
              "who": "ines",
              "text": "Eso no es lo mismo."
            },
            {
              "who": "ramiro",
              "text": "¡Fue todo muy rápido!"
            },
            {
              "who": "jueza",
              "text": "Bien. Continúe con lo que recuerda."
            }
          ]
        },
        {
          "id": "c",
          "text": "Se golpeó contra el contrapeso, aún instalado.",
          "press": [
            {
              "who": "ines",
              "text": "¿El contrapeso estaba unido al soporte?"
            },
            {
              "who": "ramiro",
              "text": "¡Sí! Lo saqué después."
            },
            {
              "who": "ines",
              "text": "¿No al revés?"
            },
            {
              "who": "ramiro",
              "text": "¿Cómo se va a golpear contra algo que no está ahí?"
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "(Esa es precisamente la pregunta.)"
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
              "who": "jueza",
              "text": "¿La parte que se une al soporte?"
            },
            {
              "who": "ines",
              "text": "Exacto."
            },
            {
              "who": "ines",
              "text": "La pericia encuentra tejido de la víctima en la irregularidad de esa cara."
            },
            {
              "who": "ines",
              "text": "Y la forma coincide con la lesión."
            },
            {
              "who": "ramiro",
              "text": "¿Y qué?"
            },
            {
              "who": "ines",
              "text": "Si estaba instalada, esa cara quedaba cubierta."
            },
            {
              "who": "ines",
              "text": "¿Cómo pudo Ismael golpearse contra una superficie cubierta?"
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "jueza",
              "text": "La pieza tenía que estar separada en el momento de la lesión."
            },
            {
              "who": "ines",
              "text": "¡No la retiró después de la caída, como acaba de afirmar!",
              "pose": "point"
            },
            {
              "who": "ramiro",
              "text": "¡...!",
              "mood": "shock",
              "anim": "hit"
            },
            {
              "who": "ramiro",
              "text": "¡Eso no significa que yo lo golpeara!"
            },
            {
              "who": "fiscal",
              "text": "No por sí solo."
            },
            {
              "who": "fiscal",
              "text": "Pero ya sabemos que esa pieza estaba fuera de la cabina antes del regreso de Lola."
            },
            {
              "who": "fiscal",
              "text": "Y sabemos que ella no tuvo acceso posterior a ella."
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "fiscal",
              "text": "¿Tiene otra explicación para la lesión?"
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
              "text": "Pensé que era una herida pequeña."
            },
            {
              "who": "jueza",
              "text": "¿Le preguntó si necesitaba un médico?"
            },
            {
              "who": "ramiro",
              "text": "No."
            },
            {
              "who": "jueza",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "¿Por qué retiró la pieza?"
            },
            {
              "who": "ramiro",
              "text": "Había quedado dañada."
            },
            {
              "who": "ines",
              "text": "¿Y la usó de tope de puerta?"
            },
            {
              "who": "ramiro",
              "text": "..."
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
            },
            {
              "who": "ines",
              "text": "¿Y antes de salir le dijo que preparara una grabación?"
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "ramiro",
              "text": "¡Eso ya lo declaré!"
            },
            {
              "who": "ines",
              "text": "(En realidad, no.)"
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
    },
    "archivo": {
      "who": "ramiro",
      "title": "El archivo de respaldo",
      "music": "interrogatorio",
      "loopHint": [
        {
          "who": "ines",
          "text": "(¿Cuándo se creó el archivo que realmente salió al aire?)"
        }
      ],
      "statements": [
        {
          "id": "a",
          "text": "Ismael tenía previsto utilizar una introducción grabada.",
          "press": [
            {
              "who": "ines",
              "text": "¿Se lo pidió personalmente?"
            },
            {
              "who": "ramiro",
              "text": "Lo habíamos conversado."
            },
            {
              "who": "ines",
              "text": "¿Cuándo?"
            },
            {
              "who": "ramiro",
              "text": "Antes del programa."
            },
            {
              "who": "ines",
              "text": "Ayer dijo que no le respondió cuando fue a verlo."
            },
            {
              "who": "ramiro",
              "text": "¡Antes de eso!"
            }
          ]
        },
        {
          "id": "b",
          "text": "El archivo de respaldo ya estaba preparado cuando entré a la cabina.",
          "press": [
            {
              "who": "ines",
              "text": "¿Ya estaba editado y listo para emitir?"
            },
            {
              "who": "ramiro",
              "text": "Sí."
            },
            {
              "who": "ines",
              "text": "¿Era el archivo que salió al aire?"
            },
            {
              "who": "ramiro",
              "text": "Por supuesto."
            }
          ],
          "contra": "registro",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡El archivo que salió al aire todavía no existía!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "registro"
            },
            {
              "who": "ramiro",
              "text": "¿Cómo que no?",
              "mood": "shock"
            },
            {
              "who": "ines",
              "text": "El registro señala que se exportó a las seis cincuenta y seis."
            },
            {
              "who": "ines",
              "text": "Dos minutos después de que usted saliera de la cabina."
            },
            {
              "who": "jueza",
              "text": "¿Podía ser una copia de otro archivo?"
            },
            {
              "who": "fiscal",
              "text": "El análisis identifica ese archivo como una edición del ensayo. Es el que se emitió."
            },
            {
              "who": "ramiro",
              "text": "¡Eso es lo que hice! Lo edité."
            },
            {
              "who": "ines",
              "text": "Pero acaba de declarar que ya estaba preparado antes de entrar."
            },
            {
              "who": "ramiro",
              "text": "¡Ismael siempre quería que tuviera un respaldo!"
            },
            {
              "who": "fiscal",
              "text": "No le preguntaron por qué existía el ensayo. Le preguntaron cuándo decidió emitirlo."
            },
            {
              "who": "ramiro",
              "text": "..."
            },
            {
              "who": "ramiro",
              "text": "Lo preparé cuando volví al control."
            },
            {
              "who": "jueza",
              "text": "¿Y habló con la víctima después de hacerlo?"
            },
            {
              "who": "ramiro",
              "text": "No."
            },
            {
              "who": "ines",
              "text": "Entonces no puede atribuirle a él esa decisión."
            },
            {
              "who": "ramiro",
              "text": "¡No necesitaba preguntarle cada vez que hacía mi trabajo!"
            },
            {
              "who": "fiscal",
              "text": "Lo que sí sabemos es quién decidió transmitir esa grabación."
            },
            {
              "who": "ines",
              "text": "(Todavía necesito demostrar por qué.)"
            }
          ]
        },
        {
          "id": "c",
          "text": "A las siete abrí la fuente P1, tal como estaba previsto.",
          "press": [
            {
              "who": "ines",
              "text": "¿Fue una operación automática?"
            },
            {
              "who": "ramiro",
              "text": "No. Yo manejo la consola."
            },
            {
              "who": "jueza",
              "text": "¿Y el micrófono?"
            },
            {
              "who": "ramiro",
              "text": "Cerrado hasta que termina la introducción."
            },
            {
              "who": "ines",
              "text": "(P1. No M1.)"
            }
          ]
        },
        {
          "id": "d",
          "text": "No había motivo para hacer nada distinto esa noche.",
          "press": [
            {
              "who": "ines",
              "text": "¿Ni siquiera porque no le respondió?"
            },
            {
              "who": "ramiro",
              "text": "Ismael se enojaba por cualquier cosa."
            },
            {
              "who": "ines",
              "text": "¿Y usted siguió como siempre?"
            },
            {
              "who": "ramiro",
              "text": "A las siete había que transmitir."
            }
          ]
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
          "elianaLola",
          "acuerdoChayo",
          "aniversario",
          "auditor"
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
        "elianaLola": "(La señora Eliana conoce a Lola desde hace años.)",
        "acuerdoChayo": "(Chayo quedó de esperarme en la oficina.)",
        "aniversario": "(Lola me habló de una celebración. Pregúntale por el aniversario.)",
        "auditor": "(Pregúntale a Eliana por don Ismael.)"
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
                  "text": "No sé. Por eso estaba practicando.",
                  "flag": "aniversario"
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
                  "lolaNoche",
                  "aniversario"
                ]
              }
            }
          ],
          "req": {
            "flags": [
              "contacto",
              "auditor"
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
                  "text": "Entiendo.",
                  "flag": "auditor"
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
              "acepta",
              "acuerdoChayo"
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
              "acepta",
              "acuerdoChayo"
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
              "acepta"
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
            },
            {
              "who": "chayo",
              "text": "Anda a buscar la carpeta. Te acompaño a hablar con el detective."
            },
            {
              "who": "ines",
              "text": "Gracias.",
              "flag": "acuerdoChayo"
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
          "facturas",
          "trayecto",
          "registro"
        ],
        "flags": [
          "piezaIdentificada",
          "cafeConfirmado",
          "editor",
          "mama"
        ]
      },
      "hints": {
        "f41": "(Habla con Estuardo en la cabina. Tiene las imágenes completas.)",
        "f54": "(El detective tiene la grabación del pasillo.)",
        "facturas": "(Eliana lleva la correspondencia de la radio.)",
        "piezaIdentificada": "(Compara el video del ensayo y la foto del control. Preséntale la foto al detective.)",
        "trayecto": "(Pide a Estuardo la secuencia completa del regreso de Lola.)",
        "registro": "(En la sala de control está el registro técnico de la emisión.)",
        "cafeConfirmado": "(Eliana recuerda cómo le sirvió el último café.)",
        "editor": "(Busca a Chayo en la oficina.)",
        "mama": "(Visita a Lola. Tiene que saber que su mamá está bien.)"
      },
      "end": [
        {
          "who": "chayo",
          "text": "Te dejé una carpeta con las fotos que me pediste.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Gracias.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "¿Te falta algo?",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Que el informe del contrapeso llegue antes del juicio.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Ya. ¿Comiste?",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "No.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Eliana mandó dos panes.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "¿Y el de Lola?",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Ese se lo llevó su mamá.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Ah.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Ojalá mañana pueda comérselo en su casa.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Sí.",
          "pos": "oficina"
        }
      ],
      "places": {
        "radioRecepcion": {
          "name": "Radio La Boya · recepción",
          "moves": [
            "radioCabina",
            "radioControl",
            "oficina",
            "locutorio"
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
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "chayo",
              "text": "¿Sigue queriendo que hagamos el reportaje?"
            },
            {
              "who": "eliana",
              "text": "Sí."
            },
            {
              "who": "chayo",
              "text": "Ayer me dijo Ramiro que lo del aniversario estaba suspendido."
            },
            {
              "who": "eliana",
              "text": "Ya. Lo decidió él."
            },
            {
              "who": "chayo",
              "text": "¿Y usted qué quiere hacer?"
            },
            {
              "who": "eliana",
              "text": "Abrir la radio. Como todos los días."
            },
            {
              "who": "eliana",
              "text": "El viernes a las siete van a llamar personas que llevan treinta años escuchándonos."
            },
            {
              "who": "eliana",
              "text": "Alguien les tendrá que contestar."
            }
          ],
          "talk": [
            {
              "id": "cafe2",
              "who": "eliana",
              "t": "El último café",
              "lines": [
                {
                  "who": "ines",
                  "text": "Ayer nos habló del café de Ismael."
                },
                {
                  "who": "eliana",
                  "text": "Sí. Se lo pasé por la ventanilla."
                },
                {
                  "who": "ines",
                  "text": "¿Podría recordar la hora?"
                },
                {
                  "who": "eliana",
                  "text": "Ay, mijito. Ya le dije lo del reloj."
                },
                {
                  "who": "chayo",
                  "text": "¿En qué estaba antes de llevárselo?"
                },
                {
                  "who": "eliana",
                  "text": "Revisando las dedicatorias del aniversario."
                },
                {
                  "who": "chayo",
                  "text": "¿Y después?"
                },
                {
                  "who": "eliana",
                  "text": "Me devolvió la taza. Tenía dos cucharadas de azúcar y él quería tres."
                },
                {
                  "who": "ines",
                  "text": "¿Se la devolvió con la mano?"
                },
                {
                  "who": "eliana",
                  "text": "Sí. ¿Cómo quiere que me la devuelva?"
                },
                {
                  "who": "ines",
                  "text": "¿Le vio la cara?"
                },
                {
                  "who": "eliana",
                  "text": "Enterita. Le dije que se le iba a caer un diente."
                },
                {
                  "who": "chayo",
                  "text": "¿Y qué hizo?"
                },
                {
                  "who": "eliana",
                  "text": "Se rió."
                },
                {
                  "who": "eliana",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "Después me fui a la cocina."
                },
                {
                  "who": "ines",
                  "text": "Necesito que veamos esa parte del video con el detective.",
                  "flag": "cafeConfirmado"
                }
              ]
            },
            {
              "id": "fact",
              "who": "eliana",
              "t": "Las cuentas",
              "lines": [
                {
                  "who": "ines",
                  "text": "Ismael estaba revisando gastos de mantenimiento."
                },
                {
                  "who": "eliana",
                  "text": "Sí."
                },
                {
                  "who": "ines",
                  "text": "¿Guardaron copias de las facturas?"
                },
                {
                  "who": "eliana",
                  "text": "En este archivador."
                },
                {
                  "who": "eliana",
                  "text": "¿Para qué las necesita?"
                },
                {
                  "who": "ines",
                  "text": "Quiero saber por qué quería hablar con la directiva."
                },
                {
                  "who": "eliana",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "Ramiro me dijo que las dejara en el archivador."
                },
                {
                  "who": "chayo",
                  "text": "¿Le dijo que no se las mostrara a nadie?"
                },
                {
                  "who": "eliana",
                  "text": "No, no dijo eso."
                },
                {
                  "who": "eliana",
                  "text": "Pero lleva tantos años aquí..."
                },
                {
                  "who": "ines",
                  "text": "No le estoy pidiendo que acuse a nadie."
                },
                {
                  "who": "ines",
                  "text": "Solo necesito saber qué estaba revisando Ismael."
                },
                {
                  "who": "eliana",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "Aquí están los duplicados.",
                  "evidence": "facturas"
                },
                {
                  "who": "chayo",
                  "text": "«Reparación de amplificador»."
                },
                {
                  "who": "eliana",
                  "text": "Ah, ese."
                },
                {
                  "who": "chayo",
                  "text": "¿Lo repararon?"
                },
                {
                  "who": "eliana",
                  "text": "Si estuviera reparado no tendría que darle un golpe cada vez que se corta la música."
                },
                {
                  "who": "ines",
                  "text": "¿Quién debía venir?"
                },
                {
                  "who": "eliana",
                  "text": "Una empresa. No sé quién."
                },
                {
                  "who": "ines",
                  "text": "RC Servicios."
                },
                {
                  "who": "eliana",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "No conozco a nadie de esa empresa."
                }
              ]
            },
            {
              "id": "el_regreso",
              "who": "eliana",
              "t": "El regreso de Lola",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Lola pasó por el control cuando volvió?"
                },
                {
                  "who": "eliana",
                  "text": "Yo estaba en el mesón."
                },
                {
                  "who": "eliana",
                  "text": "La vi entrar con la bolsa del pan."
                },
                {
                  "who": "ines",
                  "text": "¿Y después?"
                },
                {
                  "who": "eliana",
                  "text": "Se fue directo a la cabina."
                },
                {
                  "who": "eliana",
                  "text": "Después salió sin el pan. Me tiró del chaleco."
                },
                {
                  "who": "ines",
                  "text": "¿Recuerda qué dijo?"
                },
                {
                  "who": "eliana",
                  "text": "Nada."
                },
                {
                  "who": "eliana",
                  "text": "Me llevó de la mano."
                },
                {
                  "who": "eliana",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "Por eso me da rabia que digan que inventó lo del cuerpo."
                },
                {
                  "who": "eliana",
                  "text": "No sé qué pasó adentro, pero esa cara no se inventa."
                }
              ]
            }
          ],
          "examine": [
            {
              "id": "reloj2",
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
                  "text": "Sigue marcando las doce."
                },
                {
                  "who": "chayo",
                  "text": "¿No le trajiste una pila?"
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "¡Si funciona!"
                },
                {
                  "who": "ines",
                  "text": "¿Ah, sí?"
                },
                {
                  "who": "eliana",
                  "text": "Dos veces al día."
                }
              ]
            }
          ]
        },
        "radioCabina": {
          "name": "Radio La Boya · cabina",
          "moves": [
            "radioRecepcion",
            "radioControl",
            "oficina",
            "locutorio"
          ],
          "people": [
            {
              "who": "eduardo"
            }
          ],
          "enter": [
            {
              "who": "eduardo",
              "text": "Llegó la revisión del video."
            },
            {
              "who": "eduardo",
              "text": "Le pedí a Eliana que se acercara a identificar lo que aparece."
            },
            {
              "who": "eliana",
              "text": "¿Es muy largo?"
            },
            {
              "who": "eduardo",
              "text": "No. Solo vamos a ver unos minutos."
            },
            {
              "who": "eliana",
              "text": "Ya."
            },
            {
              "who": "eduardo",
              "text": "Valdivia, ¿qué intervalo le interesa?"
            },
            {
              "who": "ines",
              "text": "Entre que Lola salió y Ramiro entró."
            },
            {
              "who": "eduardo",
              "text": "Aquí vamos."
            }
          ],
          "talk": [
            {
              "id": "d_img",
              "who": "eduardo",
              "t": "La ventanilla",
              "lines": [
                {
                  "who": "eduardo",
                  "text": "Dieciocho treinta y cuatro. Sale la muchacha."
                },
                {
                  "who": "ines",
                  "text": "Sí."
                },
                {
                  "who": "eduardo",
                  "text": "Adelanto siete minutos."
                },
                {
                  "who": "eduardo",
                  "text": "Dieciocho cuarenta y uno.",
                  "evidence": "f41"
                },
                {
                  "who": "eliana",
                  "text": "¡Ahí estoy!"
                },
                {
                  "who": "eduardo",
                  "text": "¿A quién le pasa la taza?"
                },
                {
                  "who": "eliana",
                  "text": "A don Ismael."
                },
                {
                  "who": "ines",
                  "text": "¿Puede ver que la recibe?"
                },
                {
                  "who": "eduardo",
                  "text": "Sí, se asoma y la toma."
                },
                {
                  "who": "eliana",
                  "text": "Ahí me está pidiendo la tercera cucharada."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "ines",
                  "text": "¡Estaba vivo después de que Lola salió!"
                },
                {
                  "who": "eduardo",
                  "text": "Voy a incorporar esa secuencia."
                },
                {
                  "who": "eliana",
                  "text": "Mire."
                },
                {
                  "who": "eliana",
                  "text": "La taza está un poquito chueca. Era la que le gustaba a él."
                },
                {
                  "who": "eliana",
                  "text": "..."
                },
                {
                  "who": "eliana",
                  "text": "Le quería regalar una nueva para el aniversario."
                },
                {
                  "who": "chayo",
                  "text": "..."
                },
                {
                  "who": "eduardo",
                  "text": "Le voy a guardar esa imagen, señora."
                },
                {
                  "who": "eliana",
                  "text": "Gracias."
                },
                {
                  "who": "eduardo",
                  "text": "Ahora vea la otra visita."
                },
                {
                  "who": "eduardo",
                  "text": "Dieciocho cincuenta y cuatro. Cifuentes sale con una carpeta y algo más.",
                  "evidence": "f54"
                },
                {
                  "who": "ines",
                  "text": "¿Podemos ampliar eso?"
                },
                {
                  "who": "eduardo",
                  "text": "En el expediente va la imagen original. Puede revisarla."
                }
              ]
            },
            {
              "id": "d_pieza",
              "who": "eduardo",
              "t": "El informe del soporte",
              "lines": [
                {
                  "who": "eduardo",
                  "text": "Llegó la revisión del soporte. No coincide toda la superficie con la lesión."
                },
                {
                  "who": "ines",
                  "text": "¿No es el arma?"
                },
                {
                  "who": "eduardo",
                  "text": "Todavía no podemos decirlo así."
                },
                {
                  "who": "eduardo",
                  "text": "Al soporte le falta una pieza."
                },
                {
                  "who": "chayo",
                  "text": "¿Cuál?"
                },
                {
                  "who": "eduardo",
                  "text": "Un contrapeso. Se encaja en el extremo del brazo."
                },
                {
                  "who": "ines",
                  "text": "¿Estaba cuando encontraron el cuerpo?"
                },
                {
                  "who": "eduardo",
                  "text": "No. Por eso necesitamos el modelo exacto."
                },
                {
                  "who": "ines",
                  "text": "El video de Lola muestra cómo estaba antes."
                },
                {
                  "who": "eduardo",
                  "text": "Sí. Tiene una marca en un costado."
                },
                {
                  "who": "chayo",
                  "text": "..."
                },
                {
                  "who": "ines",
                  "text": "¿Qué?"
                },
                {
                  "who": "chayo",
                  "text": "Nada. Me parece haber visto esa rayita."
                },
                {
                  "who": "eduardo",
                  "text": "Si encuentran una imagen de esa pieza fuera de la cabina, muéstrenmela."
                }
              ]
            },
            {
              "id": "d_tray",
              "who": "eduardo",
              "t": "El resto del video",
              "lines": [
                {
                  "who": "ines",
                  "text": "Necesito saber por dónde regresó Lola."
                },
                {
                  "who": "eduardo",
                  "text": "A las diecinueve cero dos viene desde la calle."
                },
                {
                  "who": "eduardo",
                  "text": "Lleva la bolsa del pan. Pasa de largo frente al control y entra a la cabina."
                },
                {
                  "who": "ines",
                  "text": "¿La cámara toma la puerta del control?"
                },
                {
                  "who": "eduardo",
                  "text": "También. Se ve todo el paso entre las habitaciones."
                },
                {
                  "who": "ines",
                  "text": "¿Y después?"
                },
                {
                  "who": "eduardo",
                  "text": "Sale hacia el mesón. No vuelve a entrar."
                },
                {
                  "who": "eduardo",
                  "text": "Nadie le pasa objetos por la ventanilla entre la salida de Ramiro y el hallazgo."
                },
                {
                  "who": "eduardo",
                  "text": "Le incorporo la secuencia completa.",
                  "evidence": "trayecto"
                },
                {
                  "who": "ines",
                  "text": "Gracias."
                }
              ]
            }
          ],
          "present": {
            "eduardo": {
              "foto": [
                {
                  "who": "chayo",
                  "text": "Esta foto es de ayer. En el control."
                },
                {
                  "who": "eduardo",
                  "text": "¿Ese disco está haciendo de tope?"
                },
                {
                  "who": "chayo",
                  "text": "Sí. Lo levanté para abrir la puerta."
                },
                {
                  "who": "eduardo",
                  "text": "Espere."
                },
                {
                  "who": "eduardo",
                  "text": "Voy a ponerla junto a la del ensayo."
                },
                {
                  "who": "ines",
                  "text": "La raya y la muesca del borde."
                },
                {
                  "who": "eduardo",
                  "text": "Coinciden. No lo habíamos identificado en la primera inspección."
                },
                {
                  "who": "ines",
                  "text": "Hoy ya no está en la puerta."
                },
                {
                  "who": "eduardo",
                  "text": "Ya. Voy a pedir autorización para revisar el control."
                },
                {
                  "who": "chayo",
                  "text": "¿Quiere que vayamos?"
                },
                {
                  "who": "eduardo",
                  "text": "No. Ahora me corresponde a mí.",
                  "flag": "piezaIdentificada"
                },
                {
                  "who": "ines",
                  "text": "(Lo tuvimos delante todo el día de ayer.)"
                }
              ],
              "default": [
                {
                  "who": "eduardo",
                  "text": "Eso no me dice dónde estaba el contrapeso después del crimen."
                }
              ],
              "ensayo": [
                {
                  "who": "eduardo",
                  "text": "Esa es la pieza antes del homicidio."
                },
                {
                  "who": "eduardo",
                  "text": "¿Tiene una imagen del contrapeso después de ese día?"
                }
              ]
            }
          },
          "req": {
            "flags": [
              "cafeConfirmado"
            ]
          }
        },
        "radioControl": {
          "name": "Radio La Boya · control",
          "moves": [
            "radioRecepcion",
            "radioCabina",
            "oficina"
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
              "text": "Ya, pero..."
            },
            {
              "who": null,
              "text": "*La puerta se cierra.*"
            },
            {
              "who": "ines",
              "text": "¡Ah!"
            },
            {
              "who": "chayo",
              "text": "Ayer no se cerraba."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "¿Y el tope?"
            },
            {
              "who": "chayo",
              "text": "Eso."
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
                  "text": "Ayer estaba ahí."
                },
                {
                  "who": "chayo",
                  "text": "Tengo una foto."
                },
                {
                  "who": "ines",
                  "text": "Mostrémosela a Estuardo."
                },
                {
                  "who": "chayo",
                  "text": "Sí. Antes de que desaparezca otra cosa."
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
            },
            {
              "id": "registro",
              "t": "Carpeta de emisión",
              "area": [
                10,
                81,
                180,
                56
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "El detective dejó una copia del registro técnico que solicitamos."
                },
                {
                  "who": "chayo",
                  "text": "¿Qué significan esas siglas?"
                },
                {
                  "who": "ines",
                  "text": "M1 era el micrófono. P1 era el reproductor."
                },
                {
                  "who": "chayo",
                  "text": "De las siete a las siete y tres solo figura P1."
                },
                {
                  "who": "ines",
                  "text": "Y hay una exportación a las seis cincuenta y seis."
                },
                {
                  "who": "chayo",
                  "text": "¿Cuatro minutos antes del programa?"
                },
                {
                  "who": "ines",
                  "text": "Sí. Vamos a llevarnos esta copia.",
                  "evidence": "registro"
                }
              ]
            }
          ],
          "bg": "radioControlDia2"
        },
        "oficina": {
          "name": "Defensoría · oficina",
          "bg": "oficina",
          "moves": [
            "radioRecepcion",
            "radioCabina",
            "locutorio"
          ],
          "people": [
            {
              "who": "chayo"
            }
          ],
          "enter": [
            {
              "who": "chayo",
              "text": "Tengo las fotos del aniversario."
            },
            {
              "who": "ines",
              "text": "¿Terminaste el reportaje?"
            },
            {
              "who": "chayo",
              "text": "Casi. Mi editor me pidió que buscara más sobre las cuentas."
            },
            {
              "who": "ines",
              "text": "Eso ya es parte de la investigación."
            },
            {
              "who": "chayo",
              "text": "Sí."
            },
            {
              "who": "ines",
              "text": "Chayo, no puedo..."
            },
            {
              "who": "chayo",
              "text": "No te estoy pidiendo el expediente."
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
              "text": "Le expliqué que la radio no necesita una nota sobre el homicidio hecha por mí."
            },
            {
              "who": "chayo",
              "text": "Quiero contar cómo funciona. Quiénes siguen ahí."
            },
            {
              "who": "ines",
              "text": "¿Y te dejó?"
            },
            {
              "who": "chayo",
              "text": "Me dio hasta el viernes."
            },
            {
              "who": "ines",
              "text": "Ya."
            },
            {
              "who": "chayo",
              "text": "Así que si mañana salimos temprano, tengo que volver a tomar unas fotos.",
              "flag": "editor"
            },
            {
              "who": "ines",
              "text": "Te acompaño."
            },
            {
              "who": "chayo",
              "text": "¿Para mirar los micrófonos o para salir en el reportaje?"
            },
            {
              "who": "ines",
              "text": "Para ayudarte."
            },
            {
              "who": "chayo",
              "text": "Ya. No vas a salir con lo de Justito."
            },
            {
              "who": "ines",
              "text": "Gracias."
            }
          ],
          "talk": [
            {
              "id": "c_mama",
              "who": "chayo",
              "t": "La mamá de Lola",
              "lines": [
                {
                  "who": "ines",
                  "text": "Hablé con su mamá."
                },
                {
                  "who": "chayo",
                  "text": "¿Cómo está?"
                },
                {
                  "who": "ines",
                  "text": "Preocupada. Me pidió que le dijera a Lola que la máquina de coser sigue en la casa."
                },
                {
                  "who": "chayo",
                  "text": "¿Por qué la máquina?"
                },
                {
                  "who": "ines",
                  "text": "Porque Lola pensaba que la iba a vender."
                },
                {
                  "who": "chayo",
                  "text": "Ah."
                },
                {
                  "who": "chayo",
                  "text": "Díselo antes del juicio."
                },
                {
                  "who": "ines",
                  "text": "Sí."
                }
              ]
            }
          ]
        },
        "locutorio": {
          "name": "Centro de detención",
          "bg": "locutorio",
          "moves": [
            "radioRecepcion",
            "oficina"
          ],
          "people": [
            {
              "who": "lola"
            }
          ],
          "enter": [
            {
              "who": "lola",
              "text": "¿Abogado?"
            },
            {
              "who": "ines",
              "text": "Hablé con tu mamá."
            },
            {
              "who": "lola",
              "text": "¿Sí?"
            },
            {
              "who": "ines",
              "text": "Dice que no vendió nada."
            },
            {
              "who": "lola",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "La máquina sigue en la casa."
            },
            {
              "who": "lola",
              "text": "¡Qué bueno!"
            },
            {
              "who": "lola",
              "text": "Oiga, ¿le puede decir que me perdone por asustarla?"
            },
            {
              "who": "ines",
              "text": "Se lo digo."
            },
            {
              "who": "lola",
              "text": "No, mejor..."
            },
            {
              "who": "lola",
              "text": "Se lo voy a decir yo cuando salga.",
              "flag": "mama"
            }
          ],
          "talk": [
            {
              "id": "l_vuelta",
              "who": "lola",
              "t": "El programa",
              "lines": [
                {
                  "who": "ines",
                  "text": "Cuando llegaste a la radio, ¿qué escuchaste?"
                },
                {
                  "who": "lola",
                  "text": "La voz de don Ismael. Después entró la música."
                },
                {
                  "who": "ines",
                  "text": "¿Desde dónde venía?"
                },
                {
                  "who": "lola",
                  "text": "Del receptor de Eliana."
                },
                {
                  "who": "ines",
                  "text": "¿Y Ramiro?"
                },
                {
                  "who": "lola",
                  "text": "No lo vi hasta que llegó la policía."
                },
                {
                  "who": "lola",
                  "text": "Pensé que estaba haciendo su trabajo."
                },
                {
                  "who": "ines",
                  "text": "Ya."
                }
              ]
            },
            {
              "id": "l_aniv2",
              "who": "lola",
              "t": "El viernes",
              "lines": [
                {
                  "who": "lola",
                  "text": "¿Suspendieron el aniversario?"
                },
                {
                  "who": "ines",
                  "text": "Eliana quiere que se haga."
                },
                {
                  "who": "lola",
                  "text": "Ah."
                },
                {
                  "who": "lola",
                  "text": "¿Y quién va a hablar?"
                },
                {
                  "who": "ines",
                  "text": "Todavía no saben."
                },
                {
                  "who": "lola",
                  "text": "..."
                },
                {
                  "who": "lola",
                  "text": "Don Ismael tenía todo escrito. Yo nunca terminé mi parte."
                },
                {
                  "who": "ines",
                  "text": "¿Qué ibas a decir?"
                },
                {
                  "who": "lola",
                  "text": "Todavía no sabía."
                },
                {
                  "who": "ines",
                  "text": "Ya tendrás tiempo de pensarlo."
                }
              ]
            }
          ]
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
      "who": "chayo",
      "text": "¿Dormiste algo?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Me puse a escuchar programas antiguos de Ismael.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¿Por el caso?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "Justo.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "También por el caso.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¡Abogado!",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Lola. ¿Pudiste hablar con tu mamá?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Sí. Me preguntó si tenía frío.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Ah.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Le dije que no. Igual me mandó un chaleco.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "(Espero que no sea el del doctor.)",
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
      "who": "lola",
      "text": "Ya. Pero el izquierdo está medio malo.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "No me los voy a poner.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Ah, bueno.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Oiga.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Sí?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¿Usted ha escuchado mi aviso de la vaca?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Sí.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Cuando empiece a ponerme nerviosa, acuérdese de eso.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Para qué?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "No sé. A mí me sirve.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "Te esperamos afuera, Lola.",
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
      "text": "La fiscalía está preparada."
    },
    {
      "who": "ines",
      "text": "La defensa también."
    },
    {
      "who": "jueza",
      "text": "Muy bien. Fiscal Penna, su exposición."
    },
    {
      "who": "fiscal",
      "text": "¿Me permite reproducir un fragmento de audio, Su Señoría?"
    },
    {
      "who": "jueza",
      "text": "Adelante."
    },
    {
      "who": null,
      "text": "«Para los que vienen llegando...».",
      "pos": "negro"
    },
    {
      "who": null,
      "text": "*Una tos. Dos golpes.*",
      "pos": "negro"
    },
    {
      "who": null,
      "text": "«...y para los que tienen la suerte de estar llegando a ninguna parte».",
      "pos": "negro"
    },
    {
      "who": "jueza",
      "text": "¿Es una transmisión de radio?"
    },
    {
      "who": "fiscal",
      "text": "Exacto. Radio La Boya."
    },
    {
      "who": "ines",
      "text": "(Esa es la voz de don Ismael.)"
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
      "text": "¿La autopsia confirma que murió después de las siete?"
    },
    {
      "who": "fiscal",
      "text": "El intervalo médico es más amplio. La emisión permite precisarlo."
    },
    {
      "who": "ines",
      "text": "Su Señoría, la defensa quisiera distinguir ambas cosas."
    },
    {
      "who": "jueza",
      "text": "¿A qué se refiere?"
    },
    {
      "who": "ines",
      "text": "La hora de la muerte no está establecida a partir de una observación directa."
    },
    {
      "who": "fiscal",
      "text": "Por eso traje a una persona que lo oyó."
    },
    {
      "who": "jueza",
      "text": "Bien. Escuchemos a la testigo."
    },
    {
      "who": "jueza",
      "text": "Escuchemos a la testigo."
    },
    {
      "who": "eliana",
      "text": "Buenos días. Radio La..."
    },
    {
      "who": "eliana",
      "text": "¡Ay! Perdón."
    },
    {
      "who": "jueza",
      "text": "..."
    },
    {
      "who": "jueza",
      "text": "Su nombre, testigo."
    },
    {
      "who": "eliana",
      "text": "Eliana Riquelme. Recepción."
    },
    {
      "who": "jueza",
      "text": "¿Trabaja allí desde hace mucho?"
    },
    {
      "who": "eliana",
      "text": "Desde el primer día."
    },
    {
      "who": "jueza",
      "text": "¿Treinta años?"
    },
    {
      "who": "eliana",
      "text": "Este viernes."
    },
    {
      "who": "jueza",
      "text": "Bien. Cuéntenos lo que escuchó el lunes."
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
      "who": "ramiro",
      "text": "¿Cuánto se supone que dura esto?"
    },
    {
      "who": "jueza",
      "text": "Depende de su testimonio."
    },
    {
      "who": "ramiro",
      "text": "Tengo reservado un bloque de quince minutos."
    },
    {
      "who": "jueza",
      "text": "Cancele el siguiente."
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "ines",
      "text": "(Por fin alguien lo hace esperar.)"
    },
    {
      "who": "fiscal",
      "text": "Señor Cifuentes, explíquenos por qué se transmitió una grabación."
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
      "who": "lola",
      "text": "¡Pero yo lo dejé vivo!",
      "pos": "defensa"
    },
    {
      "who": "jueza",
      "text": "Señorita Rojas. La escucharemos cuando corresponda."
    },
    {
      "who": "lola",
      "text": "...",
      "pos": "defensa"
    },
    {
      "who": "ines",
      "text": "Su Señoría, la defensa necesita verificar qué pasó después de que Lola saliera."
    },
    {
      "who": "fiscal",
      "text": "Pedí la copia completa del video del pasillo."
    },
    {
      "who": "fiscal",
      "text": "Y también los registros de edición y emisión de la radio."
    },
    {
      "who": "ines",
      "text": "¿Incluye la ventanilla?"
    },
    {
      "who": "fiscal",
      "text": "Eso debemos comprobar."
    },
    {
      "who": "jueza",
      "text": "Bien. La hora de muerte ya no puede darse por establecida a partir de la emisión."
    },
    {
      "who": "jueza",
      "text": "No emitiremos un veredicto sobre una hipótesis que acaba de cambiar."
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
      "who": "ines",
      "text": "Chayo.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¿Mm?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Eliana le llevó un café antes del programa.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "Sí.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Si fue después de las seis treinta y cuatro...",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "Hay que preguntarle.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Vamos.",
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
      "who": "lola",
      "text": "Abogado, mire.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Qué?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Mi mamá me mandó una nota.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Dice que ya planchó mi ropa para cuando vuelva.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Hasta el abrigo amarillo.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Está bien.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Es el que uso para grabar los avisos.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Ya.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "No quiero que se lo vuelva a tener que guardar.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Hoy vamos a hacer todo lo que podamos.",
      "pos": "lobby"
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
          "who": "ines",
          "text": "Según la autopsia, la lesión le habría impedido conversar desde el momento del impacto.",
          "show": "autopsia"
        },
        {
          "who": "ines",
          "text": "Y a las seis cuarenta y uno recibió el café y habló con Eliana."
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
      "who": "jueza",
      "text": "Primero aclaremos el origen del archivo."
    },
    {
      "who": "ramiro",
      "text": "¿Otra vez?"
    },
    {
      "who": "jueza",
      "text": "Ayer dijo que estaba preparado."
    },
    {
      "who": "fiscal",
      "text": "Hoy tenemos el registro técnico."
    },
    {
      "who": "ines",
      "text": "(Ahora sí podemos preguntarle por el archivo que se emitió.)"
    },
    {
      "cmd": "cross",
      "ref": "archivo"
    },
    {
      "who": "fiscal",
      "text": "Pasemos a su visita anterior al programa."
    },
    {
      "who": "fiscal",
      "text": "Usted afirmó que solo fue a dejar unos papeles."
    },
    {
      "who": "ramiro",
      "text": "Es lo que hice."
    },
    {
      "who": "jueza",
      "text": "La fiscalía ha incorporado un objeto que falta en el micrófono."
    },
    {
      "who": "jueza",
      "text": "Explique cómo llegó a la sala de control."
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
      "who": "ramiro",
      "text": "¡Esa pieza la podía tomar cualquiera!"
    },
    {
      "who": "ramiro",
      "text": "Lola entraba al control todo el día."
    },
    {
      "who": "fiscal",
      "text": "Eso abre una posibilidad que conviene examinar."
    },
    {
      "who": "ines",
      "text": "¿Qué posibilidad?"
    },
    {
      "who": "fiscal",
      "text": "Que ella hubiera recogido el contrapeso antes de entrar por segunda vez."
    },
    {
      "who": "ines",
      "text": "..."
    },
    {
      "who": "jueza",
      "text": "¿La defensa dispone de un registro del regreso de la acusada?"
    },
    {
      "cmd": "present",
      "who": "jueza",
      "text": "¿Qué prueba permite comprobar el recorrido de Lola?",
      "prompt": "¿Accedió Lola al contrapeso después de las 18:54?",
      "answer": "trayecto",
      "ok": [
        {
          "who": "ines",
          "text": "¡La secuencia completa del pasillo!",
          "bubble": "tomaya",
          "pose": "papel",
          "show": "trayecto"
        },
        {
          "who": "ines",
          "text": "Viene directamente de la calle. Pasa frente al control sin entrar."
        },
        {
          "who": "ines",
          "text": "Y no recibe ningún objeto por la ventanilla."
        },
        {
          "who": "fiscal",
          "text": "Correcto. Desde que Cifuentes salió, no volvió a ingresar a la cabina."
        },
        {
          "who": "fiscal",
          "text": "La acusada no tuvo acceso posterior a esa pieza."
        },
        {
          "who": "jueza",
          "text": "Entonces no basta con decir que cualquiera podía tomarla."
        },
        {
          "who": "ramiro",
          "text": "..."
        },
        {
          "who": "ramiro",
          "text": "¡Yo nunca dije que Lola la hubiera tomado esa noche!"
        },
        {
          "who": "ines",
          "text": "(Pero quería que lo pensáramos.)"
        }
      ],
      "wrong": [
        {
          "who": "jueza",
          "text": "La pregunta es por dónde pasó la acusada esa noche.",
          "damage": true
        }
      ]
    },
    {
      "who": "fiscal",
      "text": "Tenemos que explicar por qué la pieza salió de la cabina y por qué contiene sangre."
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "ramiro",
      "text": "Está bien. No quería meterme en esto."
    },
    {
      "who": "jueza",
      "text": "Explíquese."
    },
    {
      "who": "ramiro",
      "text": "Ismael se cayó."
    },
    {
      "who": "ines",
      "text": "¿Se cayó?"
    },
    {
      "who": "ramiro",
      "text": "¡Sí! Yo no lo empujé. Fue un accidente."
    },
    {
      "cmd": "cross",
      "ref": "caida"
    },
    {
      "who": "jueza",
      "text": "Recapitulemos. La pericia indica que el contrapeso estaba separado al producirse la lesión."
    },
    {
      "who": "fiscal",
      "text": "Y el testigo se lo llevó antes de que regresara la acusada."
    },
    {
      "who": "fiscal",
      "text": "No podemos aceptar su relato de la caída contra la pieza instalada."
    },
    {
      "who": "ramiro",
      "text": "¡Pudo caerse de otra forma!"
    },
    {
      "who": "fiscal",
      "text": "¿Con la pieza separada?"
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "ines",
      "text": "Su Señoría, además hay algo que el testigo no ha explicado."
    },
    {
      "who": "ines",
      "text": "Preparó el archivo después de salir de la cabina."
    },
    {
      "who": "ines",
      "text": "No vio que la víctima estuviera en condiciones de hablar y no pidió ayuda."
    },
    {
      "who": "jueza",
      "text": "¿Qué relación tiene eso con el homicidio?"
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
          "text": "Ismael estaba vivo a las seis cuarenta y uno."
        },
        {
          "who": "ines",
          "text": "A las seis cincuenta y cuatro usted se llevó la pieza."
        },
        {
          "who": "ines",
          "text": "Lola no volvió a tener acceso a ella."
        },
        {
          "who": "fiscal",
          "text": "Y su relato de la caída contra la pieza instalada es incompatible con la pericia."
        },
        {
          "who": "ines",
          "text": "¡El propósito del archivo era que todos situáramos el crimen después de su visita!"
        }
      ]
    },
    {
      "cmd": "music",
      "track": "persecucion"
    },
    {
      "who": "ines",
      "text": "¡Señor Cifuentes, usted sabía que Ismael no iba a volver a hablar!",
      "bubble": "objecion",
      "pose": "point",
      "anim": "slam"
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "ines",
      "text": "Usted salió de la cabina a las seis cincuenta y cuatro."
    },
    {
      "who": "ines",
      "text": "Dos minutos después preparó el archivo."
    },
    {
      "who": "ines",
      "text": "A las siete, abrió el reproductor."
    },
    {
      "who": "ines",
      "text": "Pero nunca abrió el micrófono."
    },
    {
      "who": "fiscal",
      "text": "Y al escuchar el saludo, la investigación situó el crimen después de su visita."
    },
    {
      "who": "jueza",
      "text": "Señor Cifuentes."
    },
    {
      "who": "jueza",
      "text": "¿Por qué no pidió ayuda cuando el locutor dejó de responder?"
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
      "who": "ramiro",
      "text": "...",
      "music": null,
      "wait": 700
    },
    {
      "who": "ramiro",
      "text": "No tengo nada preparado."
    },
    {
      "who": "ramiro",
      "text": "Ismael me dijo que el martes iba a entregar las facturas."
    },
    {
      "who": "ramiro",
      "text": "Le pedí que me diera hasta enero."
    },
    {
      "who": "ramiro",
      "text": "Había sacado plata de la radio. Pensé que podría devolverla."
    },
    {
      "who": "fiscal",
      "text": "¿Y se negó?"
    },
    {
      "who": "ramiro",
      "text": "Me dijo que había tenido seis meses para hacerlo."
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "ramiro",
      "text": "Discutimos."
    },
    {
      "who": "ramiro",
      "text": "Le pegué.",
      "mood": "down"
    },
    {
      "who": "jueza",
      "text": "..."
    },
    {
      "who": "ramiro",
      "text": "Cuando cayó, le dije: Ismael. Ismael."
    },
    {
      "who": "ramiro",
      "text": "Esperé."
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "ramiro",
      "text": "No me respondió."
    },
    {
      "who": "ines",
      "text": "¿Qué hizo después?"
    },
    {
      "who": "ramiro",
      "text": "Miré el reloj."
    },
    {
      "who": "ramiro",
      "text": "Faltaban seis minutos."
    },
    {
      "who": "ramiro",
      "text": "Yo sabía hacer un programa de radio."
    },
    {
      "who": "ramiro",
      "text": "Eso era lo único que sabía hacer en ese momento."
    },
    {
      "who": "ramiro",
      "text": "Volví al control. Preparé el saludo."
    },
    {
      "who": "fiscal",
      "text": "¿Y el contrapeso?"
    },
    {
      "who": "ramiro",
      "text": "Lo dejé junto a mis cosas."
    },
    {
      "who": "ramiro",
      "text": "Al día siguiente estaba sujetando la puerta."
    },
    {
      "who": "ramiro",
      "text": "Cuando vi que empezaron a preguntar por él... lo guardé."
    },
    {
      "who": "jueza",
      "text": "..."
    },
    {
      "who": "lola",
      "text": "Ramiro.",
      "pos": "defensa"
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "lola",
      "text": "Cuando me llevaban detenida, ¿estabas en el control?",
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
      "pos": "defensa"
    },
    {
      "who": "lola",
      "text": "...",
      "pos": "defensa"
    },
    {
      "who": "lola",
      "text": "El viernes íbamos a hacer juntos el programa.",
      "pos": "defensa"
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "lola",
      "text": "No sé cómo voy a volver a esa cabina.",
      "pos": "defensa"
    },
    {
      "who": "ramiro",
      "text": "Perdón, Lola."
    },
    {
      "who": "lola",
      "text": "...",
      "pos": "defensa"
    },
    {
      "who": "jueza",
      "text": "Señor Cifuentes, no se le está juzgando aquí. Remitiremos su declaración y las pruebas."
    },
    {
      "who": "fiscal",
      "text": "Su Señoría, la evidencia ya no sostiene la acusación contra Dolores Rojas."
    },
    {
      "who": "fiscal",
      "text": "Solicito su absolución."
    },
    {
      "who": "jueza",
      "text": "Así se dispone."
    },
    {
      "who": "jueza",
      "text": "Señorita Rojas."
    },
    {
      "who": "lola",
      "text": "Sí.",
      "pos": "defensa"
    },
    {
      "who": "jueza",
      "text": "Póngase de pie, por favor."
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
      "text": "5 de diciembre · 12:15\nSala de espera",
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
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¡Mis audífonos!",
      "pos": "lobby",
      "mood": "smile"
    },
    {
      "who": "chayo",
      "text": "¿Y qué vas a hacer ahora?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Llamar a mi mamá.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Quieres que te acompañemos?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "No, si está aquí afuera.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Me mandó un mensaje. Trajo almuerzo.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¿Para ti?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Para todos.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Todos?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Dijo que trajo para seis.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¡Me cae bien tu mamá!",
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
      "text": "Mañana entregarán a su clienta sus pertenencias.",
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
      "text": "¡Ahí hay un error! ¡Son cuatro mitades!",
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
      "text": "Gracias por revisar la cámara.",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Era necesario.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Sí, pero...",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "No confunda hacer mi trabajo con hacer el suyo.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¡Fiscal!",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "¿Sí?",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "¿Quiere almorzar con nosotros?",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "No, gracias.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Mi mamá trajo para seis.",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Tengo trabajo.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Ya.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "(Estoy casi seguro de que lo habría aceptado si hubieran traído café.)",
      "pos": "lobby",
      "mood": "think"
    },
    {
      "who": "chayo",
      "text": "Vamos, Justito.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¡Chayo!",
      "pos": "lobby"
    },
    {
      "cmd": "location",
      "text": "6 de diciembre · 18:53\nRadio La Boya",
      "pos": "radioRecepcion"
    },
    {
      "cmd": "music",
      "track": "investigacion"
    },
    {
      "who": "eliana",
      "text": "¡Mijitos!",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "¿Al final harán el programa?",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "Claro. La gente no ha parado de llamar.",
      "pos": "radioRecepcion"
    },
    {
      "who": "ines",
      "text": "¿Y quién va a hablar?",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "La Lolita. Un ratito. Después vamos a poner música.",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "Le traje el diario.",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "¡Ay! ¡Salimos en portada!",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "En la página cinco.",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "Pero salimos.",
      "pos": "radioRecepcion"
    },
    {
      "who": "ines",
      "text": "A ver.",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "No te voy a cobrar por mirarlo.",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "Mire, está la foto de la primera cabina.",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "Y esta es la mía...",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "¿En qué año fue esa?",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "En 2006.",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "...",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "No puede ser.",
      "pos": "radioRecepcion"
    },
    {
      "who": "ines",
      "text": "¿Por qué?",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "Porque me acuerdo de ese chaleco. Todavía lo tengo.",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "Eso no es prueba de que sea otro año.",
      "pos": "radioRecepcion"
    },
    {
      "who": "ines",
      "text": "(Bien. Ya está hablando como Penna.)",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "Espere, Justito.",
      "pos": "radioRecepcion"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "Encontré su foto.",
      "pos": "radioRecepcion"
    },
    {
      "who": "ines",
      "text": "¿La del aniversario?",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "Sí. Ismael la alcanzó a firmar.",
      "pos": "radioRecepcion"
    },
    {
      "who": null,
      "text": "«Para Justito, que nunca llama para saludar. Espero que el viernes nos conozcamos. Ismael».",
      "pos": "radioRecepcion"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "¿La quiere?",
      "pos": "radioRecepcion"
    },
    {
      "who": "ines",
      "text": "Sí. Muchas gracias.",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "...",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "¿Quieres que te saque una con ella?",
      "pos": "radioRecepcion"
    },
    {
      "who": "ines",
      "text": "Ahora no.",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "Ya.",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "¡Lolita! ¡Faltan cinco minutos!",
      "pos": "radioRecepcion"
    },
    {
      "who": "lola",
      "text": "¡Voy!",
      "pos": "radioRecepcion"
    },
    {
      "who": "lola",
      "text": "¡Abogado!",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¿Vas a hacer el programa?",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Una parte. La señora Eliana va a presentar las canciones.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "Ah.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Y don Eduardo quedó de pasar después a buscar su foto.",
      "pos": "radioCabina"
    },
    {
      "who": "chayo",
      "text": "¿La de su credencial?",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "No. El dibujo de la silla.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Lo queremos poner en el diario mural.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¿Él sabe?",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Sí. Dijo que ahora sí parecía una silla.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "(Tendré que pasar a verla.)",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Oiga.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¿Qué?",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Don Ismael quería que usted viniera.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¿Se puede sentar ahí?",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¿Frente al micrófono?",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Sí.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "No sé hablar por radio.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Yo tampoco.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Ya. Entonces nos ayudamos.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "(Eso no es un argumento tranquilizador.)",
      "pos": "radioCabina"
    },
    {
      "cmd": "music",
      "track": null
    },
    {
      "who": null,
      "text": "*Se enciende el letrero AL AIRE.*",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Buenas noches, Valparaíso.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Soy Dolores Rojas. Pero me dicen Lola.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "...",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Hoy nos falta una persona.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Así que, por esta noche, les voy a hacer compañía yo.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Y...",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¡Tengo a un invitado!",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Salude, por favor.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "Buenas noches.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¿Quiere presentarse?",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "Soy...",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¡Hay una llamada!",
      "pos": "radioCabina"
    },
    {
      "who": null,
      "text": "«¿Está ahí Justito?».",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "radioCabina"
    },
    {
      "who": null,
      "text": "«¡Dígale que la lucha libre es falsa!».",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¡¿Usted otra vez?!",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¡Ahí está! ¡Si yo les decía que eran amigos!",
      "pos": "radioCabina",
      "mood": "happy"
    },
    {
      "who": "ines",
      "text": "¡NO SOMOS AMIGOS!",
      "pos": "radioCabina"
    },
    {
      "who": "chayo",
      "text": "...",
      "pos": "radioCabina",
      "sfx": "foto"
    },
    {
      "who": null,
      "text": "Radio La Boya. Treinta años al aire.",
      "pos": "negro"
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
