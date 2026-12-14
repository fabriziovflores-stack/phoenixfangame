/* ACTA CERO: El robo de la firma. Desarrollo experimental. */
ACTA.registerCase("caso4", {
  "titulo": "El robo de la firma",
  "numero": 4,
  "guardado": 10,
  "intro": "Un cuadro desaparece de una subasta. La pintura sigue colgada exactamente donde estaba.",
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
    "mara": {
      "name": "Mara Marco",
      "skin": "#e6b991",
      "hair": "#39312a",
      "suit": "#54786d",
      "accent": "#dbb879",
      "style": "messy",
      "voice": 880,
      "pos": "estrado"
    },
    "celia": {
      "name": "Celia Cotejo",
      "skin": "#e8c5a7",
      "hair": "#806858",
      "suit": "#994f55",
      "accent": "#f3d795",
      "style": "bun",
      "voice": 730,
      "pos": "estrado"
    },
    "basilio": {
      "name": "Basilio Sello",
      "skin": "#e0b08e",
      "hair": "#5f5143",
      "suit": "#39495c",
      "accent": "#ccab58",
      "style": "slick",
      "voice": 410,
      "pos": "estrado"
    },
    "irene": {
      "name": "Irene Veta",
      "skin": "#dcb896",
      "hair": "#b6aca4",
      "suit": "#7a7162",
      "accent": "#b8a583",
      "style": "bun",
      "voice": 550,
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
      "origen": "Investigación"
    }
  ],
  "EVIMG": {
    "credencial": "assets/pruebas/credencial.png",
    "catalogo": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23a5bdc7%22%2F%3E%3Cpath%20d%3D%22M45%20153L45%2094L98%2094V84H112V74H126V64H140V54H154V44H170V153Z%22%20fill%3D%22%235b829c%22%2F%3E%3Cpath%20d%3D%22M170%2044L211%2078V153H170Z%22%20fill%3D%22%23b8a67f%22%2F%3E%3Cpath%20d%3D%22M52%20146L98%20105L112%20105L126%2094L140%2094L154%2083L169%2083%22%20fill%3D%22none%22%20stroke%3D%22%23e1d2af%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2267%22%20width%3D%2219%22%20height%3D%2231%22%20fill%3D%22%236a5340%22%2F%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%2261%22%20r%3D%229%22%20fill%3D%22%23f1d6a1%22%2F%3E%3Cpath%20d%3D%22M69%20115l6%207%20-4%205%207%206%22%20fill%3D%22none%22%20stroke%3D%22%23364c58%22%20stroke-width%3D%221.4%22%2F%3E%3Ctext%20x%3D%22175%22%20y%3D%22148%22%20fill%3D%22%236a3029%22%20font-style%3D%22italic%22%20font-size%3D%2214%22%20font-family%3D%22serif%22%3EA.%20Lira%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3ECAT%C3%81LOGO%20%C2%B7%208%2F08%20%C2%B7%2012%3A04%3C%2Ftext%3E%3C%2Fsvg%3E",
    "actual": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23a5bdc7%22%2F%3E%3Cpath%20d%3D%22M45%20153L45%2094L98%2094V84H112V74H126V64H140V54H154V44H170V153Z%22%20fill%3D%22%235b829c%22%2F%3E%3Cpath%20d%3D%22M170%2044L211%2078V153H170Z%22%20fill%3D%22%23b8a67f%22%2F%3E%3Cpath%20d%3D%22M52%20146L98%20105L112%20105L126%2094L140%2094L154%2083L169%2083%22%20fill%3D%22none%22%20stroke%3D%22%23e1d2af%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2267%22%20width%3D%2219%22%20height%3D%2231%22%20fill%3D%22%236a5340%22%2F%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%2261%22%20r%3D%229%22%20fill%3D%22%23f1d6a1%22%2F%3E%3Cpath%20d%3D%22M69%20115l6%207%20-4%205%207%206%22%20fill%3D%22none%22%20stroke%3D%22%23364c58%22%20stroke-width%3D%221.4%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3EPOLIC%C3%8DA%20%C2%B7%208%2F08%20%C2%B7%2016%3A40%3C%2Ftext%3E%3C%2Fsvg%3E",
    "prueba": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23bec5c3%22%2F%3E%3Cpath%20d%3D%22M45%20113L97%2071L115%2089L148%2058L211%20108V153H45Z%22%20fill%3D%22%2366757b%22%2F%3E%3Cpath%20d%3D%22M65%20149V93L76%2083L87%2093V149M108%20151V106L121%2097L134%20106V151M157%20151V87L174%2077L191%2087V151%22%20fill%3D%22%23d2cfc5%22%20stroke%3D%22%235c6669%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%22175%22%20y%3D%22148%22%20fill%3D%22%236a3029%22%20font-style%3D%22italic%22%20font-size%3D%2214%22%20font-family%3D%22serif%22%3EA.%20Lira%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3EPRUEBA%20DE%20REFLEJOS%20%C2%B7%208%2F08%20%C2%B7%2011%3A57%3C%2Ftext%3E%3C%2Fsvg%3E"
  },
  "EVX": {
    "catalogo": {
      "id": "catalogo",
      "name": "Catálogo",
      "desc": "Lote 6: Escalera azul, óleo 60 × 40 cm, atribuido a Aurelio Lira. Obra enmarcada; inscripción A. Lira abajo a la derecha.",
      "icon": "📖",
      "tipo": "Prueba",
      "origen": "Investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23a5bdc7%22%2F%3E%3Cpath%20d%3D%22M45%20153L45%2094L98%2094V84H112V74H126V64H140V54H154V44H170V153Z%22%20fill%3D%22%235b829c%22%2F%3E%3Cpath%20d%3D%22M170%2044L211%2078V153H170Z%22%20fill%3D%22%23b8a67f%22%2F%3E%3Cpath%20d%3D%22M52%20146L98%20105L112%20105L126%2094L140%2094L154%2083L169%2083%22%20fill%3D%22none%22%20stroke%3D%22%23e1d2af%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2267%22%20width%3D%2219%22%20height%3D%2231%22%20fill%3D%22%236a5340%22%2F%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%2261%22%20r%3D%229%22%20fill%3D%22%23f1d6a1%22%2F%3E%3Cpath%20d%3D%22M69%20115l6%207%20-4%205%207%206%22%20fill%3D%22none%22%20stroke%3D%22%23364c58%22%20stroke-width%3D%221.4%22%2F%3E%3Ctext%20x%3D%22175%22%20y%3D%22148%22%20fill%3D%22%236a3029%22%20font-style%3D%22italic%22%20font-size%3D%2214%22%20font-family%3D%22serif%22%3EA.%20Lira%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3ECAT%C3%81LOGO%20%C2%B7%208%2F08%20%C2%B7%2012%3A04%3C%2Ftext%3E%3C%2Fsvg%3E"
    },
    "actual": {
      "id": "actual",
      "name": "Foto policial",
      "desc": "Lote 6, 8/08, 16:40. Escalera azul sin inscripción. Grieta irregular cerca del peldaño inferior.",
      "icon": "📷",
      "tipo": "Prueba",
      "origen": "Investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23a5bdc7%22%2F%3E%3Cpath%20d%3D%22M45%20153L45%2094L98%2094V84H112V74H126V64H140V54H154V44H170V153Z%22%20fill%3D%22%235b829c%22%2F%3E%3Cpath%20d%3D%22M170%2044L211%2078V153H170Z%22%20fill%3D%22%23b8a67f%22%2F%3E%3Cpath%20d%3D%22M52%20146L98%20105L112%20105L126%2094L140%2094L154%2083L169%2083%22%20fill%3D%22none%22%20stroke%3D%22%23e1d2af%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2267%22%20width%3D%2219%22%20height%3D%2231%22%20fill%3D%22%236a5340%22%2F%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%2261%22%20r%3D%229%22%20fill%3D%22%23f1d6a1%22%2F%3E%3Cpath%20d%3D%22M69%20115l6%207%20-4%205%207%206%22%20fill%3D%22none%22%20stroke%3D%22%23364c58%22%20stroke-width%3D%221.4%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3EPOLIC%C3%8DA%20%C2%B7%208%2F08%20%C2%B7%2016%3A40%3C%2Ftext%3E%3C%2Fsvg%3E"
    },
    "orden": {
      "id": "orden",
      "name": "Orden de trabajo",
      "desc": "8/08, 14:00. Lote 6: retirar vidrio para conservación. No desmontar bastidor. Autorizado: Basilio Sello.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
    },
    "recibo": {
      "id": "recibo",
      "name": "Recibo 014",
      "desc": "8/08, 14:25. Recibido por Basilio Sello: vidrio 60 × 40 cm. Bastidor permanece en sala.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
    },
    "ficha": {
      "id": "ficha",
      "name": "Ficha antigua",
      "desc": "3/05. Escalera azul: fotografías con escala del tejido, grietas y reparación del reverso. Archivo de Irene Veta.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
    },
    "prueba": {
      "id": "prueba",
      "name": "Foto de prueba",
      "desc": "Chayo fotografió su propia impresión bajo un vidrio prestado, 8/08, 11:57. Inscripción A. Lira abajo a la derecha.",
      "icon": "📷",
      "tipo": "Prueba",
      "origen": "Investigación",
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23bec5c3%22%2F%3E%3Cpath%20d%3D%22M45%20113L97%2071L115%2089L148%2058L211%20108V153H45Z%22%20fill%3D%22%2366757b%22%2F%3E%3Cpath%20d%3D%22M65%20149V93L76%2083L87%2093V149M108%20151V106L121%2097L134%20106V151M157%20151V87L174%2077L191%2087V151%22%20fill%3D%22%23d2cfc5%22%20stroke%3D%22%235c6669%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%22175%22%20y%3D%22148%22%20fill%3D%22%236a3029%22%20font-style%3D%22italic%22%20font-size%3D%2214%22%20font-family%3D%22serif%22%3EA.%20Lira%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3EPRUEBA%20DE%20REFLEJOS%20%C2%B7%208%2F08%20%C2%B7%2011%3A57%3C%2Ftext%3E%3C%2Fsvg%3E"
    },
    "comparacion": {
      "id": "comparacion",
      "name": "Informe comparativo",
      "desc": "Coinciden fibras, grietas y reparación del reverso con registro 3/05. Es el mismo soporte pictórico; no hay sustitución ni raspado.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
    },
    "informe": {
      "id": "informe",
      "name": "Informe del 3 de mayo",
      "desc": "Escalera azul: inscripción en vidrio; pintura sin firma. Autoría no determinada. Recibí y leí: Basilio Sello.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
    },
    "contrato": {
      "id": "contrato",
      "name": "Certificado de venta",
      "desc": "8/08, 12:30. Sello certifica haber verificado la firma de Lira directamente sobre la pintura. Precio $2.400.000; anticipo $600.000.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
    },
    "deposito": {
      "id": "deposito",
      "name": "Comprobante",
      "desc": "8/08, 12:42. Celia transfiere $600.000 a la galería. Concepto: anticipo lote 6.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
    },
    "devolucion": {
      "id": "devolucion",
      "name": "Condiciones de venta",
      "desc": "Si la atribución certificada es incorrecta, se restituye el anticipo. Un mero deterioro posterior no activa esa cláusula.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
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
      "desc": "Fotógrafa. Participa en la subasta."
    },
    {
      "id": "fiscal",
      "who": "fiscal",
      "name": "Fiscal Penna",
      "desc": "Fiscal."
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
      "id": "mara",
      "who": "mara",
      "name": "Mara Marco",
      "desc": "Enmarcadora. Acusada de sustituir la obra."
    },
    {
      "id": "celia",
      "who": "celia",
      "name": "Celia Cotejo",
      "desc": "Compradora del lote seis."
    },
    {
      "id": "basilio",
      "who": "basilio",
      "name": "Basilio Sello",
      "desc": "Dueño de la galería."
    },
    {
      "id": "irene",
      "who": "irene",
      "name": "Irene Veta",
      "desc": "Conservadora de obras."
    },
    {
      "id": "lira",
      "name": "Aurelio Lira",
      "icon": "🎨",
      "desc": "Pintor porteño fallecido hace veinte años."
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
  "CROSS": {},
  "INV": {},
  "SCRIPT": [
    {
      "cmd": "music",
      "track": "suspenso"
    },
    {
      "cmd": "cine",
      "img": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23a5bdc7%22%2F%3E%3Cpath%20d%3D%22M45%20153L45%2094L98%2094V84H112V74H126V64H140V54H154V44H170V153Z%22%20fill%3D%22%235b829c%22%2F%3E%3Cpath%20d%3D%22M170%2044L211%2078V153H170Z%22%20fill%3D%22%23b8a67f%22%2F%3E%3Cpath%20d%3D%22M52%20146L98%20105L112%20105L126%2094L140%2094L154%2083L169%2083%22%20fill%3D%22none%22%20stroke%3D%22%23e1d2af%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2267%22%20width%3D%2219%22%20height%3D%2231%22%20fill%3D%22%236a5340%22%2F%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%2261%22%20r%3D%229%22%20fill%3D%22%23f1d6a1%22%2F%3E%3Cpath%20d%3D%22M69%20115l6%207%20-4%205%207%206%22%20fill%3D%22none%22%20stroke%3D%22%23364c58%22%20stroke-width%3D%221.4%22%2F%3E%3Ctext%20x%3D%22175%22%20y%3D%22148%22%20fill%3D%22%236a3029%22%20font-style%3D%22italic%22%20font-size%3D%2214%22%20font-family%3D%22serif%22%3EA.%20Lira%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3ECAT%C3%81LOGO%20%C2%B7%208%2F08%20%C2%B7%2012%3A04%3C%2Ftext%3E%3C%2Fsvg%3E",
      "text": "8 de agosto · Galería El Marco. Lote seis."
    },
    {
      "cmd": "cine",
      "img": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23a5bdc7%22%2F%3E%3Cpath%20d%3D%22M45%20153L45%2094L98%2094V84H112V74H126V64H140V54H154V44H170V153Z%22%20fill%3D%22%235b829c%22%2F%3E%3Cpath%20d%3D%22M170%2044L211%2078V153H170Z%22%20fill%3D%22%23b8a67f%22%2F%3E%3Cpath%20d%3D%22M52%20146L98%20105L112%20105L126%2094L140%2094L154%2083L169%2083%22%20fill%3D%22none%22%20stroke%3D%22%23e1d2af%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2267%22%20width%3D%2219%22%20height%3D%2231%22%20fill%3D%22%236a5340%22%2F%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%2261%22%20r%3D%229%22%20fill%3D%22%23f1d6a1%22%2F%3E%3Cpath%20d%3D%22M69%20115l6%207%20-4%205%207%206%22%20fill%3D%22none%22%20stroke%3D%22%23364c58%22%20stroke-width%3D%221.4%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3EPOLIC%C3%8DA%20%C2%B7%208%2F08%20%C2%B7%2016%3A40%3C%2Ftext%3E%3C%2Fsvg%3E",
      "text": "Unas horas después. El mismo cuadro, en el mismo lugar."
    },
    {
      "cmd": "cine",
      "img": null,
      "text": "«¡Me han robado mi cuadro!»"
    },
    {
      "cmd": "music",
      "track": null
    },
    {
      "cmd": "card",
      "t1": "— Día 0 —",
      "t2": "La subasta"
    },
    {
      "cmd": "location",
      "text": "8 de agosto · 11:30\nDefensoría Penal Pública",
      "pos": "oficina"
    },
    {
      "cmd": "music",
      "track": "investigacion"
    },
    {
      "who": "ines",
      "text": "(Me faltan dos cosas para que esto parezca una oficina de abogado.)",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "(Una planta y algo en la pared.)",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¡Justo!",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "No.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Ni siquiera te he pedido nada.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Tienes un papel en la mano.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Es una invitación.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Ah.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¡Me aceptaron una foto en una subasta!",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿En serio?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "En la Galería El Marco.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¡Felicitaciones!",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Ven.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿A qué?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "A ver cómo la ponen.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Y vas a venderla?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Esa es la idea.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Cuánto vale?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "No sé. Depende de cuánto ofrezcan.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Ah.",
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
      "text": "¿Y si nadie ofrece nada?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¡No digo que no vaya a pasar!",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Gracias por el apoyo.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Si quieres, puedo ofrecer yo.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¡No!",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Por qué?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "No quiero que me compre una foto mi amigo por pena.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "No es por pena.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "...",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Me falta algo en la pared.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "¡JUSTO!",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "Ya. No voy a ofrecer.",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Puedes comprar otra cosa.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Qué venden?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Pinturas, fotos, marcos antiguos...",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "¿Marcos?",
      "pos": "oficina"
    },
    {
      "who": "chayo",
      "text": "Sí.",
      "pos": "oficina"
    },
    {
      "who": "ines",
      "text": "(Una planta no, pero por lo menos...)",
      "pos": "oficina"
    },
    {
      "cmd": "location",
      "text": "8 de agosto · 11:50\nGalería El Marco",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "¡Mara!",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "¡Chayo! Ven, estoy midiendo esto.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "Buenas.",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Ah, ¿él es el abogado?",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Sí.",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Tengo una consulta.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "Dígame.",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Si se me cae un cuadro encima, ¿es culpa mía o del cuadro?",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Mara.",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Es broma.",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Un poco.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "(Me voy a alejar de los cuadros grandes.)",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "¿Cómo quedó mi marco?",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Bien. Pero quiero probar si el vidrio hace mucho reflejo.",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Me prestaron el del lote seis un ratito.",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Ya.",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Clic.",
      "pos": "galeriaFirma",
      "sfx": "foto"
    },
    {
      "who": "mara",
      "text": "Uy. Salió tu zapato.",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Lo borro después.",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Mira. Si lo ponemos acá, se nota menos el reflejo.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¡Señorita Marco!",
      "pos": "galeriaFirma",
      "name": "???"
    },
    {
      "who": "mara",
      "text": "¡Ya voy!",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Ese vidrio vuelve al lote seis. No es parte de sus materiales.",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Sí, don Basilio.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¿Y ustedes?",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Rosario Catalán. Soy la del lote nueve.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Ah, la fotografía.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Muy bien.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "Soy...",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¿Va a comprar?",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "A lo mejor.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¡Encantado!",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "(Se le iluminó la cara.)",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Basilio Sello. A su servicio.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Tenemos también un lote de marcos. Muy económicos.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "¿Cuánto?",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "La puja empieza en dos mil.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "Ah.",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "No te entusiasmes.",
      "pos": "galeriaFirma"
    },
    {
      "who": "mara",
      "text": "Si quiere un marco, le puedo hacer uno.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "(Ahora tengo dos personas vendiéndome marcos.)",
      "pos": "galeriaFirma"
    },
    {
      "cmd": "location",
      "text": "8 de agosto · 12:20\nInicio de la subasta",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¡Lote cuatro! Marco de madera, veinticinco por treinta.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Dos mil. ¿Alguien ofrece tres?",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Justo.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "¡Tres mil!",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Tres mil al caballero.",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "Cuatro.",
      "pos": "galeriaFirma",
      "name": "???"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Ya.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "¡Cinco!",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Cinco mil. ¿Alguien ofrece más?",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Una. Dos. ¡Vendido!",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Felicitaciones. Acabas de comprar madera.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "Es madera buena.",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Ni siquiera tiene vidrio.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¡Lote seis! Escalera azul, de Aurelio Lira.",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "¡Ese!",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "¿La señora quería mi marco también?",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Parece.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Una obra con firma. Garantizada.",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "¿Cabe en un espacio de sesenta y cinco centímetros?",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Perfectamente.",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "Me lo llevo.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "El precio de salida es dos millones cuatrocientos mil.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "(Me alegro de haber levantado la mano antes.)",
      "pos": "galeriaFirma"
    },
    {
      "cmd": "location",
      "text": "8 de agosto · 16:40\nGalería El Marco",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Ya está. La foto no se vendió.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "No me compres nada.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "No iba a...",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Sí ibas.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "¡Señor Sello!",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¿Qué ocurre?",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "¡Mi cuadro!",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "Ah. Todavía falta embalarlo.",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "¡No es mi cuadro!",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¿Cómo?",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "Mire. ¡Mire la esquina!",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Justo. Es el lote seis.",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "La escalera.",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "¡No tiene firma!",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "La enmarcadora.",
      "pos": "galeriaFirma"
    },
    {
      "who": "celia",
      "text": "La vi salir con un marco envuelto.",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¡Llamen a la policía!",
      "pos": "galeriaFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaFirma"
    },
    {
      "who": "chayo",
      "text": "Espera. ¿No es la misma escalera?",
      "pos": "galeriaFirma"
    },
    {
      "who": "basilio",
      "text": "¡Sin firma no es la misma obra!",
      "pos": "galeriaFirma"
    },
    {
      "cmd": "music",
      "track": null
    },
    {
      "who": null,
      "text": "Esa tarde detuvieron a Mara Marco.",
      "pos": "negro"
    },
    {
      "who": null,
      "text": "Al día siguiente, la defensoría me asignó su caso.",
      "pos": "negro"
    },
    {
      "who": "ines",
      "text": "(Me había prometido no comprar nada por pena. Acabé con un marco y un caso.)",
      "pos": "oficina"
    },
    {
      "cmd": "card",
      "t1": "— Día 1 —",
      "t2": "Investigación"
    },
    {
      "cmd": "invest",
      "ref": "dia1"
    }
  ],
  "BGLABELS": {
    "galeriaFirma": "GALERÍA EL MARCO",
    "tallerFirma": "TALLER MARCO",
    "despachoFirma": "OFICINA DE SELLO"
  },
  "BG_PROVISIONAL": {
    "galeriaFirma": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23d6cbb7%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22133%22%20width%3D%22256%22%20height%3D%2259%22%20fill%3D%22%23967b61%22%2F%3E%3Cpath%20d%3D%22M0%20133H256M35%20192L92%20133M221%20192L164%20133%22%20stroke%3D%22%23716052%22%20fill%3D%22none%22%2F%3E%3Cg%20transform%3D%22translate(8%2C16)%20scale(.66)%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23a5bdc7%22%2F%3E%3Cpath%20d%3D%22M45%20153L45%2094L98%2094V84H112V74H126V64H140V54H154V44H170V153Z%22%20fill%3D%22%235b829c%22%2F%3E%3Cpath%20d%3D%22M170%2044L211%2078V153H170Z%22%20fill%3D%22%23b8a67f%22%2F%3E%3Cpath%20d%3D%22M52%20146L98%20105L112%20105L126%2094L140%2094L154%2083L169%2083%22%20fill%3D%22none%22%20stroke%3D%22%23e1d2af%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2267%22%20width%3D%2219%22%20height%3D%2231%22%20fill%3D%22%236a5340%22%2F%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%2261%22%20r%3D%229%22%20fill%3D%22%23f1d6a1%22%2F%3E%3Cpath%20d%3D%22M69%20115l6%207%20-4%205%207%206%22%20fill%3D%22none%22%20stroke%3D%22%23364c58%22%20stroke-width%3D%221.4%22%2F%3E%3C%2Fg%3E%3Crect%20x%3D%22184%22%20y%3D%2217%22%20width%3D%2258%22%20height%3D%2278%22%20fill%3D%22%2376614c%22%20stroke%3D%22%23544332%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%2224%22%20width%3D%2246%22%20height%3D%2264%22%20fill%3D%22%23a6b9b6%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%22123%22%20width%3D%2286%22%20height%3D%2213%22%20fill%3D%22%236e5946%22%2F%3E%3Crect%20x%3D%22179%22%20y%3D%22110%22%20width%3D%2263%22%20height%3D%2215%22%20fill%3D%22%2394714e%22%2F%3E%3C%2Fsvg%3E",
    "tallerFirma": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23a7a595%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22133%22%20width%3D%22256%22%20height%3D%2259%22%20fill%3D%22%23786957%22%2F%3E%3Cpath%20d%3D%22M0%20133H256M35%20192L92%20133M221%20192L164%20133%22%20stroke%3D%22%23716052%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%2282%22%20width%3D%22172%22%20height%3D%2215%22%20fill%3D%22%2376593f%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2297%22%20width%3D%228%22%20height%3D%2274%22%20fill%3D%22%23624d38%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2297%22%20width%3D%228%22%20height%3D%2274%22%20fill%3D%22%23624d38%22%2F%3E%3Crect%20x%3D%2226%22%20y%3D%2231%22%20width%3D%2261%22%20height%3D%2247%22%20fill%3D%22%23bda179%22%20stroke%3D%22%23514436%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2231%22%20y%3D%2236%22%20width%3D%2251%22%20height%3D%2237%22%20fill%3D%22%23a7b7b4%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2223%22%20width%3D%2245%22%20height%3D%2252%22%20fill%3D%22%2373553c%22%20stroke%3D%22%23483b32%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22110%22%20y%3D%2229%22%20width%3D%2233%22%20height%3D%2240%22%20fill%3D%22%23ddd1b5%22%2F%3E%3Crect%20x%3D%22189%22%20y%3D%2215%22%20width%3D%2251%22%20height%3D%22119%22%20fill%3D%22%2368564a%22%2F%3E%3Crect%20x%3D%22196%22%20y%3D%2224%22%20width%3D%2237%22%20height%3D%2289%22%20fill%3D%22%23b5a88f%22%2F%3E%3C%2Fsvg%3E",
    "despachoFirma": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23a9a69c%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22133%22%20width%3D%22256%22%20height%3D%2259%22%20fill%3D%22%23826b56%22%2F%3E%3Cpath%20d%3D%22M0%20133H256M35%20192L92%20133M221%20192L164%20133%22%20stroke%3D%22%23716052%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%2223%22%20width%3D%22104%22%20height%3D%2274%22%20fill%3D%22%23665848%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2228%22%20width%3D%2292%22%20height%3D%2262%22%20fill%3D%22%23c0b399%22%2F%3E%3Crect%20x%3D%2254%22%20y%3D%22102%22%20width%3D%22177%22%20height%3D%2215%22%20fill%3D%22%23795a41%22%2F%3E%3Crect%20x%3D%2260%22%20y%3D%22117%22%20width%3D%227%22%20height%3D%2260%22%20fill%3D%22%235f4a39%22%2F%3E%3Crect%20x%3D%22216%22%20y%3D%22117%22%20width%3D%227%22%20height%3D%2260%22%20fill%3D%22%235f4a39%22%2F%3E%3Crect%20x%3D%22115%22%20y%3D%2289%22%20width%3D%2265%22%20height%3D%2213%22%20fill%3D%22%23e6e1d3%22%2F%3E%3C%2Fsvg%3E"
  }
});
