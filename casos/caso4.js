/* ACTA CERO: En el aire. Revisión editorial 2. Arte provisional. Mismo motor y grafo deductivo. */
ACTA.registerCase("caso4", {
  "titulo": "En el aire · experimental",
  "numero": 4,
  "guardado": 2,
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
      "start": "locutorio",
      "fecha": "3 de diciembre",
      "hora": 605,
      "paso": 25,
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
          "lolaTrabajo",
          "lolaNoche",
          "cafe",
          "ramiroPrograma"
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
        "ramiroPrograma": "(Pregunta al productor por el programa.)"
      },
      "end": [
        {
          "who": "ines",
          "text": "(Mañana será el juicio.)",
          "pos": "negro"
        },
        {
          "who": "ines",
          "text": "(Ojalá no me toque explicar el aviso de la vaca.)",
          "pos": "negro"
        }
      ],
      "places": {
        "locutorio": {
          "name": "Centro de detención",
          "moves": [
            "radioRecepcion"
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
              "who": "lola",
              "text": "¿Trajo una bolsa?",
              "name": "???"
            },
            {
              "who": "ines",
              "text": "Traje una carpeta."
            },
            {
              "who": "lola",
              "text": "Ah. ¿Y dónde guardó el pan?"
            },
            {
              "who": "ines",
              "text": "Soy el abogado."
            },
            {
              "who": "lola",
              "text": "¡Ah! Lola Rojas. Perdón, llevo desde anoche esperando que alguien me traiga desayuno."
            },
            {
              "who": "chayo",
              "text": "¿Té o café?"
            },
            {
              "who": "lola",
              "text": "Té."
            },
            {
              "who": "ines",
              "text": "¡Chayo!"
            },
            {
              "who": "chayo",
              "text": "Ya, ya. Después."
            }
          ],
          "talk": [
            {
              "id": "lola_tr",
              "who": "lola",
              "t": "Tu trabajo",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Qué haces en la radio?"
                },
                {
                  "who": "lola",
                  "text": "¿Ha escuchado el aviso de la carnicería El Novillo?"
                },
                {
                  "who": "ines",
                  "text": "No."
                },
                {
                  "who": "lola",
                  "text": "¿El de la vaca que canta?"
                },
                {
                  "who": "chayo",
                  "text": "¡Ese! ¿La vaca eres tú?"
                },
                {
                  "who": "lola",
                  "text": "La vaca y el novillo."
                },
                {
                  "who": "ines",
                  "text": "(¿No se supone que venden carne?)"
                },
                {
                  "who": "lola",
                  "text": "Don Ismael quería hacerme una demostración para otra radio."
                },
                {
                  "who": "ines",
                  "text": "¿Te iba a despedir?"
                },
                {
                  "who": "lola",
                  "text": "No. Me debía tres meses de sueldo. Dijo que en otra parte me iba a ir mejor.",
                  "flag": "lolaTrabajo"
                },
                {
                  "who": "lola",
                  "text": "Pero si me voy, ¿quién le hace la vaca?"
                }
              ]
            },
            {
              "id": "lola_no",
              "who": "lola",
              "t": "La noche del crimen",
              "lines": [
                {
                  "who": "lola",
                  "text": "Ensayamos hasta eso de las seis y media. Salí a comprar pan."
                },
                {
                  "who": "ines",
                  "text": "¿Volviste a escuchar a Ismael?"
                },
                {
                  "who": "lola",
                  "text": "Sí. Al volver estaba saludando por la radio."
                },
                {
                  "who": "lola",
                  "text": "Entré a la cabina. Dejé el pan sobre la mesa.",
                  "mood": "normal"
                },
                {
                  "who": "lola",
                  "text": "...Después lo vi en el suelo.",
                  "mood": "down",
                  "music": null
                },
                {
                  "who": "chayo",
                  "text": "¿Llamaste a alguien?"
                },
                {
                  "who": "lola",
                  "text": "A la señora Eliana. Ni siquiera le dije qué pasaba. La agarré del chaleco."
                },
                {
                  "who": "ines",
                  "text": "¿Y el programa?"
                },
                {
                  "who": "lola",
                  "text": "Seguía sonando afuera. Adentro no se oía nada.",
                  "flag": "lolaNoche"
                },
                {
                  "who": "ines",
                  "text": "¿Hay alguna grabación de lo que hicieron antes?"
                },
                {
                  "who": "lola",
                  "text": "Mi video. Lo tiene la policía. No alcancé a terminarlo."
                }
              ]
            }
          ]
        },
        "radioRecepcion": {
          "name": "Radio La Boya · recepción",
          "moves": [
            "locutorio",
            "radioControl",
            "radioCabina"
          ],
          "people": [
            {
              "who": "eliana"
            }
          ],
          "enter": [
            {
              "who": "eliana",
              "text": "¿Un saludo? Dícteme el nombre.",
              "name": "???"
            },
            {
              "who": "ines",
              "text": "Justo Valdivia, defensor."
            },
            {
              "who": "eliana",
              "text": "¿Y a quién le mandamos saludos, don Justo?"
            },
            {
              "who": "ines",
              "text": "¡No, venimos por Lola!"
            },
            {
              "who": "eliana",
              "text": "Ah. Perdone. Costumbre."
            },
            {
              "who": "chayo",
              "text": "¿Le puedo sacar una foto a la recepción?"
            },
            {
              "who": "eliana",
              "text": "¿Usted es fotógrafa?"
            },
            {
              "who": "chayo",
              "text": "Sí."
            },
            {
              "who": "eliana",
              "text": "Póngame aquí un número. Necesito renovar el carné."
            },
            {
              "who": "ines",
              "text": "(Ya consiguió una clienta y yo ni siquiera he abierto la carpeta.)",
              "mood": "think"
            }
          ],
          "talk": [
            {
              "id": "el_cafe",
              "who": "eliana",
              "t": "La noche anterior",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Cuándo habló por última vez con Ismael?"
                },
                {
                  "who": "eliana",
                  "text": "Cuando le llevé el café, antes de las siete. Se lo paso por la ventanilla."
                },
                {
                  "who": "ines",
                  "text": "¿A qué hora exactamente?"
                },
                {
                  "who": "eliana",
                  "text": "Mire ese reloj. Lleva una semana en las doce.",
                  "mood": "normal"
                },
                {
                  "who": "ines",
                  "text": "Ah."
                },
                {
                  "who": "eliana",
                  "text": "Me pidió otra cucharada de azúcar. Después empezó el programa y le dije buenas noches.",
                  "flag": "cafe"
                },
                {
                  "who": "chayo",
                  "text": "¿Desde aquí?"
                },
                {
                  "who": "eliana",
                  "text": "A la radio. Él nunca me oye, pero yo se las doy igual."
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
                  "text": "¿Cómo es el productor?"
                },
                {
                  "who": "eliana",
                  "text": "Con Ramiro no hay que contarle un chiste antes de las noticias."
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
                  "who": "ines",
                  "text": "(Ya sé a quién no invitar a almorzar.)",
                  "mood": "think"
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
                  "text": "Justo, son las once y cuarenta."
                },
                {
                  "who": "ines",
                  "text": "Mi estómago le cree al reloj grande."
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
                  "text": "Sí. Por ahí le pasamos el café a don Ismael."
                },
                {
                  "who": "ines",
                  "text": "¿Y los avisos?"
                },
                {
                  "who": "eliana",
                  "text": "También. Lo que no pasa por ahí son los locutores."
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
                  "text": "Debe ser raro escuchar su propia radio todo el día."
                },
                {
                  "who": "eliana",
                  "text": "Cuando llego a la casa la prendo de nuevo."
                },
                {
                  "who": "chayo",
                  "text": "¿Y no se aburre?"
                },
                {
                  "who": "eliana",
                  "text": "En mi casa puedo cambiar de emisora."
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
              "text": "...Y cortamos.",
              "name": "???"
            },
            {
              "who": "ines",
              "text": "Buenas tardes."
            },
            {
              "who": "ramiro",
              "text": "¿Eso era todo?"
            },
            {
              "who": "ines",
              "text": "No, soy el abogado de Lola."
            },
            {
              "who": "ramiro",
              "text": "Entonces no me diga buenas tardes y después se quede callado. Siga."
            },
            {
              "who": "chayo",
              "text": "¿Le puedo sacar una foto?"
            },
            {
              "who": "ramiro",
              "text": "Mientras habla él. Así hacemos las dos cosas."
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
                  "text": "¿Estaba transmitiendo Ismael en directo a las siete?"
                },
                {
                  "who": "ramiro",
                  "text": "Por supuesto. Yo estaba a cargo."
                },
                {
                  "who": "ines",
                  "text": "¿Lo vio hablar?"
                },
                {
                  "who": "ramiro",
                  "text": "Abogado, ¿usted mira la radio cuando la escucha?"
                },
                {
                  "who": "ines",
                  "text": "No, pero aquí mismo hay una ventana."
                },
                {
                  "who": "ramiro",
                  "text": "Para eso tengo audífonos."
                },
                {
                  "who": "ines",
                  "text": "Entonces lo escuchó. No lo vio."
                },
                {
                  "who": "ramiro",
                  "text": "¿Eso era una pregunta?",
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
                  "text": "Si le pago a Lola, ¿con qué pago la luz?"
                },
                {
                  "who": "chayo",
                  "text": "¿Y qué dice Ismael?"
                },
                {
                  "who": "ramiro",
                  "text": "Dijo que quería revisar las facturas de mantenimiento."
                },
                {
                  "who": "ines",
                  "text": "¿De quién dependen esos gastos?"
                },
                {
                  "who": "ramiro",
                  "text": "De los dos. Era una radio chica, no un ministerio."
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
                  "text": "¿M1? ¿P1?"
                },
                {
                  "who": "ramiro",
                  "text": "Micrófono y reproductor."
                },
                {
                  "who": "ines",
                  "text": "Ah. ¿Y los dos se pueden transmitir?"
                },
                {
                  "who": "ramiro",
                  "text": "Sí."
                },
                {
                  "who": "chayo",
                  "text": "¿Y ese botón rojo?"
                },
                {
                  "who": "ramiro",
                  "text": "No.",
                  "evidence": "consola"
                },
                {
                  "who": "chayo",
                  "text": "Ni siquiera lo he tocado."
                },
                {
                  "who": "ramiro",
                  "text": "Por eso."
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
                  "text": "¿Me abre la puerta un poco más?"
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
                  "text": "Déjelo ahí, por favor."
                },
                {
                  "who": "chayo",
                  "text": "Tiene hasta una rayita pintada."
                },
                {
                  "who": "ramiro",
                  "text": "Sí, sí. ¿La foto?"
                },
                {
                  "who": "chayo",
                  "text": "Listo.",
                  "sfx": "foto",
                  "evidence": "foto"
                },
                {
                  "who": "ines",
                  "text": "(No le voy a preguntar cuánto pesa. Va a cronometrar la respuesta.)"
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
              "text": "¡Alto! ¿Quién autorizó...?"
            },
            {
              "who": "ines",
              "text": "Defensor. Aquí está mi credencial."
            },
            {
              "who": "eduardo",
              "text": "Ah, Valdivia. Adelante. Pero camine por donde le digo."
            },
            {
              "who": "chayo",
              "text": "¿Puedo sacar fotos?"
            },
            {
              "who": "eduardo",
              "text": "De la sala, sí. De mi cuaderno, no."
            },
            {
              "who": "ines",
              "text": "¿Qué tiene ahí?"
            },
            {
              "who": "eduardo",
              "text": "Un dibujo de cómo estaba la silla. Dibujar no se me da."
            }
          ],
          "talk": [
            {
              "id": "d_carp",
              "who": "eduardo",
              "t": "Carpeta de investigación",
              "lines": [
                {
                  "who": "eduardo",
                  "text": "La autopsia nos deja entre las seis y media y las siete y diez.",
                  "evidence": "autopsia"
                },
                {
                  "who": "ines",
                  "text": "Cuarenta minutos."
                },
                {
                  "who": "eduardo",
                  "text": "Por eso pedimos los ingresos al recinto. Está todo aquí.",
                  "evidence": "accesos"
                },
                {
                  "who": "ines",
                  "text": "¿Y el video entero?"
                },
                {
                  "who": "eduardo",
                  "text": "Solicitado. Esto es el informe de entradas y salidas."
                },
                {
                  "who": "eduardo",
                  "text": "También tenemos la demostración de la acusada.",
                  "evidence": "ensayo"
                },
                {
                  "who": null,
                  "text": "En el video Ismael tose. Suenan dos golpes. Lola: «¡Pucha, se me cayó!»."
                },
                {
                  "who": "chayo",
                  "text": "¿Ese era el aviso de la vaca?"
                },
                {
                  "who": "ines",
                  "text": "Eso no era una vaca."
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
                  "who": "eduardo",
                  "text": "Encontramos sangre en el soporte. Huellas de Lola y del productor.",
                  "evidence": "escena"
                },
                {
                  "who": "ines",
                  "text": "¿Y por qué detuvieron a Lola y no a él?"
                },
                {
                  "who": "eduardo",
                  "text": "A él lo oyeron en el control. A Ismael, en la radio. Ella entró después."
                },
                {
                  "who": "ines",
                  "text": "Ya. La hora es lo que los separa."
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
                  "who": "ines",
                  "text": "«Para el mejor locutor»."
                },
                {
                  "who": "eduardo",
                  "text": "Hay una caja llena en recepción."
                },
                {
                  "who": "chayo",
                  "text": "¿Cuánto cuesta?"
                },
                {
                  "who": "eduardo",
                  "text": "Dos lucas."
                },
                {
                  "who": "chayo",
                  "text": "Me llevo dos. Para mi mamá y para el mejor locutor que conozco."
                },
                {
                  "who": "ines",
                  "text": "¿Conoces a otro?"
                },
                {
                  "who": "chayo",
                  "text": "No. Por eso dos para mi mamá."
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
      "text": "3 de diciembre · 09:12\nDefensoría Penal Pública",
      "pos": "oficina"
    },
    {
      "cmd": "music",
      "track": "investigacion"
    },
    {
      "who": "ines",
      "text": "¿Aló?",
      "pos": "oficina"
    },
    {
      "who": "lola",
      "text": "¡Meeee!",
      "phone": true,
      "name": "???",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Aló?",
      "pos": "oficina"
    },
    {
      "who": "lola",
      "text": "¡Meeee!",
      "phone": true,
      "name": "???",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "(Debe ser la misma persona.)",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Quién es?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Una oveja.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Pásamela.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Aló?",
      "pos": "oficina"
    },
    {
      "who": "lola",
      "text": "¿El abogado Valdivia?",
      "phone": true,
      "name": "???",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Sí. Un segundo.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¡Ah! ¿Habla?",
      "pos": "oficina"
    },
    {
      "who": "lola",
      "text": "Soy Lola Rojas. Disculpe, estaba probando un sonido.",
      "phone": true,
      "pos": "oficina"
    },
    {
      "who": "lola",
      "text": "Estoy detenida. ¿Puede venir?",
      "phone": true,
      "music": null,
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Sí. Voy para allá.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Qué pasó?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Encontraron muerto al locutor de Radio La Boya.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Don Ismael? Mi mamá lo escucha todos los lunes.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Vamos.",
      "pos": "oficina"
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
