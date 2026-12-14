/* ACTA CERO: El robo de la firma. Caso completo experimental. */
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
    "prueba": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23bec5c3%22%2F%3E%3Cpath%20d%3D%22M45%20113L97%2071L115%2089L148%2058L211%20108V153H45Z%22%20fill%3D%22%2366757b%22%2F%3E%3Cpath%20d%3D%22M65%20149V93L76%2083L87%2093V149M108%20151V106L121%2097L134%20106V151M157%20151V87L174%2077L191%2087V151%22%20fill%3D%22%23d2cfc5%22%20stroke%3D%22%235c6669%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%22175%22%20y%3D%22148%22%20fill%3D%22%236a3029%22%20font-style%3D%22italic%22%20font-size%3D%2214%22%20font-family%3D%22serif%22%3EA.%20Lira%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3EPRUEBA%20DE%20REFLEJOS%20%C2%B7%208%2F08%20%C2%B7%2011%3A57%3C%2Ftext%3E%3Cpath%20d%3D%22M46%20150l7%20-11%2015%204%204%208H46Z%22%20fill%3D%22%23393d40%22%20stroke%3D%22%23d7d0c1%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E"
  },
  "EVX": {
    "catalogo": {
      "id": "catalogo",
      "name": "Catálogo",
      "desc": "Lote 6: Escalera azul, óleo 60 × 40 cm, atribuido a Lira. Foto de Chayo (8/08, 12:04): inscripción A. Lira; grieta junto al peldaño.",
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
      "desc": "8/08, 14:00. Lote 6: retirar vidrio para revisión. No desmontar bastidor. Autorizado: Basilio Sello.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
    },
    "recibo": {
      "id": "recibo",
      "name": "Recibo 014",
      "desc": "8/08, 14:25. Recibido en oficina por Basilio Sello: vidrio 60 × 40 cm. Bastidor permanece en sala.",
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
      "ver": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23bec5c3%22%2F%3E%3Cpath%20d%3D%22M45%20113L97%2071L115%2089L148%2058L211%20108V153H45Z%22%20fill%3D%22%2366757b%22%2F%3E%3Cpath%20d%3D%22M65%20149V93L76%2083L87%2093V149M108%20151V106L121%2097L134%20106V151M157%20151V87L174%2077L191%2087V151%22%20fill%3D%22%23d2cfc5%22%20stroke%3D%22%235c6669%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%22175%22%20y%3D%22148%22%20fill%3D%22%236a3029%22%20font-style%3D%22italic%22%20font-size%3D%2214%22%20font-family%3D%22serif%22%3EA.%20Lira%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3EPRUEBA%20DE%20REFLEJOS%20%C2%B7%208%2F08%20%C2%B7%2011%3A57%3C%2Ftext%3E%3Cpath%20d%3D%22M46%20150l7%20-11%2015%204%204%208H46Z%22%20fill%3D%22%23393d40%22%20stroke%3D%22%23d7d0c1%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E"
    },
    "comparacion": {
      "id": "comparacion",
      "name": "Informe comparativo",
      "desc": "Mayo, foto de Chayo 12:04 y obra actual: coinciden patrón de pinceladas, grietas y reparación del reverso. No hay indicios de sustitución.",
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
      "desc": "Si la firma garantizada no está en la superficie pictórica, se restituye el anticipo. El deterioro posterior no activa esa cláusula.",
      "icon": "📄",
      "tipo": "Prueba",
      "origen": "Investigación"
    },
    "vidrio": {
      "id": "vidrio",
      "name": "Vidrio del lote 6",
      "desc": "Recuperado del depósito de la galería. Inscripción A. Lira en la cara exterior, en la posición que muestran las fotografías.",
      "icon": "🖼️",
      "tipo": "Prueba",
      "origen": "Inspección policial"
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
        "text": "¡Hay una contradicción!",
        "bubble": "objecion",
        "pose": "point"
      },
      {
        "who": "jueza",
        "text": "¿En qué parte, abogado?"
      },
      {
        "who": "ines",
        "text": "..."
      },
      {
        "who": "fiscal",
        "text": "La prueba no dice eso."
      },
      {
        "who": "jueza",
        "text": "Objeción infundada.",
        "damage": true
      }
    ],
    [
      {
        "who": "ines",
        "text": "¡Mire esta prueba!",
        "bubble": "tomaya"
      },
      {
        "who": "jueza",
        "text": "La estoy mirando."
      },
      {
        "who": "jueza",
        "text": "No contradice esa declaración.",
        "damage": true
      },
      {
        "who": "ines",
        "text": "(Tengo que comparar lo que dice, no lo que me gustaría que dijera.)"
      }
    ]
  ],
  "CROSS": {
    "salida": {
      "who": "celia",
      "title": "Lo que se llevó la enmarcadora",
      "music": "interrogatorio",
      "loopHint": [
        {
          "who": "ines",
          "text": "(¿Qué documentos tenemos del encargo de Mara?)"
        }
      ],
      "statements": [
        {
          "id": "a",
          "text": "Yo había comprado la Escalera azul. ¡Un Lira!",
          "press": [
            {
              "who": "ines",
              "text": "¿La compró inmediatamente?"
            },
            {
              "who": "celia",
              "text": "¡No! Me tomé veintidós minutos."
            },
            {
              "who": "jueza",
              "text": "Eso es bastante preciso."
            },
            {
              "who": "celia",
              "text": "Lo anoté en mi agenda."
            },
            {
              "who": "ines",
              "text": "¿Por qué?"
            },
            {
              "who": "celia",
              "text": "Mi marido dijo que no pasáramos de las dos."
            },
            {
              "who": "ines",
              "text": "(El matrimonio también tiene plazos procesales.)"
            }
          ]
        },
        {
          "id": "b",
          "text": "Vi a la muchacha trabajando delante del lote seis.",
          "press": [
            {
              "who": "ines",
              "text": "¿Qué hacía exactamente?"
            },
            {
              "who": "celia",
              "text": "Estaba agachada. Tenía un marco en las manos."
            },
            {
              "who": "ines",
              "text": "¿Y la pintura?"
            },
            {
              "who": "celia",
              "text": "No podía ver detrás de ella."
            },
            {
              "who": "ines",
              "text": "¿Le preguntó qué hacía?"
            },
            {
              "who": "celia",
              "text": "No. Si estoy pagando, espero que la persona sepa lo que está haciendo."
            },
            {
              "who": "ines",
              "text": "Entiendo."
            }
          ]
        },
        {
          "id": "c",
          "text": "Salió de la sala con un marco envuelto. ¡Era del porte de mi cuadro!",
          "press": [
            {
              "who": "ines",
              "text": "¿Pudo ver la pintura?"
            },
            {
              "who": "celia",
              "text": "¡Estaba envuelto!"
            },
            {
              "who": "ines",
              "text": "Entonces, ¿qué pudo ver?"
            },
            {
              "who": "celia",
              "text": "Que era del mismo porte. Lo llevaba con las dos manos."
            },
            {
              "who": "ines",
              "text": "¿La vio salir del edificio?"
            },
            {
              "who": "celia",
              "text": "No. Se fue por el pasillo de las oficinas."
            },
            {
              "who": "ines",
              "text": "¿Hacia la oficina de Basilio?"
            },
            {
              "who": "celia",
              "text": "Supongo. Yo me quedé mirando la pared."
            }
          ]
        },
        {
          "id": "d",
          "text": "¡La galería no había autorizado que sacara absolutamente nada!",
          "press": [
            {
              "who": "ines",
              "text": "¿Cómo lo sabe?"
            },
            {
              "who": "celia",
              "text": "¡El señor Sello me dijo que nadie debía tocar mi pintura!"
            },
            {
              "who": "ines",
              "text": "¿Le mostró la orden de trabajo?"
            },
            {
              "who": "celia",
              "text": "¿Qué orden?"
            },
            {
              "who": "ines",
              "text": "(Creo que le falta un documento.)"
            }
          ],
          "contra": "orden",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Había una autorización por escrito!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "orden"
            },
            {
              "who": "celia",
              "text": "¿Por escrito?"
            },
            {
              "who": "ines",
              "text": "«Retirar vidrio para conservación. No desmontar bastidor»."
            },
            {
              "who": "ines",
              "text": "Firmada por Basilio Sello."
            },
            {
              "who": "jueza",
              "text": "¿La acusada trabajaba por encargo de la galería?"
            },
            {
              "who": "ines",
              "text": "Sí."
            },
            {
              "who": "celia",
              "text": "Pero el tamaño era exactamente el de mi cuadro."
            },
            {
              "who": "ines",
              "text": "También el del vidrio que entregó en la oficina a las catorce veinticinco.",
              "show": "recibo"
            },
            {
              "who": "celia",
              "text": "..."
            },
            {
              "who": "celia",
              "text": "¿Me está diciendo que vi un vidrio?"
            },
            {
              "who": "ines",
              "text": "Digo que su descripción es compatible con el vidrio que entregó."
            },
            {
              "who": "fiscal",
              "text": "La testigo no vio qué había dentro del paquete. Concedido."
            },
            {
              "who": "fiscal",
              "text": "Pero el encargo autorizado no demuestra que no se sustituyera la pintura.",
              "bubble": "objecion",
              "pose": "point"
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "fiscal",
              "text": "En la sala quedó una obra sin firma. Tendremos que explicar eso."
            }
          ]
        },
        {
          "id": "e",
          "text": "Cuando volví a mirar, había una escalera sin firma. ¡No era la mía!",
          "press": [
            {
              "who": "ines",
              "text": "¿Tenía otro color?"
            },
            {
              "who": "celia",
              "text": "No."
            },
            {
              "who": "ines",
              "text": "¿Otra medida?"
            },
            {
              "who": "celia",
              "text": "No."
            },
            {
              "who": "ines",
              "text": "¿Otra escalera?"
            },
            {
              "who": "celia",
              "text": "¡No!"
            },
            {
              "who": "jueza",
              "text": "¿Entonces qué era distinto?"
            },
            {
              "who": "celia",
              "text": "¡La firma, señora jueza!"
            },
            {
              "who": "ines",
              "text": "(La firma vuelve a ser toda la diferencia.)"
            }
          ]
        }
      ]
    },
    "original": {
      "who": "basilio",
      "title": "El original y la copia",
      "music": "interrogatorio",
      "loopHint": [
        {
          "who": "ines",
          "text": "(¿Qué comprobación hizo para saber que no era el mismo cuadro?)"
        }
      ],
      "statements": [
        {
          "id": "a",
          "text": "El lote seis era una pieza excepcional de Aurelio Lira.",
          "press": [
            {
              "who": "ines",
              "text": "¿La había mostrado antes?"
            },
            {
              "who": "basilio",
              "text": "Solo a clientes seleccionados."
            },
            {
              "who": "jueza",
              "text": "¿Qué significa seleccionados?"
            },
            {
              "who": "basilio",
              "text": "Personas que saben apreciar una obra."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "jueza",
              "text": "¿Y que pueden pagarla?"
            },
            {
              "who": "basilio",
              "text": "También."
            },
            {
              "who": "ines",
              "text": "(Me habrían dejado fuera por las dos razones.)"
            }
          ]
        },
        {
          "id": "b",
          "text": "La firma estaba en la esquina de la obra, a plena vista.",
          "press": [
            {
              "who": "ines",
              "text": "¿En qué material se encontraba?"
            },
            {
              "who": "basilio",
              "text": "Abajo a la derecha."
            },
            {
              "who": "ines",
              "text": "Le pregunté por el material."
            },
            {
              "who": "basilio",
              "text": "Abogado, se veía perfectamente."
            },
            {
              "who": "fiscal",
              "text": "Testigo. Conteste si lo recuerda."
            },
            {
              "who": "basilio",
              "text": "En la obra enmarcada. Eso fue lo que vi."
            }
          ]
        },
        {
          "id": "c",
          "text": "La acusada era la única que había manipulado el lote esa tarde.",
          "press": [
            {
              "who": "ines",
              "text": "¿Y por la mañana?"
            },
            {
              "who": "basilio",
              "text": "Ella también trabajó en la galería."
            },
            {
              "who": "ines",
              "text": "¿Había más gente?"
            },
            {
              "who": "basilio",
              "text": "Los fotógrafos. Los compradores."
            },
            {
              "who": "ines",
              "text": "¿Podían tocar las obras?"
            },
            {
              "who": "basilio",
              "text": "¡Por supuesto que no!"
            },
            {
              "who": "ines",
              "text": "(Me acuerdo de ese sillón.)"
            }
          ]
        },
        {
          "id": "d",
          "text": "Al ver la obra sin firma, supe que era otra. La reconocí de inmediato.",
          "press": [
            {
              "who": "ines",
              "text": "¿Comparó el reverso de los bastidores?"
            },
            {
              "who": "basilio",
              "text": "No."
            },
            {
              "who": "ines",
              "text": "¿Examinó las fibras?"
            },
            {
              "who": "basilio",
              "text": "No hacía falta."
            },
            {
              "who": "ines",
              "text": "¿Comparó las grietas de la pintura?"
            },
            {
              "who": "basilio",
              "text": "¡La firma había desaparecido!"
            },
            {
              "who": "ines",
              "text": "Señor Sello. ¿Hizo alguna comprobación física de que se trataba de otro cuadro?"
            },
            {
              "who": "basilio",
              "text": "..."
            },
            {
              "who": "basilio",
              "text": "No."
            },
            {
              "who": "jueza",
              "text": "Entonces tenemos una interpretación de lo que vio, no una identificación material."
            },
            {
              "who": "fiscal",
              "text": "Solicitaré la comparación con el registro anterior."
            }
          ],
          "ends": true
        },
        {
          "id": "e",
          "text": "Por eso denuncié que el original había sido robado.",
          "press": [
            {
              "who": "ines",
              "text": "¿Dónde está el vidrio que recibió de Mara?"
            },
            {
              "who": "basilio",
              "text": "En el depósito. Estará con los otros vidrios."
            },
            {
              "who": "ines",
              "text": "¿Lo revisó?"
            },
            {
              "who": "basilio",
              "text": "No me dedico a conservar vidrios."
            },
            {
              "who": "ines",
              "text": "(Tampoco parece dedicarse a conservar cuadros.)"
            }
          ]
        }
      ]
    },
    "firma": {
      "who": "basilio",
      "title": "Una firma que no se puede confundir",
      "music": "interrogatorio",
      "loopHint": [
        {
          "who": "ines",
          "text": "(¿Tenemos alguna imagen que muestre esa inscripción sin la escalera?)"
        }
      ],
      "statements": [
        {
          "id": "a",
          "text": "Acepto que el soporte pictórico no fue cambiado.",
          "press": [
            {
              "who": "ines",
              "text": "¿Acepta el informe de Irene?"
            },
            {
              "who": "basilio",
              "text": "Sí. Es una buena profesional."
            },
            {
              "who": "ines",
              "text": "Entonces no había otra pintura en la pared."
            },
            {
              "who": "basilio",
              "text": "La tela puede ser la misma. Lo que falta es la firma."
            },
            {
              "who": "jueza",
              "text": "Bien. Hemos pasado de una posible sustracción a un posible daño."
            },
            {
              "who": "fiscal",
              "text": "Debemos establecer si ese daño existió."
            }
          ]
        },
        {
          "id": "b",
          "text": "La inscripción A. Lira solo podía verse sobre la Escalera azul.",
          "press": [
            {
              "who": "ines",
              "text": "¿No podía aparecer en otra imagen?"
            },
            {
              "who": "basilio",
              "text": "¡Era la firma de la pintura!"
            },
            {
              "who": "ines",
              "text": "¿La vio sin el vidrio?"
            },
            {
              "who": "basilio",
              "text": "No hacía falta quitarlo para verla."
            },
            {
              "who": "ines",
              "text": "Eso es lo que estamos discutiendo."
            },
            {
              "who": "basilio",
              "text": "¡Un cuadro no cambia de autor porque se le quite el marco!"
            }
          ],
          "contra": "prueba",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Veamos esta otra imagen!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "prueba"
            },
            {
              "who": "jueza",
              "text": "¿Es una fotografía?"
            },
            {
              "who": "chayo",
              "text": "Sí. La saqué yo.",
              "pos": "defensa"
            },
            {
              "who": "basilio",
              "text": "¿Qué tiene que ver con Lira?"
            },
            {
              "who": "ines",
              "text": "Observe la esquina inferior."
            },
            {
              "who": "basilio",
              "text": "..."
            },
            {
              "who": "jueza",
              "text": "¡También dice A. Lira!"
            },
            {
              "who": "ines",
              "text": "Exactamente."
            },
            {
              "who": "jueza",
              "text": "¿La fotógrafa es pariente del pintor?"
            },
            {
              "who": "chayo",
              "text": "No, Su Señoría.",
              "pos": "defensa"
            },
            {
              "who": "chayo",
              "text": "Y la foto la saqué el mes pasado.",
              "pos": "defensa"
            },
            {
              "who": "fiscal",
              "text": "Aurelio Lira murió hace veinte años."
            },
            {
              "who": "ines",
              "text": "¡Entonces no pudo firmarla!"
            },
            {
              "who": "basilio",
              "text": "..."
            },
            {
              "who": "jueza",
              "text": "¿Cómo aparece la misma inscripción en dos imágenes distintas?"
            }
          ]
        },
        {
          "id": "c",
          "text": "No vi que se utilizara ese vidrio para mostrar otra obra.",
          "press": [
            {
              "who": "ines",
              "text": "¿Estuvo presente durante todas las fotos?"
            },
            {
              "who": "basilio",
              "text": "Yo supervisé el trabajo."
            },
            {
              "who": "ines",
              "text": "¿También las pruebas de reflejo?"
            },
            {
              "who": "basilio",
              "text": "¿Las qué?"
            },
            {
              "who": "ines",
              "text": "(Chayo me explicó que había hecho pruebas antes de fotografiar los lotes.)"
            }
          ]
        },
        {
          "id": "d",
          "text": "La firma desapareció porque Mara manipuló la pintura.",
          "press": [
            {
              "who": "ines",
              "text": "¿Vio que tocara la superficie pintada?"
            },
            {
              "who": "basilio",
              "text": "No."
            },
            {
              "who": "ines",
              "text": "¿Encontró alguna señal de raspado?"
            },
            {
              "who": "basilio",
              "text": "La firma ya no estaba."
            },
            {
              "who": "fiscal",
              "text": "Eso es una observación. No demuestra cómo desapareció."
            }
          ]
        }
      ]
    },
    "sello": {
      "who": "basilio",
      "title": "Una equivocación de buena fe",
      "music": "interrogatorio",
      "loopHint": [
        {
          "who": "ines",
          "text": "(¿Qué sabía el vendedor antes de emitir su certificado?)"
        }
      ],
      "statements": [
        {
          "id": "a",
          "text": "Jamás habría certificado una obra sin estar seguro.",
          "press": [
            {
              "who": "ines",
              "text": "¿Qué significa certificar para usted?"
            },
            {
              "who": "basilio",
              "text": "Dar mi palabra profesional."
            },
            {
              "who": "jueza",
              "text": "¿Por escrito?"
            },
            {
              "who": "basilio",
              "text": "Evidentemente."
            },
            {
              "who": "ines",
              "text": "¿Y si resulta equivocada?"
            },
            {
              "who": "basilio",
              "text": "Todo profesional puede equivocarse."
            },
            {
              "who": "fiscal",
              "text": "Por eso hay condiciones en el contrato."
            }
          ]
        },
        {
          "id": "b",
          "text": "Antes de la venta nadie me advirtió dónde estaba la inscripción.",
          "press": [
            {
              "who": "ines",
              "text": "¿Recibió algún informe de conservación?"
            },
            {
              "who": "basilio",
              "text": "De Irene, sí."
            },
            {
              "who": "ines",
              "text": "¿Lo leyó?"
            },
            {
              "who": "basilio",
              "text": "Naturalmente."
            },
            {
              "who": "ines",
              "text": "¿La conservadora habló de la inscripción?"
            },
            {
              "who": "basilio",
              "text": "No lo recuerdo."
            }
          ],
          "contra": "informe",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Usted recibió esta advertencia en mayo!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "informe"
            },
            {
              "who": "basilio",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "«Inscripción en vidrio. Soporte pictórico sin firma»."
            },
            {
              "who": "ines",
              "text": "Y debajo, su firma de recepción y lectura."
            },
            {
              "who": "basilio",
              "text": "¡Eso no significa que estuviera de acuerdo!"
            },
            {
              "who": "fiscal",
              "text": "Nadie le exigía estar de acuerdo."
            },
            {
              "who": "fiscal",
              "text": "Le exigía no garantizar algo que sabía que no había comprobado."
            },
            {
              "who": "jueza",
              "text": "Testigo. ¿Leyó el informe?"
            },
            {
              "who": "basilio",
              "text": "Sí."
            },
            {
              "who": "jueza",
              "text": "Bien. Eso es lo que necesitábamos establecer."
            }
          ],
          "sigue": true
        },
        {
          "id": "c",
          "text": "Mi certificado solo decía que la obra estaba atribuida a Lira.",
          "press": [
            {
              "who": "ines",
              "text": "¿Solo una atribución?"
            },
            {
              "who": "basilio",
              "text": "Sí."
            },
            {
              "who": "ines",
              "text": "¿No garantizó una firma sobre la pintura?"
            },
            {
              "who": "basilio",
              "text": "¡Por supuesto que no!"
            }
          ],
          "contra": "contrato",
          "contraLines": [
            {
              "who": "ines",
              "text": "¡Eso no dice el documento que entregó a Celia!",
              "bubble": "objecion",
              "pose": "point",
              "anim": "slam",
              "show": "contrato"
            },
            {
              "who": "ines",
              "text": "«He verificado la firma de Aurelio Lira directamente sobre la pintura»."
            },
            {
              "who": "basilio",
              "text": "..."
            },
            {
              "who": "jueza",
              "text": "Esa es una afirmación concreta, señor Sello."
            },
            {
              "who": "fiscal",
              "text": "Y la firmó en agosto. Meses después de recibir el informe."
            },
            {
              "who": "basilio",
              "text": "¡Es una fórmula de venta!"
            },
            {
              "who": "ines",
              "text": "¡Es la garantía por la que la compradora pagó!"
            }
          ],
          "requiere": "b"
        },
        {
          "id": "d",
          "text": "No obtuve ningún beneficio de lo ocurrido.",
          "press": [
            {
              "who": "ines",
              "text": "¿Recibió algún pago?"
            },
            {
              "who": "basilio",
              "text": "Un anticipo. Como en cualquier venta."
            },
            {
              "who": "ines",
              "text": "¿Lo devolvió?"
            },
            {
              "who": "basilio",
              "text": "Hay un robo que resolver."
            },
            {
              "who": "ines",
              "text": "(Precisamente.)"
            }
          ]
        }
      ]
    }
  },
  "INV": {
    "dia1": {
      "start": "locutorio",
      "fecha": "9 de agosto",
      "hora": 580,
      "paso": 30,
      "music": "investigacion",
      "done": {
        "ev": [
          "catalogo",
          "actual",
          "orden",
          "recibo"
        ],
        "flags": [
          "encargo",
          "maraVersion",
          "celiaVersion",
          "selloVersion",
          "irenePresentada"
        ]
      },
      "hints": {
        "catalogo": "(Celia tiene el catálogo de la venta.)",
        "actual": "(Estuardo tiene la foto policial.)",
        "orden": "(Busca la orden en el taller.)",
        "recibo": "(En el taller guardan los recibos.)",
        "encargo": "(Pregunta a Mara por el encargo.)",
        "maraVersion": "(Necesito la versión de Mara.)",
        "celiaVersion": "(La compradora estuvo allí.)",
        "selloVersion": "(Habla con el dueño.)",
        "irenePresentada": "(Visita a la profesora de Mara.)"
      },
      "places": {
        "locutorio": {
          "name": "Centro de detención",
          "moves": [
            "galeria",
            "tallerMarco",
            "comisaria",
            "oficina"
          ],
          "people": [
            {
              "who": "mara"
            }
          ],
          "enter": [
            {
              "who": "mara",
              "text": "¿Trajo la foto?"
            },
            {
              "who": "ines",
              "text": "¿Qué foto?"
            },
            {
              "who": "mara",
              "text": "La de ayer. La que faltaba enmarcar."
            },
            {
              "who": "chayo",
              "text": "Está en mi casa. No venimos por eso, Mara."
            },
            {
              "who": "mara",
              "text": "Ah. Perdón. Pensé que..."
            },
            {
              "who": "ines",
              "text": "Soy Justo Valdivia, defensor público."
            },
            {
              "who": "mara",
              "text": "Sí. Chayo me lo dijo ayer."
            },
            {
              "who": "ines",
              "text": "Me asignaron tu defensa esta mañana."
            },
            {
              "who": "mara",
              "text": "..."
            },
            {
              "who": "mara",
              "text": "¿Me va a costar mucha plata?"
            },
            {
              "who": "ines",
              "text": "No."
            },
            {
              "who": "mara",
              "text": "¿Y el marco?"
            },
            {
              "who": "chayo",
              "text": "¡Mara! Olvídate del marco."
            },
            {
              "who": "mara",
              "text": "Pero si lo dejé a medias."
            },
            {
              "who": "ines",
              "text": "Chayo no te va a cobrar por eso."
            },
            {
              "who": "chayo",
              "text": "Ni yo ni nadie."
            },
            {
              "who": "mara",
              "text": "Ah."
            },
            {
              "who": "mara",
              "text": "Qué bueno."
            }
          ],
          "talk": [
            {
              "id": "m_oficio",
              "who": "mara",
              "t": "Tu trabajo",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Hace cuánto trabajas con cuadros?"
                },
                {
                  "who": "mara",
                  "text": "Desde chica. Mi mamá tenía un taller."
                },
                {
                  "who": "chayo",
                  "text": "¿El de la calle Victoria?"
                },
                {
                  "who": "mara",
                  "text": "Sí. Todavía está, pero lo atiendo yo."
                },
                {
                  "who": "ines",
                  "text": "¿Haces todo sola?"
                },
                {
                  "who": "mara",
                  "text": "Casi todo. Irene me enseñó conservación."
                },
                {
                  "who": "ines",
                  "text": "¿Irene?"
                },
                {
                  "who": "mara",
                  "text": "Mi profesora. Dice que una reparación buena es la que no se nota."
                },
                {
                  "who": "chayo",
                  "text": "¿Y el marco de mi foto?"
                },
                {
                  "who": "mara",
                  "text": "Ese sí se tiene que notar. Si no, ¿para qué se lo hice?"
                },
                {
                  "who": "chayo",
                  "text": "Ja."
                },
                {
                  "who": "mara",
                  "text": "Yo quiero que se vean bonitos. No que parezcan caros."
                }
              ]
            },
            {
              "id": "m_enc",
              "who": "mara",
              "t": "El encargo",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Qué te pidió Basilio ayer?"
                },
                {
                  "who": "mara",
                  "text": "Retirar el vidrio del lote seis."
                },
                {
                  "who": "ines",
                  "text": "¿Por qué?"
                },
                {
                  "who": "mara",
                  "text": "Reflejaba mucho. Había que mandarlo a revisar."
                },
                {
                  "who": "ines",
                  "text": "¿El cuadro también?"
                },
                {
                  "who": "mara",
                  "text": "No. El bastidor tenía que quedarse en la sala."
                },
                {
                  "who": "ines",
                  "text": "¿Tienes la orden?"
                },
                {
                  "who": "mara",
                  "text": "En el taller. Guardamos las copias por número."
                },
                {
                  "who": "ines",
                  "text": "¿Y él recibió el vidrio?"
                },
                {
                  "who": "mara",
                  "text": "Sí. En su oficina. Me firmó el recibo."
                },
                {
                  "who": "mara",
                  "text": "Todavía me hizo esperar porque no encontraba el lápiz.",
                  "flag": "encargo"
                }
              ]
            },
            {
              "id": "m_ver",
              "who": "mara",
              "t": "La acusación",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Cuándo se dieron cuenta de que faltaba la firma?"
                },
                {
                  "who": "mara",
                  "text": "Yo no estaba. Me llamaron para que volviera."
                },
                {
                  "who": "ines",
                  "text": "¿Qué te dijeron?"
                },
                {
                  "who": "mara",
                  "text": "Que había cambiado el cuadro por una copia."
                },
                {
                  "who": "ines",
                  "text": "¿Y qué respondiste?"
                },
                {
                  "who": "mara",
                  "text": "Que yo no había sacado el cuadro."
                },
                {
                  "who": "mara",
                  "text": "Basilio dijo que me habían visto llevándomelo."
                },
                {
                  "who": "chayo",
                  "text": "¿Quién?"
                },
                {
                  "who": "mara",
                  "text": "La señora que compró el lote."
                },
                {
                  "who": "ines",
                  "text": "¿Qué llevabas?"
                },
                {
                  "who": "mara",
                  "text": "El vidrio con su marco de transporte. Nada de tela."
                },
                {
                  "who": "ines",
                  "text": "¿Y la firma?"
                },
                {
                  "who": "mara",
                  "text": "No sé. Yo miraba los bordes. No estaba leyendo el cuadro."
                },
                {
                  "who": "mara",
                  "text": "Si esto sale en el diario no me van a confiar ni una foto de carné.",
                  "flag": "maraVersion"
                },
                {
                  "who": "chayo",
                  "text": "Mi foto todavía te la confío."
                },
                {
                  "who": "mara",
                  "text": "..."
                },
                {
                  "who": "mara",
                  "text": "Gracias."
                }
              ]
            }
          ],
          "examine": [],
          "present": {
            "mara": {
              "credencial": [
                {
                  "who": "mara",
                  "text": "¿Ese marco se lo hice yo?"
                },
                {
                  "who": "ines",
                  "text": "No."
                },
                {
                  "who": "mara",
                  "text": "Ya decía yo."
                },
                {
                  "who": "ines",
                  "text": "..."
                }
              ],
              "default": [
                {
                  "who": "mara",
                  "text": "No sabría decirle nada de eso."
                }
              ]
            }
          }
        },
        "galeria": {
          "name": "Galería El Marco",
          "moves": [
            "locutorio",
            "tallerMarco",
            "comisaria",
            "despachoSello",
            "oficina"
          ],
          "people": [
            {
              "who": "celia"
            }
          ],
          "enter": [
            {
              "who": "celia",
              "text": "¡Señorita!"
            },
            {
              "who": "chayo",
              "text": "Señora Celia."
            },
            {
              "who": "celia",
              "text": "¿Se acuerda de mí?"
            },
            {
              "who": "chayo",
              "text": "Claro. Compró el lote seis."
            },
            {
              "who": "celia",
              "text": "Compré, no me lo entregaron."
            },
            {
              "who": "ines",
              "text": "Ah."
            },
            {
              "who": "celia",
              "text": "Señor, ¿usted trabaja aquí?"
            },
            {
              "who": "ines",
              "text": "Soy abogado."
            },
            {
              "who": "celia",
              "text": "Mejor. ¿Cuándo me devuelven mi plata?"
            },
            {
              "who": "ines",
              "text": "No soy abogado de la galería."
            },
            {
              "who": "celia",
              "text": "Entonces, ¿de qué lado está?"
            },
            {
              "who": "ines",
              "text": "De la muchacha que detuvieron."
            },
            {
              "who": "celia",
              "text": "Ah."
            },
            {
              "who": "celia",
              "text": "..."
            },
            {
              "who": "celia",
              "text": "Igual puede escucharme."
            }
          ],
          "talk": [
            {
              "id": "a_compra",
              "who": "celia",
              "t": "La compra",
              "lines": [
                {
                  "who": "celia",
                  "text": "Yo no compro por impulso. Nunca."
                },
                {
                  "who": "ines",
                  "text": "Entiendo."
                },
                {
                  "who": "celia",
                  "text": "Traje un presupuesto, una cinta de medir y un listado."
                },
                {
                  "who": "chayo",
                  "text": "¿Y el lote seis?"
                },
                {
                  "who": "celia",
                  "text": "Ese lo compré porque me gustó."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "celia",
                  "text": "¡No por impulso! Me gustó después de revisar el listado."
                },
                {
                  "who": "ines",
                  "text": "¿Le dijeron de quién era la obra?"
                },
                {
                  "who": "celia",
                  "text": "Aurelio Lira. La vi en el catálogo."
                },
                {
                  "who": "celia",
                  "text": "Aquí. Lote seis.",
                  "evidence": "catalogo"
                },
                {
                  "who": "chayo",
                  "text": "La escalera azul."
                },
                {
                  "who": "celia",
                  "text": "Es para el comedor. Mi marido dice que ya tenemos una escalera."
                },
                {
                  "who": "ines",
                  "text": "¿En el comedor?"
                },
                {
                  "who": "celia",
                  "text": "¡En la casa! No entiende de decoración."
                }
              ]
            },
            {
              "id": "a_vio",
              "who": "celia",
              "t": "Lo que vio",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Vio salir a Mara con el cuadro?"
                },
                {
                  "who": "celia",
                  "text": "Sí. Iba hacia las oficinas con un marco enorme, envuelto."
                },
                {
                  "who": "ines",
                  "text": "¿Vio la pintura?"
                },
                {
                  "who": "celia",
                  "text": "No. Estaba envuelto."
                },
                {
                  "who": "ines",
                  "text": "¿Por qué pensó que era el lote seis?"
                },
                {
                  "who": "celia",
                  "text": "Era de ese tamaño. Y la vi trabajando delante del lote."
                },
                {
                  "who": "ines",
                  "text": "¿Cuándo vio que no tenía firma?"
                },
                {
                  "who": "celia",
                  "text": "Cuando volví a mirar la pared."
                },
                {
                  "who": "chayo",
                  "text": "¿La escalera seguía ahí?"
                },
                {
                  "who": "celia",
                  "text": "Sí. Pero no era MI escalera."
                },
                {
                  "who": "ines",
                  "text": "¿Cómo lo sabe?"
                },
                {
                  "who": "celia",
                  "text": "Porque la mía tenía firma."
                },
                {
                  "who": "celia",
                  "text": "Una obra de Lira no deja de ser de Lira porque a alguien se le ocurra cambiarla.",
                  "flag": "celiaVersion"
                }
              ]
            },
            {
              "id": "a_gusto",
              "who": "celia",
              "t": "La escalera",
              "lines": [
                {
                  "who": "chayo",
                  "text": "¿Conoce otras obras de Lira?"
                },
                {
                  "who": "celia",
                  "text": "Una en el museo. Otra en una revista."
                },
                {
                  "who": "ines",
                  "text": "¿Y esta?"
                },
                {
                  "who": "celia",
                  "text": "Esta me gustó antes de saber quién la había pintado."
                },
                {
                  "who": "celia",
                  "text": "Pero mi marido dijo que si iba a gastar tanto, por lo menos fuera algo conocido."
                },
                {
                  "who": "ines",
                  "text": "Ah."
                },
                {
                  "who": "celia",
                  "text": "¿Sabe qué es lo peor?"
                },
                {
                  "who": "ines",
                  "text": "¿Qué?"
                },
                {
                  "who": "celia",
                  "text": "Ahora me pregunta por el cuadro todos los días."
                },
                {
                  "who": "celia",
                  "text": "Nunca le había interesado tanto la pintura."
                }
              ]
            }
          ],
          "examine": [
            {
              "id": "cuadro",
              "t": "Lote seis",
              "area": [
                15,
                20,
                140,
                105
              ],
              "lines": [
                {
                  "who": "chayo",
                  "text": "La policía dejó el cuadro en la sala."
                },
                {
                  "who": "ines",
                  "text": "Es la misma escalera que vi ayer."
                },
                {
                  "who": "chayo",
                  "text": "Eso parece."
                },
                {
                  "who": "celia",
                  "text": "¡Pero falta la firma!"
                },
                {
                  "who": "ines",
                  "text": "Sí, señora Celia."
                }
              ]
            },
            {
              "id": "lote7",
              "t": "Otro cuadro",
              "area": [
                184,
                17,
                58,
                80
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Qué es eso?"
                },
                {
                  "who": "chayo",
                  "text": "Una naturaleza muerta."
                },
                {
                  "who": "ines",
                  "text": "Parece una empanada."
                },
                {
                  "who": "chayo",
                  "text": "Es una pera."
                },
                {
                  "who": "ines",
                  "text": "Ah."
                },
                {
                  "who": "chayo",
                  "text": "¿Quieres una empanada?"
                },
                {
                  "who": "ines",
                  "text": "Sí."
                },
                {
                  "who": "chayo",
                  "text": "Ya. Cuando salgamos."
                }
              ]
            },
            {
              "id": "banco",
              "t": "Banco",
              "area": [
                8,
                121,
                90,
                30
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "Hay un banquito."
                },
                {
                  "who": "chayo",
                  "text": "No te sientes. Tiene un número."
                },
                {
                  "who": "ines",
                  "text": "¿También lo venden?"
                },
                {
                  "who": "chayo",
                  "text": "Parece."
                },
                {
                  "who": "ines",
                  "text": "(¿La silla de mi oficina será una obra de arte?)"
                }
              ]
            }
          ],
          "present": {
            "celia": {
              "catalogo": [
                {
                  "who": "celia",
                  "text": "Mire la esquina inferior. Eso fue lo que me ofrecieron."
                },
                {
                  "who": "ines",
                  "text": "Lo veo."
                }
              ],
              "default": [
                {
                  "who": "celia",
                  "text": "¿Eso sirve para que me devuelvan mi plata?"
                },
                {
                  "who": "ines",
                  "text": "Todavía no lo sé."
                }
              ]
            }
          },
          "bg": "galeriaFirma"
        },
        "tallerMarco": {
          "name": "Taller Marco · calle Victoria",
          "moves": [
            "locutorio",
            "galeria",
            "comisaria",
            "oficina"
          ],
          "people": [
            {
              "who": "irene"
            }
          ],
          "enter": [
            {
              "who": "irene",
              "text": "¿Traen algo para enmarcar?"
            },
            {
              "who": "chayo",
              "text": "Venimos por Mara."
            },
            {
              "who": "irene",
              "text": "Ah. Cierren la puerta con cuidado."
            },
            {
              "who": "ines",
              "text": "Claro."
            },
            {
              "who": "irene",
              "text": "No, con cuidado de verdad."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "irene",
              "text": "Ese marco que tiene detrás suyo lleva dos días secándose."
            },
            {
              "who": "ines",
              "text": "¡Ah!"
            },
            {
              "who": "chayo",
              "text": "Justo, quédate ahí."
            },
            {
              "who": "irene",
              "text": "Irene Veta. Yo trabajaba con la mamá de Mara."
            },
            {
              "who": "ines",
              "text": "Justo Valdivia."
            },
            {
              "who": "irene",
              "text": "Ya. El abogado."
            },
            {
              "who": "irene",
              "text": "Si viene a buscar papeles, no ponga las manos donde hay cola."
            }
          ],
          "talk": [
            {
              "id": "v_prof",
              "who": "irene",
              "t": "Mara",
              "lines": [
                {
                  "who": "irene",
                  "text": "Es buena para el trabajo. Se fija en las esquinas."
                },
                {
                  "who": "ines",
                  "text": "¿Y en las firmas?"
                },
                {
                  "who": "irene",
                  "text": "No necesariamente. El que viene por un marco no siempre le cuenta la historia del cuadro."
                },
                {
                  "who": "chayo",
                  "text": "¿Ella hizo el marco de mi foto?"
                },
                {
                  "who": "irene",
                  "text": "Sí. Con un retazo que guardaba desde hace meses."
                },
                {
                  "who": "irene",
                  "text": "Le dije que lo vendiera."
                },
                {
                  "who": "chayo",
                  "text": "¿Y qué dijo?"
                },
                {
                  "who": "irene",
                  "text": "Que le gustaba la foto."
                },
                {
                  "who": "chayo",
                  "text": "..."
                },
                {
                  "who": "irene",
                  "text": "Tiene esa costumbre."
                },
                {
                  "who": "ines",
                  "text": "¿Cuál?"
                },
                {
                  "who": "irene",
                  "text": "Dejar cosas bonitas sin cobrar todo lo que valen."
                },
                {
                  "who": "ines",
                  "text": "Entiendo.",
                  "flag": "irenePresentada"
                }
              ]
            },
            {
              "id": "v_sello",
              "who": "irene",
              "t": "La galería",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Ha trabajado con Basilio?"
                },
                {
                  "who": "irene",
                  "text": "Hace años. Me pide informes de conservación."
                },
                {
                  "who": "ines",
                  "text": "¿Conocía el lote seis?"
                },
                {
                  "who": "irene",
                  "text": "Sí. Lo revisé en mayo."
                },
                {
                  "who": "ines",
                  "text": "¿Tiene el informe?"
                },
                {
                  "who": "irene",
                  "text": "El archivo está en mi casa. No quiero afirmar algo de memoria."
                },
                {
                  "who": "ines",
                  "text": "¿Podría buscarlo?"
                },
                {
                  "who": "irene",
                  "text": "Si me dice qué necesita comprobar, sí."
                }
              ]
            }
          ],
          "examine": [
            {
              "id": "carpeta",
              "t": "Archivador",
              "area": [
                188,
                15,
                53,
                119
              ],
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Puedo ver el archivador?"
                },
                {
                  "who": "irene",
                  "text": "Orden de trabajo número catorce. Segundo separador."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "irene",
                  "text": "El segundo, joven."
                },
                {
                  "who": "ines",
                  "text": "Aquí está. Retirar vidrio, mantener bastidor.",
                  "evidence": "orden"
                },
                {
                  "who": "irene",
                  "text": "Mara guarda las copias por si hay problemas con el cobro."
                },
                {
                  "who": "ines",
                  "text": "¿Y el recibo?"
                },
                {
                  "who": "irene",
                  "text": "Pegado detrás."
                },
                {
                  "who": "ines",
                  "text": "Recibido por Basilio Sello. Catorce veinticinco.",
                  "evidence": "recibo"
                },
                {
                  "who": "chayo",
                  "text": "Entonces tenemos constancia de lo que entregó."
                }
              ]
            },
            {
              "id": "marcos",
              "t": "Marcos",
              "area": [
                25,
                30,
                125,
                50
              ],
              "lines": [
                {
                  "who": "chayo",
                  "text": "¡Mira ese verde!"
                },
                {
                  "who": "ines",
                  "text": "No."
                },
                {
                  "who": "chayo",
                  "text": "Ni siquiera te dije para qué."
                },
                {
                  "who": "ines",
                  "text": "Para mi oficina."
                },
                {
                  "who": "chayo",
                  "text": "¡Eres buen adivino!"
                },
                {
                  "who": "irene",
                  "text": "Si quiere le hacemos uno a la medida de la credencial."
                },
                {
                  "who": "ines",
                  "text": "No, gracias."
                },
                {
                  "who": "irene",
                  "text": "Es gratis si me deja elegir el color."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "chayo",
                  "text": "Está pensando en aceptarlo."
                }
              ]
            }
          ],
          "bg": "tallerFirma"
        },
        "comisaria": {
          "name": "Comisaría",
          "moves": [
            "locutorio",
            "galeria",
            "tallerMarco",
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
              "text": "¡Valdivia! Esta vez no hay autopsia."
            },
            {
              "who": "ines",
              "text": "Menos mal."
            },
            {
              "who": "eduardo",
              "text": "Pero tengo tres personas que dicen haber perdido el mismo cuadro."
            },
            {
              "who": "ines",
              "text": "¿Tres?"
            },
            {
              "who": "eduardo",
              "text": "La compradora, el dueño y la aseguradora."
            },
            {
              "who": "ines",
              "text": "Ah."
            },
            {
              "who": "eduardo",
              "text": "..."
            },
            {
              "who": "eduardo",
              "text": "La aseguradora no lo perdió."
            },
            {
              "who": "ines",
              "text": "Entiendo."
            },
            {
              "who": "eduardo",
              "text": "Estoy tratando de ordenar las declaraciones."
            }
          ],
          "talk": [
            {
              "id": "d_foto",
              "who": "eduardo",
              "t": "La foto policial",
              "lines": [
                {
                  "who": "eduardo",
                  "text": "La denunciante dice que la pintura de Lira ya no está."
                },
                {
                  "who": "ines",
                  "text": "¿Y qué hay en la pared?"
                },
                {
                  "who": "eduardo",
                  "text": "Esto. La escalera azul sin firma.",
                  "evidence": "actual"
                },
                {
                  "who": "chayo",
                  "text": "¿Pueden distinguir una copia?"
                },
                {
                  "who": "eduardo",
                  "text": "No soy perito en arte. Solicité una comparación."
                },
                {
                  "who": "ines",
                  "text": "¿Entre qué obras?"
                },
                {
                  "who": "eduardo",
                  "text": "La de la pared y una imagen anterior con suficiente detalle."
                },
                {
                  "who": "ines",
                  "text": "Entiendo."
                },
                {
                  "who": "eduardo",
                  "text": "De momento, la desaparición de la firma es el principal indicio de sustitución."
                }
              ]
            },
            {
              "id": "d_det",
              "who": "eduardo",
              "t": "La detención",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Encontraron un cuadro en el taller?"
                },
                {
                  "who": "eduardo",
                  "text": "No. Revisaron los encargos pendientes. Ninguno corresponde al lote seis."
                },
                {
                  "who": "ines",
                  "text": "¿Entonces en qué se basa la detención?"
                },
                {
                  "who": "eduardo",
                  "text": "La denuncia de Sello, la testigo que la vio salir y el cambio en el cuadro."
                },
                {
                  "who": "ines",
                  "text": "¿Alguna grabación?"
                },
                {
                  "who": "eduardo",
                  "text": "No. La galería no tiene cámara en la sala."
                },
                {
                  "who": "eduardo",
                  "text": "Tenemos que trabajar con lo que sí existe."
                },
                {
                  "who": "ines",
                  "text": "Bien."
                }
              ]
            }
          ],
          "examine": []
        },
        "despachoSello": {
          "name": "Galería · oficina de Sello",
          "moves": [
            "galeria",
            "tallerMarco",
            "oficina"
          ],
          "people": [
            {
              "who": "basilio"
            }
          ],
          "enter": [
            {
              "who": "basilio",
              "text": "¡Adelante! ¿Compran, venden o tasan?"
            },
            {
              "who": "ines",
              "text": "Defiendo a Mara Marco."
            },
            {
              "who": "basilio",
              "text": "..."
            },
            {
              "who": "basilio",
              "text": "Entonces siéntese."
            },
            {
              "who": "chayo",
              "text": "¿Puedo dejar aquí mi bolso?"
            },
            {
              "who": "basilio",
              "text": "En el piso. Ese sillón es de época."
            },
            {
              "who": "chayo",
              "text": "Ah."
            },
            {
              "who": "basilio",
              "text": "No hay que tocar la tapicería."
            },
            {
              "who": "ines",
              "text": "¿Y usted se sienta?"
            },
            {
              "who": "basilio",
              "text": "Yo sé sentarme."
            },
            {
              "who": "ines",
              "text": "(He venido a que me expliquen hasta cómo sentarme.)"
            }
          ],
          "talk": [
            {
              "id": "b_rel",
              "who": "basilio",
              "t": "La obra",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Desde cuándo tenía la Escalera azul?"
                },
                {
                  "who": "basilio",
                  "text": "Mayo. La adquirí en una liquidación."
                },
                {
                  "who": "ines",
                  "text": "¿Y quién confirmó la autoría?"
                },
                {
                  "who": "basilio",
                  "text": "Yo mismo. Llevo veinte años en esto."
                },
                {
                  "who": "ines",
                  "text": "¿Conocía al pintor?"
                },
                {
                  "who": "basilio",
                  "text": "No personalmente. Murió antes de que yo abriera la galería."
                },
                {
                  "who": "chayo",
                  "text": "Pero hizo revisar la obra, ¿verdad?"
                },
                {
                  "who": "basilio",
                  "text": "Por motivos de conservación. Nada que ver con la autoría."
                },
                {
                  "who": "ines",
                  "text": "¿Conservación?"
                },
                {
                  "who": "basilio",
                  "text": "El marco tenía problemas."
                },
                {
                  "who": "ines",
                  "text": "¿Y qué le pidió a Mara?"
                },
                {
                  "who": "basilio",
                  "text": "Revisar el vidrio. El cuadro debía quedarse como estaba."
                },
                {
                  "who": "ines",
                  "text": "Entiendo.",
                  "flag": "selloVersion"
                }
              ]
            },
            {
              "id": "b_den",
              "who": "basilio",
              "t": "La denuncia",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Qué vio después del trabajo?"
                },
                {
                  "who": "basilio",
                  "text": "El cuadro sin firma."
                },
                {
                  "who": "ines",
                  "text": "¿Lo examinó de cerca?"
                },
                {
                  "who": "basilio",
                  "text": "Por supuesto. Un Lira no se vende sin una firma."
                },
                {
                  "who": "ines",
                  "text": "¿Y denunció que el original había sido sustraído?"
                },
                {
                  "who": "basilio",
                  "text": "¡Claro! Yo no voy a vender una reproducción."
                },
                {
                  "who": "chayo",
                  "text": "¿Le devolvió la plata a Celia?"
                },
                {
                  "who": "basilio",
                  "text": "Todavía no corresponde. Hay una investigación en curso."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "basilio",
                  "text": "La galería también es víctima, abogado."
                }
              ]
            },
            {
              "id": "b_mar",
              "who": "basilio",
              "t": "Mara",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Por qué la contrató?"
                },
                {
                  "who": "basilio",
                  "text": "Es barata."
                },
                {
                  "who": "chayo",
                  "text": "¿Y buena?"
                },
                {
                  "who": "basilio",
                  "text": "Es barata y buena."
                },
                {
                  "who": "ines",
                  "text": "¿Alguna vez le había faltado algo antes?"
                },
                {
                  "who": "basilio",
                  "text": "No."
                },
                {
                  "who": "ines",
                  "text": "¿Y por qué estaba tan seguro de que fue ella?"
                },
                {
                  "who": "basilio",
                  "text": "Porque fue la que trabajó en el cuadro."
                },
                {
                  "who": "basilio",
                  "text": "No se necesita una carrera de derecho para entenderlo."
                },
                {
                  "who": "ines",
                  "text": "(La carrera me enseñó justamente a no entenderlo así.)"
                }
              ]
            }
          ],
          "examine": [],
          "present": {
            "basilio": {
              "orden": [
                {
                  "who": "basilio",
                  "text": "Sí, esa orden es mía."
                },
                {
                  "who": "ines",
                  "text": "¿Autorizó retirar el vidrio?"
                },
                {
                  "who": "basilio",
                  "text": "El vidrio, no la obra."
                }
              ],
              "default": [
                {
                  "who": "basilio",
                  "text": "No veo la relación con mi cuadro."
                }
              ]
            }
          },
          "bg": "despachoFirma"
        },
        "oficina": {
          "name": "Defensoría",
          "moves": [
            "locutorio",
            "galeria",
            "tallerMarco",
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
              "text": "¿Sabes qué me da rabia?"
            },
            {
              "who": "ines",
              "text": "¿Qué?"
            },
            {
              "who": "chayo",
              "text": "Mara no cobró el marco de mi foto."
            },
            {
              "who": "ines",
              "text": "Sí."
            },
            {
              "who": "chayo",
              "text": "Y ahora todo el mundo va a decir que no se le puede confiar nada."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "ines",
              "text": "Mañana hay que empezar por demostrar qué llevaba cuando salió."
            },
            {
              "who": "chayo",
              "text": "Ya. ¿Me ayudas a revisar las fotos después?"
            },
            {
              "who": "ines",
              "text": "Sí."
            }
          ],
          "talk": [
            {
              "id": "c_foto",
              "who": "chayo",
              "t": "La foto",
              "lines": [
                {
                  "who": "chayo",
                  "text": "No quiero venderla todavía."
                },
                {
                  "who": "ines",
                  "text": "¿Por qué?"
                },
                {
                  "who": "chayo",
                  "text": "La señora Celia dijo que estaba demasiado oscura."
                },
                {
                  "who": "ines",
                  "text": "A mí me gusta."
                },
                {
                  "who": "chayo",
                  "text": "A ti te gusta porque eres el de la esquina."
                },
                {
                  "who": "ines",
                  "text": "¡Ni siquiera se me ve la cara!"
                },
                {
                  "who": "chayo",
                  "text": "Exacto."
                },
                {
                  "who": "ines",
                  "text": "..."
                },
                {
                  "who": "chayo",
                  "text": "Estoy molestando."
                },
                {
                  "who": "chayo",
                  "text": "Quiero volver a llevarla al taller cuando salga Mara."
                },
                {
                  "who": "ines",
                  "text": "Bien."
                }
              ]
            }
          ],
          "examine": []
        }
      },
      "end": [
        {
          "who": "chayo",
          "text": "Tengo que ordenar las fotos de la subasta.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Y yo el expediente.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "¿Te acuerdas del precio que levantaste?",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "No quiero hablar de eso.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Cinco mil pesos por un marco vacío.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Es de madera.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Te voy a imprimir una foto de tus cinco mil pesos.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Muy graciosa.",
          "pos": "oficina"
        }
      ]
    },
    "dia2": {
      "start": "oficina",
      "fecha": "10 de agosto",
      "hora": 790,
      "paso": 25,
      "music": "investigacion",
      "done": {
        "ev": [
          "ficha",
          "comparacion",
          "prueba",
          "contrato",
          "deposito",
          "devolucion"
        ],
        "flags": [
          "maraVuelve",
          "solicitaInforme"
        ]
      },
      "hints": {
        "ficha": "(Irene tiene el registro de mayo.)",
        "comparacion": "(Presenta la ficha antigua a Estuardo.)",
        "prueba": "(Revisa las imágenes de Chayo.)",
        "contrato": "(Celia tiene el documento de venta.)",
        "deposito": "(Pregunta a Celia por el pago.)",
        "devolucion": "(Las condiciones están con el certificado.)",
        "celiaAyuda": "(Muestra a Celia la foto de prueba.)",
        "maraVuelve": "(Visita a Mara.)",
        "solicitaInforme": "(Pide a Irene que localice el informe original.)"
      },
      "places": {
        "oficina": {
          "name": "Defensoría",
          "moves": [
            "tallerMarco",
            "galeria",
            "comisaria",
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
              "text": "Encontré las fotos que hice antes de la subasta."
            },
            {
              "who": "ines",
              "text": "¿Del cuadro?"
            },
            {
              "who": "chayo",
              "text": "De los lotes. Y las pruebas que saqué con Mara."
            },
            {
              "who": "ines",
              "text": "¿Pruebas?"
            },
            {
              "who": "chayo",
              "text": "Para ver los reflejos. Usamos un vidrio prestado."
            },
            {
              "who": "ines",
              "text": "Ah."
            },
            {
              "who": "chayo",
              "text": "La mía estaba al lado. La usamos un rato."
            },
            {
              "who": "ines",
              "text": "¿Y las fotos?"
            },
            {
              "who": "chayo",
              "text": "Acá. En la pantalla."
            }
          ],
          "talk": [
            {
              "id": "c_arch",
              "who": "chayo",
              "t": "Las fotos originales",
              "lines": [
                {
                  "who": "chayo",
                  "text": "Esta es mi foto. Debajo del vidrio del lote seis."
                },
                {
                  "who": "ines",
                  "text": "¿Por qué la pusiste ahí?"
                },
                {
                  "who": "chayo",
                  "text": "Mara me prestó el vidrio para ver si me servía uno del mismo tamaño."
                },
                {
                  "who": "chayo",
                  "text": "Se veía llena de reflejos. No la usé en el catálogo."
                },
                {
                  "who": "ines",
                  "text": "¿Tienes la imagen completa?"
                },
                {
                  "who": "chayo",
                  "text": "Sí. Mira."
                },
                {
                  "who": "chayo",
                  "text": "Te guardo una copia sin recorte.",
                  "evidence": "prueba"
                },
                {
                  "who": "ines",
                  "text": "Gracias."
                },
                {
                  "who": "chayo",
                  "text": "No mires mucho la esquina izquierda."
                },
                {
                  "who": "ines",
                  "text": "¿Por qué?"
                },
                {
                  "who": "chayo",
                  "text": "Sale mi zapato."
                },
                {
                  "who": "ines",
                  "text": "..."
                }
              ]
            }
          ],
          "examine": []
        },
        "tallerMarco": {
          "name": "Taller Marco",
          "moves": [
            "oficina",
            "galeria",
            "comisaria",
            "locutorio"
          ],
          "people": [
            {
              "who": "irene"
            }
          ],
          "enter": [
            {
              "who": "irene",
              "text": "Aquí está la carpeta."
            },
            {
              "who": "ines",
              "text": "¿La encontró?"
            },
            {
              "who": "irene",
              "text": "Me quedó bajo una caja de fotos."
            },
            {
              "who": "irene",
              "text": "Mire, están ordenadas por fecha."
            },
            {
              "who": "chayo",
              "text": "¡Qué maravilla!"
            },
            {
              "who": "ines",
              "text": "¿Qué?"
            },
            {
              "who": "chayo",
              "text": "Alguien que ordena las fotos."
            },
            {
              "who": "ines",
              "text": "..."
            }
          ],
          "talk": [
            {
              "id": "v_ficha",
              "who": "irene",
              "t": "Registro del lote seis",
              "lines": [
                {
                  "who": "irene",
                  "text": "Mayo, tres. La fotografié antes de que se ofreciera a la venta."
                },
                {
                  "who": "ines",
                  "text": "¿Qué documentó?"
                },
                {
                  "who": "irene",
                  "text": "El tejido, los bordes, la reparación del reverso y las grietas."
                },
                {
                  "who": "ines",
                  "text": "¿Le sirve a un perito para comparar?"
                },
                {
                  "who": "irene",
                  "text": "Sí. Son imágenes de alta resolución, con escala."
                },
                {
                  "who": "irene",
                  "text": "Llévese la copia.",
                  "evidence": "ficha"
                },
                {
                  "who": "chayo",
                  "text": "¿Usted podría revisar la obra actual?"
                },
                {
                  "who": "irene",
                  "text": "Si me autorizan a acceder al lote, sí."
                },
                {
                  "who": "ines",
                  "text": "Voy a pedirlo al investigador."
                }
              ]
            },
            {
              "id": "v_informe",
              "who": "irene",
              "t": "Informe de conservación",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Le entregó un informe a Basilio?"
                },
                {
                  "who": "irene",
                  "text": "Sí. Ese mismo día."
                },
                {
                  "who": "ines",
                  "text": "¿Tiene una copia?"
                },
                {
                  "who": "irene",
                  "text": "Tengo las fotos del registro aquí. El original firmado está en el archivo."
                },
                {
                  "who": "ines",
                  "text": "Necesito saber qué se le informó antes de la venta."
                },
                {
                  "who": "irene",
                  "text": "Voy a pedir que lo saquen. Se lo entregaré al detective antes de la audiencia."
                },
                {
                  "who": "ines",
                  "text": "Muchas gracias.",
                  "flag": "solicitaInforme"
                }
              ]
            }
          ],
          "examine": [],
          "present": {
            "irene": {
              "prueba": [
                {
                  "who": "irene",
                  "text": "Esa foto es de ayer. ¿Cierto?"
                },
                {
                  "who": "ines",
                  "text": "Sí."
                },
                {
                  "who": "irene",
                  "text": "Guárdela. Puede servir para comparar con el lote."
                }
              ],
              "default": [
                {
                  "who": "irene",
                  "text": "Para hablar de un cuadro necesito saber cuál es."
                }
              ]
            }
          },
          "bg": "tallerFirma"
        },
        "comisaria": {
          "name": "Comisaría",
          "moves": [
            "oficina",
            "tallerMarco",
            "galeria",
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
              "text": "¿Trajo algo para comparar?"
            },
            {
              "who": "ines",
              "text": "Estamos buscando el registro anterior."
            },
            {
              "who": "eduardo",
              "text": "Bien. Ya tenemos permiso para que lo revise una especialista."
            },
            {
              "who": "eduardo",
              "text": "El fiscal también quiere saber si existe realmente un cuadro robado."
            }
          ],
          "talk": [],
          "examine": [],
          "present": {
            "eduardo": {
              "ficha": [
                {
                  "who": "ines",
                  "text": "Irene Veta fotografió el lote en mayo."
                },
                {
                  "who": "eduardo",
                  "text": "Ah, la conservadora."
                },
                {
                  "who": "ines",
                  "text": "Chayo también tiene la foto de catálogo, tomada antes de la venta."
                },
                {
                  "who": "eduardo",
                  "text": "Incluiremos esa imagen. Necesitamos verificar que es la misma de entonces."
                },
                {
                  "who": "ines",
                  "text": "¿Puede comparar este registro con la obra que quedó en la sala?"
                },
                {
                  "who": "eduardo",
                  "text": "Sí. Le voy a pedir que venga y lo haga con nosotros."
                },
                {
                  "who": null,
                  "text": "Más tarde. La especialista concluye la comparación."
                },
                {
                  "who": "eduardo",
                  "text": "Coinciden el patrón de pinceladas y las grietas con la foto del catálogo; el reverso, con el registro de mayo.",
                  "evidence": "comparacion"
                },
                {
                  "who": "eduardo",
                  "text": "No hay indicios de sustitución ni de raspado."
                },
                {
                  "who": "ines",
                  "text": "Entonces el cuadro no se cambió."
                },
                {
                  "who": "eduardo",
                  "text": "Exactamente. El soporte es el mismo."
                },
                {
                  "who": "ines",
                  "text": "Gracias."
                }
              ],
              "default": [
                {
                  "who": "eduardo",
                  "text": "Necesito una referencia de la obra anterior a los hechos."
                }
              ]
            }
          }
        },
        "galeria": {
          "name": "Galería El Marco",
          "moves": [
            "oficina",
            "tallerMarco",
            "comisaria",
            "locutorio"
          ],
          "people": [
            {
              "who": "celia"
            }
          ],
          "enter": [
            {
              "who": "celia",
              "text": "Abogado."
            },
            {
              "who": "ines",
              "text": "Señora Celia."
            },
            {
              "who": "celia",
              "text": "Mi marido me preguntó si ya me devolvieron la plata."
            },
            {
              "who": "ines",
              "text": "..."
            },
            {
              "who": "celia",
              "text": "Le dije que todavía no."
            },
            {
              "who": "chayo",
              "text": "¿Sigue queriendo el cuadro?"
            },
            {
              "who": "celia",
              "text": "Ya ni sé."
            },
            {
              "who": "celia",
              "text": "Lo tenía todo medido. Corrí el aparador. Cambié el mantel."
            },
            {
              "who": "celia",
              "text": "Y ahora tengo un clavo en la pared."
            }
          ],
          "talk": [
            {
              "id": "a_doc",
              "who": "celia",
              "t": "El certificado",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Conserva el documento de la compra?"
                },
                {
                  "who": "celia",
                  "text": "Por supuesto. Tengo dos copias."
                },
                {
                  "who": "ines",
                  "text": "¿Qué le garantizaba la galería?"
                },
                {
                  "who": "celia",
                  "text": "Que era una obra original, firmada por Lira."
                },
                {
                  "who": "celia",
                  "text": "Aquí. Sello dice que verificó la firma directamente sobre la pintura.",
                  "evidence": "contrato"
                },
                {
                  "who": "ines",
                  "text": "¿Y qué pasa si eso no era cierto?"
                },
                {
                  "who": "celia",
                  "text": "Está en las condiciones."
                },
                {
                  "who": "celia",
                  "text": "Me devuelven el anticipo si la atribución es incorrecta.",
                  "evidence": "devolucion"
                },
                {
                  "who": "celia",
                  "text": "Por eso no compré de palabra."
                }
              ]
            },
            {
              "id": "a_pago",
              "who": "celia",
              "t": "El anticipo",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Ya había pagado parte del precio?"
                },
                {
                  "who": "celia",
                  "text": "Seiscientos mil pesos."
                },
                {
                  "who": "ines",
                  "text": "¿Antes del trabajo de Mara?"
                },
                {
                  "who": "celia",
                  "text": "Sí. A las doce y cuarenta y dos."
                },
                {
                  "who": "celia",
                  "text": "Tengo el comprobante.",
                  "evidence": "deposito"
                },
                {
                  "who": "ines",
                  "text": "Gracias."
                },
                {
                  "who": "celia",
                  "text": "¿Me lo va a devolver?"
                },
                {
                  "who": "ines",
                  "text": "La causa de Mara es por el supuesto robo. Lo suyo se investigará aparte."
                },
                {
                  "who": "celia",
                  "text": "Ya."
                },
                {
                  "who": "celia",
                  "text": "Es que me cuesta hablar de esa plata como si fuera de otra persona."
                }
              ]
            }
          ],
          "examine": [],
          "present": {
            "celia": {
              "prueba": [
                {
                  "who": "chayo",
                  "text": "Esta es mi foto. La que no se vendió."
                },
                {
                  "who": "celia",
                  "text": "Ah. Sí. La de los techos."
                },
                {
                  "who": "celia",
                  "text": "¿Se puede ver sin ese reflejo?"
                },
                {
                  "who": "chayo",
                  "text": "Tengo otra copia."
                },
                {
                  "who": "celia",
                  "text": "La de su amigo no me gustó tanto."
                },
                {
                  "who": "ines",
                  "text": "¿Mi amigo?"
                },
                {
                  "who": "chayo",
                  "text": "No, tú."
                },
                {
                  "who": "ines",
                  "text": "..."
                }
              ],
              "default": [
                {
                  "who": "celia",
                  "text": "Si es de la venta, puedo buscarlo en la carpeta."
                }
              ]
            }
          },
          "bg": "galeriaFirma"
        },
        "locutorio": {
          "name": "Centro de detención",
          "moves": [
            "oficina",
            "galeria",
            "tallerMarco",
            "comisaria"
          ],
          "people": [
            {
              "who": "mara"
            }
          ],
          "enter": [
            {
              "who": "mara",
              "text": "¿Le devolvieron la plata a la señora?"
            },
            {
              "who": "ines",
              "text": "Todavía no."
            },
            {
              "who": "mara",
              "text": "Ah."
            },
            {
              "who": "mara",
              "text": "Yo pensaba que si le devolvían la plata podía salir."
            },
            {
              "who": "ines",
              "text": "No funciona así."
            },
            {
              "who": "mara",
              "text": "Ya."
            },
            {
              "who": "chayo",
              "text": "Mara, encontré la foto que sacamos probando el vidrio."
            },
            {
              "who": "mara",
              "text": "¿La que salió con tu zapato?"
            },
            {
              "who": "chayo",
              "text": "Sí."
            },
            {
              "who": "mara",
              "text": "¿Y eso sirve?"
            },
            {
              "who": "ines",
              "text": "Podría ayudarnos a aclarar qué pasó con la firma."
            },
            {
              "who": "mara",
              "text": "..."
            },
            {
              "who": "mara",
              "text": "¿Puedo pedirles una cosa?"
            },
            {
              "who": "ines",
              "text": "Claro."
            },
            {
              "who": "mara",
              "text": "No me traigan más pedidos al taller hasta que vuelva."
            },
            {
              "who": "chayo",
              "text": "¿Por qué?"
            },
            {
              "who": "mara",
              "text": "Porque Irene dice que no le gusta cortar marcos verdes."
            },
            {
              "who": "chayo",
              "text": "Ja."
            },
            {
              "who": "mara",
              "text": "Y porque quiero terminarlos yo.",
              "flag": "maraVuelve"
            }
          ],
          "talk": [
            {
              "id": "m_mama",
              "who": "mara",
              "t": "El taller",
              "lines": [
                {
                  "who": "ines",
                  "text": "¿Qué vas a hacer cuando salgas?"
                },
                {
                  "who": "mara",
                  "text": "Abrir el taller."
                },
                {
                  "who": "mara",
                  "text": "Mi mamá me enseñó a hacer una esquina sin que quede luz entre las dos partes."
                },
                {
                  "who": "mara",
                  "text": "Me costó como tres años."
                },
                {
                  "who": "chayo",
                  "text": "¿Y ahora?"
                },
                {
                  "who": "mara",
                  "text": "Ahora me cuesta como tres minutos."
                },
                {
                  "who": "ines",
                  "text": "Ah."
                },
                {
                  "who": "mara",
                  "text": "Quiero que no me quiten eso."
                },
                {
                  "who": "ines",
                  "text": "Vamos a hacer lo que podamos."
                }
              ]
            }
          ],
          "examine": []
        }
      },
      "end": [
        {
          "who": "ines",
          "text": "(La comparación ya está lista.)",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "¿Y la firma?",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Mañana tendremos que explicarlo ante la jueza.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Ya.",
          "pos": "oficina"
        },
        {
          "who": "chayo",
          "text": "Justo. Guarda la foto de mi zapato.",
          "pos": "oficina"
        },
        {
          "who": "ines",
          "text": "Ya la guardé.",
          "pos": "oficina"
        }
      ]
    }
  },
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
      "text": "Unas horas después. Una escalera idéntica sigue en la pared."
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
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "¡Mara!",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "¡Chayo! Ven, estoy midiendo esto.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "Buenas.",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Ah, ¿él es el abogado?",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Sí.",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Tengo una consulta.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "Dígame.",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Si se me cae un cuadro encima, ¿es culpa mía o del cuadro?",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Mara.",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Es broma.",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Un poco.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "(Me voy a alejar de los cuadros grandes.)",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "¿Cómo quedó mi marco?",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Bien. Pero quiero probar si el vidrio hace mucho reflejo.",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Me prestaron el del lote seis un ratito.",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Ya.",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Clic.",
      "pos": "galeriaAntes",
      "sfx": "foto"
    },
    {
      "who": "mara",
      "text": "Uy. Salió tu zapato.",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Lo borro después.",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Mira. Si lo ponemos acá, se nota menos el reflejo.",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "¡Señorita Marco!",
      "pos": "galeriaAntes",
      "name": "???"
    },
    {
      "who": "mara",
      "text": "¡Ya voy!",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Ese vidrio vuelve al lote seis. No es parte de sus materiales.",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Sí, don Basilio.",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "¿Y ustedes?",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Rosario Catalán. Soy la del lote nueve.",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Ah, la fotografía.",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Muy bien.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "Soy...",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "¿Va a comprar?",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "A lo mejor.",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "¡Encantado!",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "(Se le iluminó la cara.)",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Basilio Sello. A su servicio.",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Tenemos también un lote de marcos. Muy económicos.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "¿Cuánto?",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "La puja empieza en dos mil.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "Ah.",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "No te entusiasmes.",
      "pos": "galeriaAntes"
    },
    {
      "who": "mara",
      "text": "Si quiere un marco, le puedo hacer uno.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "(Ahora tengo dos personas vendiéndome marcos.)",
      "pos": "galeriaAntes"
    },
    {
      "cmd": "location",
      "text": "8 de agosto · 12:20\nInicio de la subasta",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "¡Lote cuatro! Marco de madera, veinticinco por treinta.",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Dos mil. ¿Alguien ofrece tres?",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Justo.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "¡Tres mil!",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Tres mil al caballero.",
      "pos": "galeriaAntes"
    },
    {
      "who": "celia",
      "text": "Cuatro.",
      "pos": "galeriaAntes",
      "name": "???"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Ya.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "¡Cinco!",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Cinco mil. ¿Alguien ofrece más?",
      "pos": "galeriaAntes"
    },
    {
      "who": "celia",
      "text": "...",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Una. Dos. ¡Vendido!",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Felicitaciones. Acabas de comprar madera.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "Es madera buena.",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Ni siquiera tiene vidrio.",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "¡Lote seis! Escalera azul, de Aurelio Lira.",
      "pos": "galeriaAntes"
    },
    {
      "who": "celia",
      "text": "¡Ese!",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "¿La señora quería mi marco también?",
      "pos": "galeriaAntes"
    },
    {
      "who": "chayo",
      "text": "Parece.",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Una obra con firma. Garantizada.",
      "pos": "galeriaAntes"
    },
    {
      "who": "celia",
      "text": "¿Cabe en un espacio de sesenta y cinco centímetros?",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "Perfectamente.",
      "pos": "galeriaAntes"
    },
    {
      "who": "celia",
      "text": "¡Ofrezco el precio de salida!",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "text": "El precio de salida es dos millones cuatrocientos mil.",
      "pos": "galeriaAntes"
    },
    {
      "who": "basilio",
      "pos": "galeriaAntes",
      "text": "Dos millones cuatrocientos mil. Una, dos... ¡vendido!"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "galeriaAntes"
    },
    {
      "who": "ines",
      "text": "(Me alegro de haber levantado la mano antes.)",
      "pos": "galeriaAntes"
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
      "text": "La vi salir de esta sala con un marco envuelto.",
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
    },
    {
      "cmd": "card",
      "t1": "— Día 2 —",
      "t2": "Primer juicio"
    },
    {
      "cmd": "location",
      "text": "10 de agosto · 08:45\nSala de espera",
      "pos": "lobby"
    },
    {
      "cmd": "music",
      "track": "investigacion"
    },
    {
      "who": "mara",
      "text": "Abogado.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Sí?",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "¿Puedo sentarme con la espalda contra la pared?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Por qué?",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Esa banca está suelta.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¡Mara!",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "No, en serio. Se mueve.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "(No puede dejar de revisar muebles.)",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¿Dormiste?",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Poco.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Hoy vamos a empezar por lo que sabemos: tu orden y el recibo.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Ya.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Oiga, ¿la jueza puede pedir que le haga un marco?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "No es el momento de hacer publicidad.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Ya, ya.",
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
      "who": "fiscal",
      "text": "El lote seis de la galería estaba ofrecido como obra de Aurelio Lira."
    },
    {
      "who": "fiscal",
      "text": "La compradora lo adquirió a mediodía."
    },
    {
      "who": "fiscal",
      "text": "Después de un trabajo de enmarcado, desapareció su firma."
    },
    {
      "who": "jueza",
      "text": "¿Desapareció el cuadro?"
    },
    {
      "who": "fiscal",
      "text": "En su lugar quedó una imagen de la misma escalera, sin firma."
    },
    {
      "who": "ines",
      "text": "¿Sabemos que se trata de una reproducción?"
    },
    {
      "who": "fiscal",
      "text": "Es la cuestión que plantea la denuncia."
    },
    {
      "who": "fiscal",
      "text": "La señora Cotejo vio salir a la acusada de la sala con un objeto de las dimensiones de la obra."
    },
    {
      "who": "jueza",
      "text": "Bien. Escuchemos a la compradora."
    },
    {
      "who": "celia",
      "text": "Señora jueza, antes de empezar..."
    },
    {
      "who": "jueza",
      "text": "Sí."
    },
    {
      "who": "celia",
      "text": "¿Tengo que dejar el bolso en el suelo?"
    },
    {
      "who": "jueza",
      "text": "No es necesario."
    },
    {
      "who": "celia",
      "text": "Ah. En la galería me hicieron dejarlo en el suelo."
    },
    {
      "who": "jueza",
      "text": "..."
    },
    {
      "who": "ines",
      "text": "(Por fin alguien más sufrió lo del sillón.)"
    },
    {
      "cmd": "cross",
      "ref": "salida"
    },
    {
      "who": "jueza",
      "text": "¿La acusación cuenta con una comparación de las pinturas?"
    },
    {
      "who": "fiscal",
      "text": "Aún no. El denunciante sostiene que la falta de firma basta para identificar el reemplazo."
    },
    {
      "who": "jueza",
      "text": "Que lo explique él."
    },
    {
      "who": "fiscal",
      "text": "La fiscalía llama a Basilio Sello."
    },
    {
      "who": "basilio",
      "text": "Su Señoría. Un placer."
    },
    {
      "who": "jueza",
      "text": "Su nombre, por favor."
    },
    {
      "who": "basilio",
      "text": "Basilio Sello. Veinte años de experiencia en arte."
    },
    {
      "who": "jueza",
      "text": "¿Veinte años de experiencia es su segundo apellido?"
    },
    {
      "who": "basilio",
      "text": "No."
    },
    {
      "who": "jueza",
      "text": "Bien. Limítese a su nombre."
    },
    {
      "who": "ines",
      "text": "(Y yo que pensaba que el fiscal era seco.)"
    },
    {
      "cmd": "cross",
      "ref": "original"
    },
    {
      "who": "ines",
      "text": "Su Señoría. No hay un examen que confirme siquiera que la obra fue sustituida."
    },
    {
      "who": "fiscal",
      "text": "Correcto."
    },
    {
      "who": "ines",
      "text": "¿Correcto?"
    },
    {
      "who": "fiscal",
      "text": "Por eso vamos a hacerlo."
    },
    {
      "who": "fiscal",
      "text": "Si es el mismo soporte, habrá que investigar qué ocurrió con la inscripción."
    },
    {
      "who": "jueza",
      "text": "No resolveremos esa cuestión sin un informe."
    },
    {
      "who": "jueza",
      "text": "Se suspende la audiencia hasta obtenerlo."
    },
    {
      "who": "ines",
      "text": "Gracias, Su Señoría."
    },
    {
      "who": "basilio",
      "text": "¿Y mi obra?"
    },
    {
      "who": "jueza",
      "text": "Quedará bajo custodia mientras se esclarece el asunto."
    },
    {
      "who": "basilio",
      "text": "..."
    },
    {
      "who": "celia",
      "text": "¿Y MI plata?",
      "voz": true
    },
    {
      "who": "jueza",
      "text": "¡Orden!"
    },
    {
      "cmd": "gavel"
    },
    {
      "cmd": "location",
      "text": "10 de agosto · 11:30\nSala de espera",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "¿Voy a volver al centro de detención?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Por ahora, sí.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Ah.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Entonces... no sirvió lo del recibo.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Sí sirvió.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "La señora Celia no puede afirmar que te vio llevarte la pintura.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "¿Y ahora qué falta?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Saber si la pintura que quedó es la original.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "Irene hizo un informe en mayo.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Sí.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Ella guarda todo.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "Incluso los retazos de madera.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "¡Los buenos!",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "(Por lo menos sabemos a dónde ir.)",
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
      "text": "11 de agosto · 09:00\nTribunal",
      "pos": "sala"
    },
    {
      "cmd": "gavel"
    },
    {
      "who": "jueza",
      "text": "¿Disponemos del examen solicitado?"
    },
    {
      "who": "fiscal",
      "text": "Sí. La comparación fue practicada por Irene Veta con presencia policial."
    },
    {
      "who": "jueza",
      "text": "Abogado. ¿Qué puede aportar respecto de la identidad material de la obra?"
    },
    {
      "cmd": "present",
      "who": "jueza",
      "text": "¿Se sustituyó realmente el cuadro?",
      "prompt": "Presenta el examen que compara el soporte de mayo con el actual.",
      "answer": "comparacion",
      "ok": [
        {
          "who": "ines",
          "text": "¡El informe comparativo!",
          "bubble": "tomaya",
          "pose": "papel",
          "show": "comparacion"
        },
        {
          "who": "ines",
          "text": "El patrón de pinceladas coincide con la foto de Chayo. Las fibras y la reparación, con el registro de mayo."
        },
        {
          "who": "fiscal",
          "text": "No hay indicios de sustitución. La fiscalía acepta que es el mismo soporte."
        },
        {
          "who": "jueza",
          "text": "En tal caso, el robo de la pintura no se sostiene."
        },
        {
          "who": "ines",
          "text": "..."
        },
        {
          "who": "mara",
          "text": "¿Eso quiere decir que...?",
          "pos": "defensa"
        },
        {
          "who": "fiscal",
          "text": "Queda por aclarar qué ocurrió con la inscripción que la compradora vio."
        },
        {
          "who": "mara",
          "text": "Ah.",
          "pos": "defensa"
        },
        {
          "who": "ines",
          "text": "(Un cuadro que no se robó. Una firma que no sabemos dónde está.)"
        },
        {
          "who": "jueza",
          "text": "Señor Sello, suba al estrado."
        }
      ],
      "wrong": [
        {
          "who": "jueza",
          "text": "Eso no compara la obra actual con el registro anterior.",
          "damage": true
        }
      ]
    },
    {
      "cmd": "cross",
      "ref": "firma"
    },
    {
      "who": "fiscal",
      "text": "Hay una relación física que debemos precisar."
    },
    {
      "who": "jueza",
      "text": "Abogado, examine la fotografía de prueba."
    },
    {
      "who": "jueza",
      "text": "¿Qué detalle reproduce la inscripción del catálogo?"
    },
    {
      "cmd": "senalar",
      "img": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23bec5c3%22%2F%3E%3Cpath%20d%3D%22M45%20113L97%2071L115%2089L148%2058L211%20108V153H45Z%22%20fill%3D%22%2366757b%22%2F%3E%3Cpath%20d%3D%22M65%20149V93L76%2083L87%2093V149M108%20151V106L121%2097L134%20106V151M157%20151V87L174%2077L191%2087V151%22%20fill%3D%22%23d2cfc5%22%20stroke%3D%22%235c6669%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%22175%22%20y%3D%22148%22%20fill%3D%22%236a3029%22%20font-style%3D%22italic%22%20font-size%3D%2214%22%20font-family%3D%22serif%22%3EA.%20Lira%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%22184%22%20font-family%3D%22sans-serif%22%20font-size%3D%229%22%20fill%3D%22%23333%22%3EPRUEBA%20DE%20REFLEJOS%20%C2%B7%208%2F08%20%C2%B7%2011%3A57%3C%2Ftext%3E%3Cpath%20d%3D%22M46%20150l7%20-11%2015%204%204%208H46Z%22%20fill%3D%22%23393d40%22%20stroke%3D%22%23d7d0c1%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E",
      "area": [
        170,
        131,
        48,
        22
      ],
      "wrong": [
        {
          "who": "jueza",
          "text": "Señale la inscripción, no la imagen de los techos.",
          "damage": true
        }
      ]
    },
    {
      "who": "ines",
      "text": "¡La inscripción en la esquina!",
      "pose": "point"
    },
    {
      "who": "ines",
      "text": "La foto de Chayo y la escalera son imágenes distintas."
    },
    {
      "who": "ines",
      "text": "La inscripción permanece en la misma posición."
    },
    {
      "who": "jueza",
      "text": "¿Qué elemento compartían?"
    },
    {
      "cmd": "choice",
      "who": "jueza",
      "text": "¿En qué superficie estaba la inscripción?",
      "options": [
        {
          "t": "En las dos imágenes originales.",
          "ok": false,
          "w": [
            {
              "who": "fiscal",
              "text": "La fotografía fue tomada mucho después de la muerte del pintor.",
              "damage": true
            }
          ]
        },
        {
          "t": "En el vidrio compartido.",
          "ok": true
        },
        {
          "t": "En el reverso de la tela.",
          "ok": false,
          "w": [
            {
              "who": "jueza",
              "text": "La inscripción se veía desde el frente en ambas imágenes.",
              "damage": true
            }
          ]
        }
      ],
      "ok": [
        {
          "who": "ines",
          "text": "¡En el vidrio!"
        },
        {
          "who": "ines",
          "text": "Cuando Mara retiró ese vidrio, desapareció la inscripción de la vista."
        },
        {
          "who": "ines",
          "text": "No necesitó tocar la pintura."
        },
        {
          "who": "fiscal",
          "text": "Eso coincide con la orden de trabajo y el informe de conservación que acaba de llegar."
        },
        {
          "who": "fiscal",
          "text": "Irene Veta entregó el original que solicitamos ayer.",
          "evidence": "informe"
        },
        {
          "who": "jueza",
          "text": "¿Dónde quedó el vidrio?"
        },
        {
          "who": "ines",
          "text": "El señor Sello firmó su recepción.",
          "show": "recibo"
        },
        {
          "who": "fiscal",
          "text": "El investigador acaba de confirmar que el vidrio sigue en el depósito.",
          "evidence": "vidrio"
        },
        {
          "who": "fiscal",
          "text": "Tiene la inscripción en la misma posición de las fotografías."
        },
        {
          "who": "fiscal",
          "text": "La acusada ejecutó un encargo autorizado y entregó el objeto retirado."
        },
        {
          "who": "fiscal",
          "text": "No queda un hecho de sustracción ni de daño de la pintura atribuible a ella."
        },
        {
          "who": "mara",
          "text": "...",
          "pos": "defensa"
        },
        {
          "who": "celia",
          "text": "¡Un momento!",
          "voz": true
        },
        {
          "who": "jueza",
          "text": "¿Qué ocurre, señora Cotejo?"
        },
        {
          "who": "celia",
          "text": "¡Me vendieron una firma!",
          "voz": true
        },
        {
          "who": "basilio",
          "text": "¡No, no, no!"
        },
        {
          "who": "celia",
          "text": "¡Usted me dijo que estaba sobre el cuadro!",
          "voz": true
        },
        {
          "who": "jueza",
          "text": "Señor Sello. Explique las condiciones de esa venta."
        }
      ]
    },
    {
      "cmd": "cross",
      "ref": "sello"
    },
    {
      "who": "basilio",
      "text": "¡Pero yo también creía que era de Lira!"
    },
    {
      "who": "basilio",
      "text": "¡La muchacha no tenía que quitar esa firma!"
    },
    {
      "who": "ines",
      "text": "La orden de trabajo la firmó usted."
    },
    {
      "who": "fiscal",
      "text": "La pintura no se modificó."
    },
    {
      "who": "jueza",
      "text": "¿Qué perjuicio produjo la falsa garantía?"
    },
    {
      "cmd": "present",
      "who": "jueza",
      "text": "¿Qué pago hizo la compradora confiando en el certificado?",
      "prompt": "Presenta la constancia del anticipo.",
      "answer": "deposito",
      "ok": [
        {
          "who": "ines",
          "text": "¡Seiscientos mil pesos!",
          "bubble": "tomaya",
          "show": "deposito"
        },
        {
          "who": "ines",
          "text": "Transferidos minutos después de firmarse el certificado."
        },
        {
          "who": "fiscal",
          "text": "La compradora pagó confiando en una garantía material que el vendedor sabía incorrecta."
        },
        {
          "who": "jueza",
          "text": "¿Por qué una denuncia de robo sería distinta de reconocer esa garantía falsa?"
        }
      ],
      "wrong": [
        {
          "who": "jueza",
          "text": "Eso no acredita que la compradora entregara dinero.",
          "damage": true
        }
      ]
    },
    {
      "cmd": "present",
      "who": "jueza",
      "text": "¿Qué obligación pudo intentar evitar el vendedor?",
      "prompt": "Presenta las condiciones de la venta.",
      "answer": "devolucion",
      "ok": [
        {
          "who": "ines",
          "text": "¡La devolución del anticipo!",
          "bubble": "tomaya",
          "show": "devolucion"
        },
        {
          "who": "ines",
          "text": "Si la firma no estaba sobre la pintura, la galería debía restituirlo."
        },
        {
          "who": "ines",
          "text": "Un deterioro posterior no activaba esa misma cláusula."
        },
        {
          "who": "fiscal",
          "text": "Eso explica el interés en sostener que el original firmado existía antes del trabajo."
        },
        {
          "who": "jueza",
          "text": "Señor Sello. Tenemos su informe de mayo, su certificado y su denuncia."
        },
        {
          "who": "jueza",
          "text": "No necesitamos una explicación estética."
        },
        {
          "who": "basilio",
          "text": "..."
        }
      ],
      "wrong": [
        {
          "who": "fiscal",
          "text": "La pregunta es qué obligación surgía si la garantía era incorrecta.",
          "damage": true
        }
      ]
    },
    {
      "cmd": "music",
      "track": "persecucion"
    },
    {
      "who": "ines",
      "text": "¡No fue Mara quien hizo desaparecer la autenticidad del cuadro!",
      "pose": "point",
      "anim": "slam",
      "bubble": "objecion"
    },
    {
      "who": "ines",
      "text": "¡Usted la vendió sin haberla comprobado!"
    },
    {
      "who": "basilio",
      "text": "...",
      "mood": "sweat"
    },
    {
      "who": "basilio",
      "text": "Un momento."
    },
    {
      "who": "basilio",
      "text": "El marco es de época."
    },
    {
      "who": "jueza",
      "text": "No estamos discutiendo el marco."
    },
    {
      "who": "basilio",
      "text": "El vidrio tenía una inscripción."
    },
    {
      "who": "fiscal",
      "text": "Y usted sabía en qué superficie estaba."
    },
    {
      "who": "basilio",
      "text": "..."
    },
    {
      "who": "basilio",
      "text": "¡PERO ERA UNA ESCALERA MUY BUENA!",
      "mood": "shock",
      "anim": "hit"
    },
    {
      "who": "jueza",
      "text": "..."
    },
    {
      "who": "basilio",
      "text": "...",
      "music": null
    },
    {
      "who": "basilio",
      "text": "Yo necesitaba vender el lote."
    },
    {
      "who": "basilio",
      "text": "La gente mira el nombre antes de mirar el cuadro."
    },
    {
      "who": "basilio",
      "text": "Nadie preguntaba por la escalera cuando decía «autor desconocido»."
    },
    {
      "who": "celia",
      "text": "¡Yo sí!",
      "voz": true
    },
    {
      "who": "basilio",
      "text": "..."
    },
    {
      "who": "celia",
      "text": "¡Me gustó antes de que dijera el nombre!",
      "voz": true
    },
    {
      "who": "celia",
      "text": "¡Le pregunté si cabía en mi comedor!",
      "voz": true
    },
    {
      "who": "basilio",
      "text": "..."
    },
    {
      "who": "basilio",
      "text": "No tenía derecho a garantizar esa firma.",
      "mood": "down"
    },
    {
      "who": "basilio",
      "text": "Lo sé."
    },
    {
      "who": "mara",
      "text": "Don Basilio.",
      "pos": "defensa"
    },
    {
      "who": "basilio",
      "text": "..."
    },
    {
      "who": "mara",
      "text": "¿Me va a pagar el trabajo del vidrio?",
      "pos": "defensa"
    },
    {
      "who": "basilio",
      "text": "..."
    },
    {
      "who": "mara",
      "text": "Son dieciocho mil pesos. No se los estoy cobrando ahora.",
      "pos": "defensa"
    },
    {
      "who": "mara",
      "text": "Pero me los debe.",
      "pos": "defensa"
    },
    {
      "who": "jueza",
      "text": "Señorita Marco, ese cobro no corresponde a esta audiencia."
    },
    {
      "who": "mara",
      "text": "Sí, señora jueza. Perdón.",
      "pos": "defensa"
    },
    {
      "who": "fiscal",
      "text": "La fiscalía solicita la absolución respecto de los hechos atribuidos a Mara Marco."
    },
    {
      "who": "fiscal",
      "text": "Y remitir los documentos de la venta y denuncia para una investigación separada."
    },
    {
      "who": "jueza",
      "text": "Así se dispone."
    },
    {
      "who": "jueza",
      "text": "Señorita Marco. Póngase de pie."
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
      "text": "11 de agosto · 12:10\nSala de espera",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "¿Me puedo ir?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Sí.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "¿Y puedo volver al taller?",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Sí.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "¡Tengo doce trabajos atrasados!",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¡Mara!",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Ah. Perdón.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Muchas gracias, abogado.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "De nada.",
      "pos": "lobby"
    },
    {
      "who": "celia",
      "text": "Señorita.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "celia",
      "text": "Yo quería hablar con usted.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Sí.",
      "pos": "lobby"
    },
    {
      "who": "celia",
      "text": "Lo siento. Vi un marco y pensé que era mi cuadro.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Ya.",
      "pos": "lobby"
    },
    {
      "who": "celia",
      "text": "¿Me perdona?",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Todavía no sé.",
      "pos": "lobby"
    },
    {
      "who": "celia",
      "text": "Ah.",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Pero si quiere venir al taller, puedo hacerle un marco.",
      "pos": "lobby"
    },
    {
      "who": "celia",
      "text": "¿De verdad?",
      "pos": "lobby"
    },
    {
      "who": "mara",
      "text": "Sí. Cobro por adelantado.",
      "pos": "lobby"
    },
    {
      "who": "celia",
      "text": "Me parece muy bien.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "Ja.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "(Eso me parece un buen trato.)",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Valdivia.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Fiscal.",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Su clienta no tiene que volver a la galería a buscar ningún objeto.",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "El investigador gestionará las devoluciones.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Gracias.",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Y su marco...",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "¿Mi marco?",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Está en el inventario. Puede retirarlo mañana.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "Ah.",
      "pos": "lobby"
    },
    {
      "who": "chayo",
      "text": "¡Qué bueno! No perdiste tus cinco mil.",
      "pos": "lobby"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "lobby"
    },
    {
      "who": "fiscal",
      "text": "Buena tarde.",
      "pos": "lobby"
    },
    {
      "cmd": "location",
      "text": "Una semana después\nTaller Marco",
      "pos": "tallerFirma"
    },
    {
      "cmd": "music",
      "track": "investigacion"
    },
    {
      "who": "irene",
      "text": "¡Mara! ¿Dónde dejaste las esquinas verdes?",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "En la segunda caja.",
      "pos": "tallerFirma"
    },
    {
      "who": "irene",
      "text": "La segunda caja dice «no tocar».",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Sí. Esa.",
      "pos": "tallerFirma"
    },
    {
      "who": "ines",
      "text": "Buenas tardes.",
      "pos": "tallerFirma"
    },
    {
      "who": "chayo",
      "text": "¡Vine por mi foto!",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Ya está lista.",
      "pos": "tallerFirma"
    },
    {
      "who": "chayo",
      "text": "¡Qué linda!",
      "pos": "tallerFirma"
    },
    {
      "who": "ines",
      "text": "¿Y la señora Celia?",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Vino ayer.",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Preguntó cuánto le cobraba por un marco para el comedor.",
      "pos": "tallerFirma"
    },
    {
      "who": "chayo",
      "text": "¿Compró otro cuadro?",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "No. Una foto de su familia.",
      "pos": "tallerFirma"
    },
    {
      "who": "ines",
      "text": "Ah.",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Y dijo que si alguna vez le ofrecían la escalera por lo que vale, la iba a comprar igual.",
      "pos": "tallerFirma"
    },
    {
      "who": "irene",
      "text": "Primero tienen que devolverle la plata.",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Sí.",
      "pos": "tallerFirma"
    },
    {
      "who": "chayo",
      "text": "¿Y esto?",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Ah. Es para el abogado.",
      "pos": "tallerFirma"
    },
    {
      "who": "ines",
      "text": "¿Para mí?",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Sí. Trajo el marco sin vidrio. Lo arreglé.",
      "pos": "tallerFirma"
    },
    {
      "who": "ines",
      "text": "¡Muchas gracias!",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Mire, le puse una cosa.",
      "pos": "tallerFirma"
    },
    {
      "who": null,
      "text": "Dentro del marco hay una fotografía de Justo con la paleta levantada en la subasta.",
      "pos": "tallerFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "tallerFirma"
    },
    {
      "who": "chayo",
      "text": "¡Esa sí se vendió!",
      "pos": "tallerFirma"
    },
    {
      "who": "ines",
      "text": "¡¿CUÁNTO?!",
      "pos": "tallerFirma"
    },
    {
      "who": "mara",
      "text": "Cinco mil pesos.",
      "pos": "tallerFirma"
    },
    {
      "who": "ines",
      "text": "...",
      "pos": "tallerFirma"
    },
    {
      "who": "chayo",
      "text": "¡Ja!",
      "pos": "tallerFirma"
    },
    {
      "who": "ines",
      "text": "(Al final sí tengo algo en la pared.)",
      "pos": "tallerFirma"
    },
    {
      "who": null,
      "text": "FIN DEL CASO 4 — El robo de la firma.",
      "pos": "negro"
    },
    {
      "cmd": "end"
    }
  ],
  "BGLABELS": {
    "galeriaFirma": "GALERÍA EL MARCO",
    "tallerFirma": "TALLER MARCO",
    "despachoFirma": "OFICINA DE SELLO",
    "galeriaAntes": "GALERÍA EL MARCO"
  },
  "BG_PROVISIONAL": {
    "galeriaFirma": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23d6cbb7%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22133%22%20width%3D%22256%22%20height%3D%2259%22%20fill%3D%22%23967b61%22%2F%3E%3Cpath%20d%3D%22M0%20133H256M35%20192L92%20133M221%20192L164%20133%22%20stroke%3D%22%23716052%22%20fill%3D%22none%22%2F%3E%3Cg%20transform%3D%22translate(8%2C16)%20scale(.66)%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23a5bdc7%22%2F%3E%3Cpath%20d%3D%22M45%20153L45%2094L98%2094V84H112V74H126V64H140V54H154V44H170V153Z%22%20fill%3D%22%235b829c%22%2F%3E%3Cpath%20d%3D%22M170%2044L211%2078V153H170Z%22%20fill%3D%22%23b8a67f%22%2F%3E%3Cpath%20d%3D%22M52%20146L98%20105L112%20105L126%2094L140%2094L154%2083L169%2083%22%20fill%3D%22none%22%20stroke%3D%22%23e1d2af%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2267%22%20width%3D%2219%22%20height%3D%2231%22%20fill%3D%22%236a5340%22%2F%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%2261%22%20r%3D%229%22%20fill%3D%22%23f1d6a1%22%2F%3E%3Cpath%20d%3D%22M69%20115l6%207%20-4%205%207%206%22%20fill%3D%22none%22%20stroke%3D%22%23364c58%22%20stroke-width%3D%221.4%22%2F%3E%3C%2Fg%3E%3Crect%20x%3D%22184%22%20y%3D%2217%22%20width%3D%2258%22%20height%3D%2278%22%20fill%3D%22%2376614c%22%20stroke%3D%22%23544332%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%2224%22%20width%3D%2246%22%20height%3D%2264%22%20fill%3D%22%23a6b9b6%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%22123%22%20width%3D%2286%22%20height%3D%2213%22%20fill%3D%22%236e5946%22%2F%3E%3Crect%20x%3D%22179%22%20y%3D%22110%22%20width%3D%2263%22%20height%3D%2215%22%20fill%3D%22%2394714e%22%2F%3E%3C%2Fsvg%3E",
    "tallerFirma": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23a7a595%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22133%22%20width%3D%22256%22%20height%3D%2259%22%20fill%3D%22%23786957%22%2F%3E%3Cpath%20d%3D%22M0%20133H256M35%20192L92%20133M221%20192L164%20133%22%20stroke%3D%22%23716052%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%2282%22%20width%3D%22172%22%20height%3D%2215%22%20fill%3D%22%2376593f%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2297%22%20width%3D%228%22%20height%3D%2274%22%20fill%3D%22%23624d38%22%2F%3E%3Crect%20x%3D%22163%22%20y%3D%2297%22%20width%3D%228%22%20height%3D%2274%22%20fill%3D%22%23624d38%22%2F%3E%3Crect%20x%3D%2226%22%20y%3D%2231%22%20width%3D%2261%22%20height%3D%2247%22%20fill%3D%22%23bda179%22%20stroke%3D%22%23514436%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2231%22%20y%3D%2236%22%20width%3D%2251%22%20height%3D%2237%22%20fill%3D%22%23a7b7b4%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2223%22%20width%3D%2245%22%20height%3D%2252%22%20fill%3D%22%2373553c%22%20stroke%3D%22%23483b32%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22110%22%20y%3D%2229%22%20width%3D%2233%22%20height%3D%2240%22%20fill%3D%22%23ddd1b5%22%2F%3E%3Crect%20x%3D%22189%22%20y%3D%2215%22%20width%3D%2251%22%20height%3D%22119%22%20fill%3D%22%2368564a%22%2F%3E%3Crect%20x%3D%22196%22%20y%3D%2224%22%20width%3D%2237%22%20height%3D%2289%22%20fill%3D%22%23b5a88f%22%2F%3E%3C%2Fsvg%3E",
    "despachoFirma": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23a9a69c%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22133%22%20width%3D%22256%22%20height%3D%2259%22%20fill%3D%22%23826b56%22%2F%3E%3Cpath%20d%3D%22M0%20133H256M35%20192L92%20133M221%20192L164%20133%22%20stroke%3D%22%23716052%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%2223%22%20width%3D%22104%22%20height%3D%2274%22%20fill%3D%22%23665848%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2228%22%20width%3D%2292%22%20height%3D%2262%22%20fill%3D%22%23c0b399%22%2F%3E%3Crect%20x%3D%2254%22%20y%3D%22102%22%20width%3D%22177%22%20height%3D%2215%22%20fill%3D%22%23795a41%22%2F%3E%3Crect%20x%3D%2260%22%20y%3D%22117%22%20width%3D%227%22%20height%3D%2260%22%20fill%3D%22%235f4a39%22%2F%3E%3Crect%20x%3D%22216%22%20y%3D%22117%22%20width%3D%227%22%20height%3D%2260%22%20fill%3D%22%235f4a39%22%2F%3E%3Crect%20x%3D%22115%22%20y%3D%2289%22%20width%3D%2265%22%20height%3D%2213%22%20fill%3D%22%23e6e1d3%22%2F%3E%3C%2Fsvg%3E",
    "galeriaAntes": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22256%22%20height%3D%22192%22%20viewBox%3D%220%200%20256%20192%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22256%22%20height%3D%22192%22%20fill%3D%22%23d6cbb7%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22133%22%20width%3D%22256%22%20height%3D%2259%22%20fill%3D%22%23967b61%22%2F%3E%3Cpath%20d%3D%22M0%20133H256M35%20192L92%20133M221%20192L164%20133%22%20stroke%3D%22%23716052%22%20fill%3D%22none%22%2F%3E%3Cg%20transform%3D%22translate(8%2C16)%20scale(.66)%22%3E%3Crect%20x%3D%2228%22%20y%3D%2215%22%20width%3D%22200%22%20height%3D%22155%22%20fill%3D%22%23654d33%22%20stroke%3D%22%233c332a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2239%22%20y%3D%2226%22%20width%3D%22178%22%20height%3D%22133%22%20fill%3D%22%23d6c6a4%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2232%22%20width%3D%22166%22%20height%3D%22121%22%20fill%3D%22%23a5bdc7%22%2F%3E%3Cpath%20d%3D%22M45%20153L45%2094L98%2094V84H112V74H126V64H140V54H154V44H170V153Z%22%20fill%3D%22%235b829c%22%2F%3E%3Cpath%20d%3D%22M170%2044L211%2078V153H170Z%22%20fill%3D%22%23b8a67f%22%2F%3E%3Cpath%20d%3D%22M52%20146L98%20105L112%20105L126%2094L140%2094L154%2083L169%2083%22%20fill%3D%22none%22%20stroke%3D%22%23e1d2af%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2267%22%20width%3D%2219%22%20height%3D%2231%22%20fill%3D%22%236a5340%22%2F%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%2261%22%20r%3D%229%22%20fill%3D%22%23f1d6a1%22%2F%3E%3Cpath%20d%3D%22M69%20115l6%207%20-4%205%207%206%22%20fill%3D%22none%22%20stroke%3D%22%23364c58%22%20stroke-width%3D%221.4%22%2F%3E%3Ctext%20x%3D%22175%22%20y%3D%22148%22%20fill%3D%22%236a3029%22%20font-style%3D%22italic%22%20font-size%3D%2214%22%20font-family%3D%22serif%22%3EA.%20Lira%3C%2Ftext%3E%3C%2Fg%3E%3Crect%20x%3D%22184%22%20y%3D%2217%22%20width%3D%2258%22%20height%3D%2278%22%20fill%3D%22%2376614c%22%20stroke%3D%22%23544332%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%2224%22%20width%3D%2246%22%20height%3D%2264%22%20fill%3D%22%23a6b9b6%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%22123%22%20width%3D%2286%22%20height%3D%2213%22%20fill%3D%22%236e5946%22%2F%3E%3Crect%20x%3D%22179%22%20y%3D%22110%22%20width%3D%2263%22%20height%3D%2215%22%20fill%3D%22%2394714e%22%2F%3E%3C%2Fsvg%3E"
  }
});
