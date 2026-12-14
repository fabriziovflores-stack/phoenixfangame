/* ACTA CERO: En el aire. Caso 4 experimental. Arte provisional SVG. No modifica el motor. */
ACTA.registerCase("caso4", {
  "titulo": "En el aire · experimental",
  "numero": 4,
  "guardado": 1,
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
        "text": "¿En qué punto, abogado?"
      },
      {
        "who": "fiscal",
        "text": "La defensa debe precisar qué hecho contradice."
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
        "text": "La estoy mirando. No contradice al testigo.",
        "damage": true
      },
      {
        "who": "ines",
        "text": "(Tengo que comparar lo que dijo con la prueba.)",
        "mood": "sweat"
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
          "text": "(La tos. ¿En qué otra grabación la escuchamos?)",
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
              "text": "¿No salió?"
            },
            {
              "who": "eliana",
              "text": "Solo para preparar café."
            }
          ]
        },
        {
          "id": "b",
          "text": "A las siete comenzó el programa de don Ismael.",
          "press": [
            {
              "who": "ines",
              "text": "¿Cómo sabe la hora?"
            },
            {
              "who": "eliana",
              "text": "Por el aviso de la carnicería. Termina justo a las siete."
            }
          ]
        },
        {
          "id": "c",
          "text": "Reconocí su saludo. Lo hacía todos los lunes.",
          "press": [
            {
              "who": "ines",
              "text": "¿Siempre el mismo?"
            },
            {
              "who": "eliana",
              "text": "Hasta cuando estaba de vacaciones."
            }
          ]
        },
        {
          "id": "d",
          "text": "Lo escuché en directo. Hasta lo oí toser.",
          "press": [
            {
              "who": "ines",
              "text": "¿Desde dónde?"
            },
            {
              "who": "eliana",
              "text": "Desde la radio del mesón. No estaba mirando la cabina."
            }
          ],
          "contra": "ensayo",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Esa tos no ocurrió a las siete!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "ensayo"
            },
            {
              "who": "ines",
              "text": "Escuchemos ambos registros."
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
              "text": "Le dije que esa parte no.",
              "pos": "defensa",
              "mood": "sweat"
            },
            {
              "who": "ines",
              "text": "¡Perdón!"
            },
            {
              "who": "jueza",
              "text": "Los sonidos son idénticos."
            },
            {
              "who": "ines",
              "text": "El saludo de las siete era una grabación."
            },
            {
              "who": "eliana",
              "text": "Pero yo le dije buenas noches."
            },
            {
              "who": "eliana",
              "text": "Ya. Entendí.",
              "mood": "down"
            },
            {
              "who": "fiscal",
              "text": "Una grabación no demuestra que el locutor estuviera muerto.",
              "bubble": "objecion",
              "pose": "point"
            },
            {
              "who": "fiscal",
              "text": "Pudo estar vivo dentro de la cabina."
            }
          ]
        },
        {
          "id": "e",
          "text": "Poco después Lola entró y encontró el cuerpo.",
          "press": [
            {
              "who": "ines",
              "text": "¿Llevaba algo?"
            },
            {
              "who": "eliana",
              "text": "Una bolsa de pan. Salió sin ella."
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
              "text": "¿Y por qué no lo dijo ayer?"
            },
            {
              "who": "ramiro",
              "text": "Hablábamos del programa, no de sus primeros treinta segundos."
            }
          ]
        },
        {
          "id": "b",
          "text": "Entré para dejarle unas facturas.",
          "press": [
            {
              "who": "ines",
              "text": "¿De qué?"
            },
            {
              "who": "ramiro",
              "text": "Mantenimiento."
            }
          ]
        },
        {
          "id": "c",
          "text": "Estaba de espaldas. No me respondió.",
          "press": [
            {
              "who": "ines",
              "text": "¿Le vio la cara?"
            },
            {
              "who": "ramiro",
              "text": "No."
            },
            {
              "who": "ines",
              "text": "¿Se movió?"
            },
            {
              "who": "ramiro",
              "text": "No que yo recuerde."
            },
            {
              "who": "jueza",
              "text": "¿Puede afirmar que estaba vivo cuando salió?"
            },
            {
              "who": "ramiro",
              "text": "...No, Su Señoría."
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
              "text": "¿Usted personalmente?"
            },
            {
              "who": "ramiro",
              "text": "Sí."
            }
          ]
        },
        {
          "id": "e",
          "text": "Pensé que hablaría al terminar la cortina.",
          "press": [
            {
              "who": "ines",
              "text": "¿Y cuando no habló?"
            },
            {
              "who": "ramiro",
              "text": "Puse música."
            }
          ]
        }
      ],
      "loopHint": [
        {
          "who": "ines",
          "text": "(No dice que lo viera vivo. Pregunta por lo que observó.)"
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
              "text": "¿De RC Servicios?"
            },
            {
              "who": "ramiro",
              "text": "Sí."
            },
            {
              "who": "fiscal",
              "text": "La empresa está vinculada al testigo."
            }
          ]
        },
        {
          "id": "b",
          "text": "No toqué el micrófono ni sus accesorios.",
          "press": [
            {
              "who": "ines",
              "text": "¿Ni para acomodarlos?"
            },
            {
              "who": "ramiro",
              "text": "Ismael era quisquilloso con sus cosas."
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
              "text": "¡El lunes a las 18:23 seguía en la cabina!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "ensayo"
            },
            {
              "who": "ramiro",
              "text": "Hay más de un soporte."
            },
            {
              "who": "fiscal",
              "text": "La pericia identifica la misma pieza. La muesca y la marca coinciden."
            },
            {
              "who": "ramiro",
              "text": "Me habré confundido de día."
            },
            {
              "who": "jueza",
              "text": "Corrija su declaración."
            },
            {
              "who": "ramiro",
              "text": "Pudo retirarla Lola después del ensayo."
            },
            {
              "who": "fiscal",
              "text": "Durante esos once minutos la acusada pudo moverla."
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
              "text": "Me estaban haciendo preguntas."
            }
          ]
        },
        {
          "id": "e",
          "text": "Cuando salí, solo llevaba mi carpeta.",
          "press": [
            {
              "who": "ines",
              "text": "¿Solo la carpeta?"
            },
            {
              "who": "ramiro",
              "text": "Solo eso."
            }
          ],
          "contra": "f54",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Miremos la imagen de su salida!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "f54"
            },
            {
              "who": "jueza",
              "text": "Señale qué contradice al testigo."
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
              "text": "¿La vio hacerlo?"
            },
            {
              "who": "ramiro",
              "text": "No. Es una posibilidad."
            }
          ],
          "hidden": true
        }
      ],
      "loopHint": [
        {
          "who": "ines",
          "text": "(Primero necesito demostrar dónde estaba la pieza el lunes.)"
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
              "text": "¿Descubrió algo de la empresa?"
            },
            {
              "who": "ramiro",
              "text": "¡Los trabajos se iban a hacer!"
            },
            {
              "who": "fiscal",
              "text": "Todavía no le preguntaron si se hicieron."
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
            }
          ]
        },
        {
          "id": "c",
          "text": "Se golpeó contra el contrapeso, aún instalado.",
          "press": [
            {
              "who": "ines",
              "text": "¿Seguía instalado?"
            },
            {
              "who": "ramiro",
              "text": "¡Absolutamente!"
            }
          ],
          "contra": "pericia",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Esa superficie no estaba expuesta!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "pericia"
            },
            {
              "who": "ines",
              "text": "El informe identifica la cara de unión como la que produjo la lesión."
            },
            {
              "who": "ines",
              "text": "Esa cara queda cubierta cuando la pieza está instalada."
            },
            {
              "who": "ramiro",
              "text": "¡No!"
            },
            {
              "who": "ines",
              "text": "¡La pieza ya estaba separada cuando se produjo la lesión!"
            },
            {
              "who": "ramiro",
              "text": "¡Eso no demuestra que yo lo golpeara!"
            },
            {
              "who": "fiscal",
              "text": "Por sí solo, no. Pero sí desmonta su explicación."
            }
          ]
        },
        {
          "id": "d",
          "text": "Lo ayudé a levantarse y retiré la pieza después.",
          "press": [
            {
              "who": "ines",
              "text": "¿Por qué no pidió ayuda?"
            },
            {
              "who": "ramiro",
              "text": "Pensé que era una herida pequeña."
            }
          ]
        },
        {
          "id": "e",
          "text": "Cuando salí, Ismael estaba consciente.",
          "press": [
            {
              "who": "ines",
              "text": "¿Le dijo algo?"
            },
            {
              "who": "ramiro",
              "text": "Que lo dejara tranquilo."
            }
          ]
        }
      ],
      "loopHint": [
        {
          "who": "ines",
          "text": "(Compara la superficie indicada por la pericia con la versión del testigo.)"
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
          "text": "(Mañana tendré que explicar una voz que no debería haber sonado.)",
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
              "text": "¿Abogado Valdivia? Dígame Lola.",
              "name": "???"
            },
            {
              "who": "ines",
              "text": "¿La de la cabra?"
            },
            {
              "who": "lola",
              "text": "¡Ah! ¿Se escuchó bien?"
            },
            {
              "who": "ines",
              "text": "Demasiado bien."
            }
          ],
          "talk": [
            {
              "id": "lola_tr",
              "who": "lola",
              "t": "Tu trabajo",
              "lines": [
                {
                  "who": "lola",
                  "text": "Hago todo lo que suena y no habla. Caballos, lluvia, lo que pidan."
                },
                {
                  "who": "chayo",
                  "text": "¿Y lo haces a mano?"
                },
                {
                  "who": "lola",
                  "text": "Sí. Don Ismael decía que tenía más gracia."
                },
                {
                  "who": "ines",
                  "text": "¿Te pagan por eso?"
                },
                {
                  "who": "lola",
                  "text": "En teoría. Hace tres meses que no.",
                  "flag": "lolaTrabajo"
                },
                {
                  "who": "lola",
                  "text": "Me ayudó a grabar una demostración para otra radio. Pero no me quería ir."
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
                  "text": "Ensayamos. Salí a comprar pan a las seis y media."
                },
                {
                  "who": "lola",
                  "text": "Cuando volví, el programa ya había empezado."
                },
                {
                  "who": "lola",
                  "text": "Abrí la puerta. Don Ismael estaba en el suelo.",
                  "mood": "down"
                },
                {
                  "who": "lola",
                  "text": "Afuera seguía hablando por la radio."
                },
                {
                  "who": "ines",
                  "text": "¿Y dentro?"
                },
                {
                  "who": "lola",
                  "text": "Nada.",
                  "flag": "lolaNoche"
                },
                {
                  "who": "lola",
                  "text": "La policía tiene el video del ensayo. Hay una parte que me quedó mal."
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
              "text": "¡Radio La Boya, buenas noches!",
              "name": "???"
            },
            {
              "who": "ines",
              "text": "Buenas tardes."
            },
            {
              "who": "eliana",
              "text": "¡Otra vez!"
            },
            {
              "who": "chayo",
              "text": "Buenas. Soy fotógrafa."
            },
            {
              "who": "eliana",
              "text": "¿Me puede sacar una para el carné? Después, después."
            }
          ],
          "talk": [
            {
              "id": "el_cafe",
              "who": "eliana",
              "t": "La noche anterior",
              "lines": [
                {
                  "who": "eliana",
                  "text": "Le llevé café a Ismael antes de las siete. Por la ventanilla."
                },
                {
                  "who": "ines",
                  "text": "¿A qué hora?"
                },
                {
                  "who": "eliana",
                  "text": "No me acuerdo. El reloj grande lleva una semana parado."
                },
                {
                  "who": "eliana",
                  "text": "Me pidió más azúcar. A las siete lo saludé por la radio.",
                  "flag": "cafe"
                },
                {
                  "who": "ines",
                  "text": "¿A la radio?"
                },
                {
                  "who": "eliana",
                  "text": "¿Nunca le ha hablado al televisor?"
                }
              ]
            },
            {
              "id": "el_prod",
              "who": "eliana",
              "t": "Ramiro",
              "lines": [
                {
                  "who": "eliana",
                  "text": "Es bueno para su pega. Pero le sobra reloj."
                },
                {
                  "who": "eliana",
                  "text": "El otro día me cronometró el cumpleaños."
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
                  "text": "¿Cuál tiene la hora correcta?"
                },
                {
                  "who": "eliana",
                  "text": "El de la cocina."
                },
                {
                  "who": "ines",
                  "text": "¿Y ese?"
                },
                {
                  "who": "eliana",
                  "text": "Es para saber cuánto se atrasó."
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
                  "text": "¿Para qué es la ventanilla?"
                },
                {
                  "who": "eliana",
                  "text": "Para pasarle café al locutor sin abrir la puerta."
                },
                {
                  "who": "ines",
                  "text": "¿Y cabe una persona?"
                },
                {
                  "who": "eliana",
                  "text": "Del porte de una taza, quizás."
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
                  "who": "chayo",
                  "text": "¿Escucha su propia radio?"
                },
                {
                  "who": "eliana",
                  "text": "Si se corta la música, alguien tiene que avisar."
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
              "text": "Treinta. Perfecto.",
              "name": "???"
            },
            {
              "who": "ines",
              "text": "¿Señor Cifuentes?"
            },
            {
              "who": "ramiro",
              "text": "Acaba de hablar encima del final."
            },
            {
              "who": "ines",
              "text": "¿Estamos al aire?"
            },
            {
              "who": "ramiro",
              "text": "No. Pero no por eso."
            }
          ],
          "talk": [
            {
              "id": "r_prog",
              "who": "ramiro",
              "t": "El programa",
              "lines": [
                {
                  "who": "ramiro",
                  "text": "El saludo de las siete salió en directo, como siempre."
                },
                {
                  "who": "ines",
                  "text": "¿Lo vio?"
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
                  "text": "¿Algo más?",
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
                  "who": "ramiro",
                  "text": "No somos una radio grande. Ismael revisaba gastos de mantenimiento."
                },
                {
                  "who": "ines",
                  "text": "¿Quién administra eso?"
                },
                {
                  "who": "ramiro",
                  "text": "Entre los dos."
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
                  "who": "ramiro",
                  "text": "Micrófono. Reproductor."
                },
                {
                  "who": "ines",
                  "text": "¿Puede transmitir grabaciones desde aquí?"
                },
                {
                  "who": "ramiro",
                  "text": "Claro. No me toque nada.",
                  "evidence": "consola"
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
                  "text": "¿Me abre un poco más? Quiero fotografiar la sala."
                },
                {
                  "who": "chayo",
                  "text": "¡Uy, pesa!"
                },
                {
                  "who": "ramiro",
                  "text": "Déjelo donde estaba."
                },
                {
                  "who": "ines",
                  "text": "Tiene una raya roja."
                },
                {
                  "who": "ramiro",
                  "text": "Para que no se pierda."
                },
                {
                  "who": "chayo",
                  "text": "Ya. Foto tomada.",
                  "sfx": "foto",
                  "evidence": "foto"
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
              "text": "Alto. Credencial."
            },
            {
              "who": "ines",
              "text": "Aquí tiene."
            },
            {
              "who": "eduardo",
              "text": "Le salió bien la foto. A mí me pillaron parpadeando."
            },
            {
              "who": "chayo",
              "text": "Después le saco una."
            },
            {
              "who": "eduardo",
              "text": "Primero el trabajo. No me distraigan."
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
                  "text": "Muerte entre las seis y media y las siete y diez.",
                  "evidence": "autopsia"
                },
                {
                  "who": "eduardo",
                  "text": "Este es el registro de la cámara. Nadie más entró.",
                  "evidence": "accesos"
                },
                {
                  "who": "ines",
                  "text": "¿Puedo ver las imágenes completas?"
                },
                {
                  "who": "eduardo",
                  "text": "Las estoy solicitando. Tenemos el informe de accesos."
                },
                {
                  "who": "eduardo",
                  "text": "Y este video es de la imputada.",
                  "evidence": "ensayo"
                },
                {
                  "who": null,
                  "text": "En el ensayo, Ismael tose. Se oyen dos golpes y Lola dice: «¡Pucha, se me cayó!»."
                },
                {
                  "who": "chayo",
                  "text": "La tapa de la olla."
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
                  "text": "Hallamos sangre en el soporte y huellas de Lola y del productor."
                },
                {
                  "who": "ines",
                  "text": "¿Por qué sospechan de ella?"
                },
                {
                  "who": "eduardo",
                  "text": "La escucharon entrar después del saludo de las siete.",
                  "evidence": "escena"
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
                  "text": "Venden esas tazas en la recepción. Dos lucas."
                },
                {
                  "who": "chayo",
                  "text": "¿Quieres una?"
                },
                {
                  "who": "ines",
                  "text": "No soy locutor."
                },
                {
                  "who": "chayo",
                  "text": "Por eso."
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
          "text": "Ya tenemos lo que nos faltaba.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Ojalá alcance.",
          "pos": "oficina",
          "mood": "think"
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
              "text": "¿Cómo le fue a la Lola?"
            },
            {
              "who": "ines",
              "text": "Mañana seguimos."
            },
            {
              "who": "eliana",
              "text": "Ya. ¿Café?"
            }
          ],
          "talk": [
            {
              "id": "cafe2",
              "who": "eliana",
              "t": "La última vez",
              "lines": [
                {
                  "who": "eliana",
                  "text": "Me devolvió la taza. Le había puesto dos cucharadas y quería tres."
                },
                {
                  "who": "ines",
                  "text": "¿Le vio la cara?"
                },
                {
                  "who": "eliana",
                  "text": "Sí. Por la ventanilla. Se la tomó mientras hablábamos."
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
                  "text": "Don Ismael me pidió copias de estas facturas.",
                  "evidence": "facturas"
                },
                {
                  "who": "chayo",
                  "text": "¿Hicieron todas esas reparaciones?"
                },
                {
                  "who": "eliana",
                  "text": "Llevamos meses esperando al técnico."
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
              "text": "Penna pidió revisar las imágenes completas. Las tengo aquí."
            },
            {
              "who": "eduardo",
              "text": "También llegó un informe: al soporte le falta una pieza."
            },
            {
              "who": "eduardo",
              "text": "Le pedí a la señora Eliana que viniera a identificar la escena del café."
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
                  "text": "Aquí están las imágenes completas. A las 18:41, la señora Eliana le pasa una taza a Ismael.",
                  "evidence": "f41"
                },
                {
                  "who": "eliana",
                  "text": "Ahí me está pidiendo la tercera cucharada."
                },
                {
                  "who": "eliana",
                  "text": "Todos los días me pedía tres. Le podría haber puesto las tres desde el principio.",
                  "mood": "down"
                },
                {
                  "who": "eduardo",
                  "text": "Y a las 18:54 sale Cifuentes. Fíjese en lo que lleva.",
                  "evidence": "f54"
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
                  "text": "Al soporte le falta el contrapeso."
                },
                {
                  "who": "ines",
                  "text": "En el video se ve una pieza con una marca roja."
                },
                {
                  "who": "eduardo",
                  "text": "Si sabe dónde estaba después, muéstreme una prueba."
                }
              ]
            }
          ],
          "present": {
            "eduardo": {
              "foto": [
                {
                  "who": "ines",
                  "text": "Esta foto la sacó Chayo ayer. En el control."
                },
                {
                  "who": "eduardo",
                  "text": "Esa franja roja... y la muesca. Coinciden con el video del ensayo."
                },
                {
                  "who": "eduardo",
                  "text": "Vamos a revisar el control con la autorización correspondiente.",
                  "flag": "piezaIdentificada"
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
              "text": "Ramiro no vino hoy."
            },
            {
              "who": "ines",
              "text": "¿Y el tope de puerta?"
            },
            {
              "who": "chayo",
              "text": "Ya no está."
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
                  "who": "chayo",
                  "text": "Ayer estaba aquí. Tengo la foto."
                },
                {
                  "who": "ines",
                  "text": "Mostrémosela a Estuardo."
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
                  "who": "ines",
                  "text": "Almuerzo: dieciocho minutos."
                },
                {
                  "who": "chayo",
                  "text": "Qué vida más triste."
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
      "pos": "oficina",
      "phone": true,
      "name": "???"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¿Quién era?",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Una oveja. Parece.",
      "pos": "oficina"
    },
    {
      "who": "lola",
      "text": "¿Abogado Valdivia? Soy Dolores Rojas.",
      "pos": "oficina",
      "phone": true
    },
    {
      "who": "lola",
      "text": "Estoy detenida. ¿Puede venir?",
      "pos": "oficina",
      "phone": true
    },
    {
      "who": "ines",
      "text": "Voy para allá.",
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
      "text": "¿Don Ismael? Mi mamá le mandaba saludos todos los cumpleaños.",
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
      "text": "¿Puedo entrar con los audífonos?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "No.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Nunca entro a ninguna parte sin ellos.",
      "pos": "lobby",
      "mood": "down"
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
      "text": "La víctima comenzó su programa a las siete."
    },
    {
      "who": "fiscal",
      "text": "A las siete y dos entró la acusada. Dos minutos después pidió ayuda."
    },
    {
      "who": "fiscal",
      "text": "Nadie más entró en ese intervalo. Además, discutieron por dinero."
    },
    {
      "who": "fiscal",
      "text": "Este es el saludo transmitido a las siete.",
      "evidence": "emision"
    },
    {
      "who": "jueza",
      "text": "Llame a su testigo."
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
      "who": "fiscal",
      "text": "Si no estaba vivo al entrar el productor, pudo morir durante el ensayo."
    },
    {
      "who": "fiscal",
      "text": "La acusada también estuvo sola con él."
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
      "text": "¿Y qué hago yo?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Esperar.",
      "pos": "lobby",
      "mood": "down"
    },
    {
      "who": "ines",
      "text": "Toma. Tus audífonos.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "Quédese con ellos. Dijo que me los devolvía cuando saliéramos.",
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
      "text": "Contiene sangre de la víctima. El informe identifica la cara que produjo la lesión.",
      "evidence": "pericia"
    },
    {
      "who": "jueza",
      "text": "¿Puede la defensa demostrar que Ismael vivía después de la primera visita de Lola?"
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
      "text": "¡No llevaba únicamente sus documentos!",
      "pose": "point",
      "show": "f54"
    },
    {
      "who": "ramiro",
      "text": "Eso podría ser cualquier cosa."
    },
    {
      "who": "ines",
      "text": "Entonces, ¿qué era?"
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "ramiro",
      "text": "¡Está bien! Me llevé el contrapeso."
    },
    {
      "who": "fiscal",
      "text": "Contiene sangre de Ismael. Explíquelo."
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
      "text": "¡La voz de las siete no era una prueba de vida! ¡Era su coartada!",
      "bubble": "objecion",
      "pose": "point",
      "anim": "slam"
    },
    {
      "who": "ramiro",
      "text": "Un segundo.",
      "mood": "sweat"
    },
    {
      "who": "ramiro",
      "text": "¡Un segundo!",
      "anim": "tremble",
      "mood": "shock"
    },
    {
      "cmd": "music",
      "track": null
    },
    {
      "who": "ramiro",
      "text": "...No tengo nada preparado.",
      "mood": "down",
      "wait": 700
    },
    {
      "who": "ramiro",
      "text": "Me dijo que iba a entregar las facturas."
    },
    {
      "who": "ramiro",
      "text": "Saqué plata para tapar otras deudas. Pensé que iba a devolverla."
    },
    {
      "who": "ramiro",
      "text": "Discutimos. Y le pegué."
    },
    {
      "who": "ramiro",
      "text": "Cuando cayó, le hablé. No contestó.",
      "mood": "down"
    },
    {
      "who": "ramiro",
      "text": "Miré el reloj. Faltaban seis minutos para el programa."
    },
    {
      "who": "lola",
      "text": "¿Me viste salir de la cabina?",
      "pos": "defensa",
      "mood": "down"
    },
    {
      "who": "ramiro",
      "text": "Sí."
    },
    {
      "who": "lola",
      "text": "¿Y no dijiste nada?",
      "pos": "defensa"
    },
    {
      "who": "ramiro",
      "text": "..."
    },
    {
      "who": "lola",
      "text": "Yo pensé que me ibas a ayudar.",
      "pos": "defensa",
      "mood": "down"
    },
    {
      "who": "fiscal",
      "text": "La fiscalía solicita la absolución de Dolores Rojas y remitir los antecedentes de Cifuentes."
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
      "text": "Mis audífonos.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Aquí están.",
      "pos": "lobby"
    },
    {
      "who": "lola",
      "text": "...Gracias, abogado.",
      "pos": "lobby",
      "mood": "smile"
    },
    {
      "who": "fiscal",
      "text": "Valdivia.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Gracias por revisar la grabación.",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "No confunda hacer mi trabajo con hacer el suyo.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¿Vamos a almorzar?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Sí.",
      "pos": "lobby"
    },
    {
      "cmd": "location",
      "text": "Una semana después · Radio La Boya",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "¡Abogado! ¡Buenas tardes!",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "Aquí están sus fotos del carné.",
      "pos": "radioRecepcion",
      "sfx": "foto"
    },
    {
      "who": "eliana",
      "text": "¿No había una donde saliera más joven?",
      "pos": "radioRecepcion"
    },
    {
      "who": "chayo",
      "text": "Esa cuesta extra.",
      "pos": "radioRecepcion"
    },
    {
      "who": "eliana",
      "text": "Ah, no. Esta está bien.",
      "pos": "radioRecepcion"
    },
    {
      "who": "lola",
      "text": "¡Me dieron veinte minutos al aire!",
      "pos": "radioCabina",
      "mood": "happy"
    },
    {
      "who": "ines",
      "text": "¿Y de qué vas a hablar?",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Todavía no sé. Siéntese aquí.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¡¿Qué?!",
      "pos": "radioCabina",
      "mood": "shock"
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
      "text": "Hoy no tenemos a don Ismael. Así que les voy a hacer compañía yo.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Y traje a un abogado. Salude.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "Buenas noches.",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¿Algo más?",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "Eh... Para los que vienen llegando...",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "¡No, ese era el saludo de don Ismael!",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¡Perdón!",
      "pos": "radioCabina"
    },
    {
      "who": "lola",
      "text": "Mejor les hago una cabra.",
      "pos": "radioCabina"
    },
    {
      "who": "ines",
      "text": "¿No era una oveja?",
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
    "radioCabina": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23515c63%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22124%22%20width%3D%22256%22%20height%3D%2268%22%20fill%3D%22%2381786b%22%2F%3E%3Cpath%20d%3D%22M0%20124H256M20%20192L90%20124M236%20192L166%20124%22%20stroke%3D%22%23554b45%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2233%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2266%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%2299%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22132%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%22198%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%235b676d%22%2F%3E%3Crect%20x%3D%22231%22%20y%3D%220%22%20width%3D%2226%22%20height%3D%22123%22%20fill%3D%22%234c565c%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2283%22%20width%3D%22124%22%20height%3D%2212%22%20fill%3D%22%23a28261%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Crect%20x%3D%22120%22%20y%3D%2295%22%20width%3D%228%22%20height%3D%2257%22%20fill%3D%22%23634f3c%22%2F%3E%3Cpath%20d%3D%22M62%2083V41L110%2065%22%20stroke%3D%22%23a0a6ab%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2259%22%20width%3D%2226%22%20height%3D%2213%22%20rx%3D%225%22%20fill%3D%22%23c4c7c7%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2218%22%20width%3D%2278%22%20height%3D%2255%22%20fill%3D%22%237c8e90%22%2F%3E%3Crect%20x%3D%22170%22%20y%3D%2222%22%20width%3D%2264%22%20height%3D%2245%22%20fill%3D%22%2335464d%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2272%22%20width%3D%2278%22%20height%3D%226%22%20fill%3D%22%23b5a38a%22%2F%3E%3Cpath%20d%3D%22M154%20142l48%20-15%2025%2024%20-46%2016z%22%20fill%3D%22%23344e53%22%20stroke%3D%22%2326383a%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M181%20167l-5%2022m46%20-39%2012%2022%22%20stroke%3D%22%23303b3e%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%2294%22%20y%3D%2272%22%20width%3D%2214%22%20height%3D%2211%22%20fill%3D%22%23f3ead6%22%2F%3E%3C%2Fsvg%3E"
  }
});
