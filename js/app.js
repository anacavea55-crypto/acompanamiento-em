// js/app.js - Acompañamiento EM bilingüe (ES/EN), anticipación de fatiga,
// artículos extensos desplegables, traducción limpia de opciones y bibliografía.
// 100 % local en el navegador: sin correos obligatorios ni servidores externos.

const STORAGE_KEY = "em_acompanamiento_perfil_v4";
const HISTORIAL_KEY = "em_acompanamiento_historial_v2";

const FUENTES_REFERENCIA = [
  {
    nombre: {
      es: "Sociedad Nacional de Esclerosis Múltiple (ES)",
      en: "National Multiple Sclerosis Society"
    },
    url: "https://www.nationalmssociety.org/es/",
    nota: {
      es: "Síntomas, rehabilitación, movilidad y vida cotidiana.",
      en: "Symptoms, rehabilitation, mobility, and daily living."
    }
  },
  {
    nombre: {
      es: "MedlinePlus (NIH / Biblioteca Nacional de Medicina)",
      en: "MedlinePlus (NIH / National Library of Medicine)"
    },
    referencia: "medlineplus@service.govdelivery.com",
    nota: {
      es: "Información general sobre fatiga, calor, visión y alimentación.",
      en: "General information on fatigue, heat, vision, and nutrition."
    }
  },
  {
    nombre: {
      es: "Observatorio de Esclerosis Múltiple",
      en: "Multiple Sclerosis Observatory"
    },
    referencia: "info@observatorioesclerosismultiple.c (incompleto en registro)",
    nota: {
      es: "Experiencias y divulgación; verificar enlace directo antes de citar.",
      en: "Experiences and outreach; verify direct link before citing."
    }
  }
];

const DEFAULT_PROFILE = {
  idioma: "es", // es | en
  codigoLocal: "",
  nombre: "",
  correoOpcional: "",
  tipoEM: "rr",
  nivelEtapa: "moderado",
  dolorZonas: "piernas_espalda",
  movilidad: ["pie_pesado"],
  vision: "sin_dificultad",
  clima: "calor",
  esfuerzoHoy: "moderado",
  momentoCansancio: "tarde",
  horaCritica: "16:00",
  alimentacion: "irregular",
  habitos: "pantallas_poco_descanso"
};

const TEXTOS_UI = {
  es: {
    tituloApp: "Acompañamiento cotidiano — Esclerosis Múltiple",
    bajadaApp:
      "Espacio gratuito y bilingüe de registro local y anticipación de fatiga. El correo es opcional; no es historia clínica oficial ni reemplaza a tu neurólogo.",
    btnEditar: "Editar contexto",
    btnBorrar: "Borrar datos locales",
    tituloForm: "Tu contexto rápido (correo opcional, sin servidores)",
    lblCodigo: "Código local de perfil (opcional, se genera solo)",
    lblNombre: "Nombre (opcional)",
    phNombre: "¿Cómo te gusta que te llamen?",
    lblCorreo: "Correo electrónico (opcional — solo para novedades o futuro acceso)",
    phCorreo: "tu-correo@ejemplo.com",
    lblTipoEM: "Tipo de EM (referencia personal)",
    lblNivel: "Nivel / carga actual",
    lblDolor: "Dónde suele concentrarse el dolor o molestia",
    lblMovilidad: "Movilidad",
    lblEsfuerzo: "Esfuerzo físico del día",
    lblClima: "Clima actual",
    lblMomento: "Franja habitual de cansancio",
    lblHoraCritica: "Hora crítica a anticipar",
    lblAlimentacion: "Alimentación del día",
    lblVision: "Visión y lectura",
    lblHabitos: "Hábitos",
    btnGuardar: "Guardar contexto y ver anticipación",
    btnLeer: "Leer artículo completo",
    btnCerrar: "Cerrar lectura",
    avisoLegal:
      "Registro local de contexto y acompañamiento cotidiano. No es historia clínica oficial, diagnóstico ni reemplazo de tu neurólogo.",
    saludoPrefijo: "Lectura de acompañamiento para",
    metaCodigo: "Código local",
    metaDias: "Días registrados aquí",
    metaCorreo: "Correo opcional",
    noRegistrado: "no ingresado",
    tituloAnticipacion: "Anticipación preventiva · Riesgo estimado",
    horaCriticaTexto: "Franja crítica configurada",
    secEjercicios: "Ejercicios recomendados",
    secAlimentacion: "Alimentación y hábitos cotidianos",
    secArticulos: "Artículos extensos (con lectura desplegable)",
    secBiblio: "Bibliografía y base de consulta"
  },
  en: {
    tituloApp: "Everyday Companion — Multiple Sclerosis",
    bajadaApp:
      "Free bilingual space for local tracking and fatigue anticipation. Email is optional; this is not an official medical record or a replacement for your neurologist.",
    btnEditar: "Edit context",
    btnBorrar: "Clear local data",
    tituloForm: "Quick context (optional email, no servers)",
    lblCodigo: "Local profile code (optional, auto-generated)",
    lblNombre: "Name (optional)",
    phNombre: "What should we call you?",
    lblCorreo: "Email (optional — updates or future access only)",
    phCorreo: "you@example.com",
    lblTipoEM: "MS type (personal reference)",
    lblNivel: "Current load / stage",
    lblDolor: "Where pain or discomfort usually concentrates",
    lblMovilidad: "Mobility",
    lblEsfuerzo: "Physical effort today",
    lblClima: "Current weather",
    lblMomento: "Usual fatigue window",
    lblHoraCritica: "Critical hour to anticipate",
    lblAlimentacion: "Nutrition today",
    lblVision: "Vision & reading",
    lblHabitos: "Daily habits",
    btnGuardar: "Save context & view anticipation",
    btnLeer: "Read full article",
    btnCerrar: "Close article",
    avisoLegal:
      "Local context log and everyday companion. Not an official medical record, diagnosis, or replacement for your neurologist.",
    saludoPrefijo: "Companion reading for",
    metaCodigo: "Local code",
    metaDias: "Days logged here",
    metaCorreo: "Optional email",
    noRegistrado: "not provided",
    tituloAnticipacion: "Preventive anticipation · Estimated load",
    horaCriticaTexto: "Configured critical window",
    secEjercicios: "Recommended exercises",
    secAlimentacion: "Nutrition & daily habits",
    secArticulos: "Long-form articles (expandable)",
    secBiblio: "Bibliography & reference base"
  }
};

const OPCIONES_SELECT = {
  tipoEM: {
    es: {
      rr: "Recurrente-remitente (RR)",
      sp: "Secundaria progresiva (SP)",
      pp: "Primaria progresiva (PP)",
      no_definido: "Prefiero no especificar"
    },
    en: {
      rr: "Relapsing-remitting (RR)",
      sp: "Secondary progressive (SP)",
      pp: "Primary progressive (PP)",
      no_definido: "Prefer not to specify"
    }
  },
  nivelEtapa: {
    es: {
      leve: "Leve · funcional con ajustes",
      moderado: "Moderado · fluctuante",
      alto_apoyo: "Mayor apoyo o desgaste acumulado"
    },
    en: {
      leve: "Mild · functional with adjustments",
      moderado: "Moderate · fluctuating",
      alto_apoyo: "Higher support or cumulative load"
    }
  },
  dolorZonas: {
    es: {
      piernas_espalda: "Piernas o zona lumbar",
      articulaciones_rigidez: "Articulaciones o rigidez general",
      cabeza_ocular: "Cabeza o fatiga ocular",
      sin_dolor: "Sin dolor relevante hoy"
    },
    en: {
      piernas_espalda: "Legs or lower back",
      articulaciones_rigidez: "Joints or general stiffness",
      cabeza_ocular: "Head or eye strain",
      sin_dolor: "No notable pain today"
    }
  },
  esfuerzoHoy: {
    es: {
      bajo: "Suave o reposo",
      moderado: "Moderado",
      alto: "Intenso (ej. entrenamiento fuerte)"
    },
    en: {
      bajo: "Light or rest",
      moderado: "Moderate",
      alto: "High (e.g., intense workout)"
    }
  },
  clima: {
    es: {
      calor: "Calor intenso",
      templado: "Templado",
      frio: "Frío"
    },
    en: {
      calor: "Intense heat",
      templado: "Mild",
      frio: "Cold"
    }
  },
  momentoCansancio: {
    es: {
      manana: "Por la mañana",
      tarde: "Por la tarde",
      noche: "Por la noche",
      todo_el_dia: "Gran parte del día"
    },
    en: {
      manana: "Morning",
      tarde: "Afternoon",
      noche: "Evening",
      todo_el_dia: "Most of the day"
    }
  },
  alimentacion: {
    es: {
      ordenada: "Liviana y ordenada",
      irregular: "Irregular o salteada",
      pesada_tarde: "Pesada o tarde"
    },
    en: {
      ordenada: "Light and structured",
      irregular: "Irregular or skipped",
      pesada_tarde: "Heavy or late"
    }
  },
  vision: {
    es: {
      sin_dificultad: "Sin dificultad visual hoy",
      fatiga_borrosa: "Visión borrosa o cansancio visual (letra amplia)"
    },
    en: {
      sin_dificultad: "No visual strain today",
      fatiga_borrosa: "Blurry vision or eye fatigue (large print)"
    }
  },
  habitos: {
    es: {
      pantallas_poco_descanso: "Muchas pantallas o poco descanso",
      pausas_activas: "Pausas programadas"
    },
    en: {
      pantallas_poco_descanso: "Heavy screens / low rest",
      pausas_activas: "Scheduled breaks"
    }
  }
};

const OPCIONES_MOVILIDAD = {
  es: {
    pie_pesado: "Pie pesado o arrastre al caminar",
    lado_izquierdo: "Menor movilidad en el lado izquierdo",
    lado_derecho: "Menor movilidad en el lado derecho",
    sin_caminar: "No camino / silla o apoyo constante"
  },
  en: {
    pie_pesado: "Heavy foot or dragging while walking",
    lado_izquierdo: "Reduced mobility on the left side",
    lado_derecho: "Reduced mobility on the right side",
    sin_caminar: "Non-ambulatory / wheelchair or constant support"
  }
};

const CONTENIDOS = {
  ejercicios: [
    {
      id: "pie_pesado_dorsiflexion",
      tags: ["pie_pesado", "piernas_espalda"],
      prioridadBase: 100,
      titulo: {
        es: "Dorsiflexión asistida o en descarga (pie pesado / arrastre)",
        en: "Assisted or unloaded dorsiflexion (heavy foot / drag)"
      },
      duracion: {
        es: "3–5 min · Sentada o recostada",
        en: "3–5 min · Seated or reclined"
      },
      resumen: {
        es: "Activar tobillo y empeine con apoyo o toalla antes de caminar tramos largos.",
        en: "Cue ankle and instep mobility with support or a towel before longer walks."
      },
      pasos: {
        es: [
          "Sentate con respaldo firme o recostate con la pierna apoyada.",
          "Usá toalla o banda suave bajo el antepié si cuesta elevar la punta.",
          "Cortá en cuanto aparezca tirón o fatiga."
        ],
        en: [
          "Sit with firm back support or recline with your leg supported.",
          "Use a towel or light strap under the forefoot if lifting feels hard.",
          "Stop as soon as pulling or fatigue appears."
        ]
      }
    },
    {
      id: "pausa_termica_previa",
      tags: ["calor", "tarde", "todo_el_dia", "alto"],
      prioridadBase: 96,
      titulo: {
        es: "Pausa preventiva en sombra o frescura + respiración",
        en: "Preventive cool/shade pause + breathing"
      },
      duracion: {
        es: "5–10 min · Antes del pico",
        en: "5–10 min · Before your peak"
      },
      resumen: {
        es: "Bajar carga térmica y visual antes de la hora en que suele golpear el agotamiento.",
        en: "Lower thermal and visual load before exhaustion typically hits."
      },
      pasos: {
        es: [
          "Cortá pantallas y pasá a un ambiente fresco 30–60 min antes de tu pico.",
          "Hidratate a sorbos y retomá con tareas de baja demanda."
        ],
        en: [
          "Step away from screens into a cool space 30–60 min before your peak.",
          "Sip water and resume with low-demand tasks."
        ]
      }
    }
  ],
  alimentacion: [
    {
      id: "prevencion_pesadez_tarde",
      tags: ["irregular", "pesada_tarde", "calor"],
      prioridadBase: 98,
      titulo: {
        es: "Comidas livianas y anticipadas en días de calor o esfuerzo",
        en: "Lighter, earlier meals on hot or high-effort days"
      },
      resumen: {
        es: "Evitar digestiones pesadas cerca del mediodía/tarde ayuda a no sumar somnolencia.",
        en: "Avoiding heavy midday/late digestion helps prevent extra sluggishness."
      },
      detalle: {
        es: [
          "Si entrenaste fuerte por la mañana, priorizá proteína accesible y algo fresco sin saturar grasas.",
          "Evitá dejar el plato principal muy tarde o muy abundante antes de tu franja crítica."
        ],
        en: [
          "After a strong morning workout, favor accessible protein and fresh foods without heavy fats.",
          "Avoid late, oversized meals right before your critical window."
        ]
      }
    }
  ],
  articulos: [
    {
      id: "art_ventana_fatiga_largo",
      tags: ["calor", "tarde", "todo_el_dia", "alto", "pesada_tarde"],
      prioridadBase: 105,
      fuente: {
        es: "National MS Society (ES) & MedlinePlus",
        en: "National MS Society & MedlinePlus"
      },
      lectura: {
        es: "Lectura extensa (~500 palabras) · 3–4 min",
        en: "Long-form read (~500 words) · 3–4 min"
      },
      resumen: {
        es: "Cómo anticipar las horas de fatiga extrema cruzando temperatura, esfuerzo matinal, comida y ritmo diario.",
        en: "How to anticipate peak fatigue windows by combining heat, morning effort, meals, and pacing."
      },
      parrafos: {
        es: [
          "Quienes conviven con esclerosis múltiple suelen notar que el cansancio no llega de golpe sin avisar, sino como una suma de factores. Un día caluroso, una sesión de ejercicio exigente por la mañana y una comida pesada o tardía pueden empujar el agotamiento mucho antes de lo esperado, convirtiendo la tarde en una pared difícil de cruzar.",
          "La diferencia entre resignarse a esa caída y atravesarla con menor impacto está en la anticipación. En lugar de esperar a estar sin fuerzas para frenar, conviene leer el contexto temprano: si sabés que tu franja crítica ronda las 16:00 y el termómetro ya marca calor, el margen de maniobra se decide horas antes.",
          "El primer ajuste es térmico y ambiental. El calor temporalmente amplifica la sensación de fatiga, la pesadez en las piernas y la lentitud visual. Buscar sombra, ventilación, agua fresca a sorbos y reducir desplazamientos innecesarios en las horas de mayor radiación protege la reserva de energía.",
          "El segundo ajuste es nutricional y de carga. Después de entrenar o moverte con intensidad, el cuerpo necesita recuperación sencilla, no una digestión larga que desvíe recursos. Adelantar una comida liviana y evitar cenas o almuerzos excesivos cerca de tu ventana sensible reduce el bajón posterior.",
          "El tercer ajuste es de estructura mental y movimiento. Programar una pausa real —sin pantallas ni pendientes— treinta a sesenta minutos antes de tu hora crítica ayuda a que el sistema nervioso no llegue saturado. Si aparece pie pesado, rigidez o arrastre, priorizá ejercicios en descarga o apoyos firmes antes que exigir distancia.",
          "Registrar estos patrones en un código local en tu propio dispositivo no reemplaza la historia clínica ni la consulta con tu neurólogo, pero sí te da memoria práctica: te permite comprobar qué combinaciones te drenan más y qué decisiones preventivas te devuelven estabilidad."
        ],
        en: [
          "People living with multiple sclerosis often notice that extreme fatigue rarely arrives in isolation; it builds as a compound load. A hot day, a demanding morning workout, and a heavy or late meal can pull exhaustion forward, turning the afternoon into a steep wall.",
          "The shift from reacting to anticipating starts hours earlier. Rather than waiting until you are depleted to stop, reading your daily context early gives you leverage: if your critical window is around 4:00 p.m. and heat is already climbing, prevention happens before the dip.",
          "The first lever is thermal and environmental. Heat can temporarily amplify fatigue, leg heaviness, and visual strain. Seeking shade, airflow, steady hydration, and fewer non-essential errands during peak warmth preserves baseline capacity.",
          "The second lever is nutrition and pacing. After higher physical output, aim for accessible recovery rather than a sluggish digestion spike. Lighter, better-timed meals before your sensitive window help limit secondary crashes.",
          "The third lever is deliberate down-regulation. Scheduling a true screen-free pause thirty to sixty minutes before your critical hour keeps cognitive load from compounding. If foot drag or stiffness shows up, favor supported, unloaded movements over distance.",
          "Keeping a local profile code on your device does not replace official medical records or neurology care, yet it builds practical pattern memory so you can test which routines protect your day."
        ]
      }
    },
    {
      id: "art_pie_pesado_largo",
      tags: ["pie_pesado", "piernas_espalda", "lado_izquierdo", "lado_derecho"],
      prioridadBase: 95,
      fuente: {
        es: "National MS Society (ES) & MedlinePlus",
        en: "National MS Society & MedlinePlus"
      },
      lectura: {
        es: "Lectura extensa (~500 palabras) · 3–4 min",
        en: "Long-form read (~500 words) · 3–4 min"
      },
      resumen: {
        es: "Por qué se siente el pie pesado o se arrastra al caminar y cómo combinar movilidad suave, apoyos y criterio clínico.",
        en: "Why foot heaviness or dragging happens and how to pair gentle mobility, support, and clinical judgment."
      },
      parrafos: {
        es: [
          "Sentir un pie pesado, notar que la punta cuesta despegarse del suelo o percibir un leve arrastre al caminar es uno de los relatos más habituales en la comunidad de esclerosis múltiple. Muchas personas lo describen como si llevaran un lastre invisible en el tobillo o en la pierna.",
          "Detrás de esa sensación suelen converger varios mecanismos: fatiga neuromuscular, rigidez en la pantorrilla, cambios en la conducción de señales y menor control fino al final del paso. En días de calor o fatiga acumulada, ese desajuste se vuelve todavía más evidente.",
          "Cuando se intenta compensar a la fuerza —apretando el ritmo o alargando caminatas sin descanso—, suele aparecer compensación postural en cadera y zona lumbar, además de mayor riesgo de tropiezos.",
          "Un enfoque prudente combina tres piezas: trabajo suave de movilidad (como dorsiflexión asistida o estiramientos sin rebotes), verificación del entorno y apoyos seguros, y pausas breves antes de perder estabilidad.",
          "Si el síntoma es nuevo, se intensifica de forma brusca o se acompaña de otros cambios neurológicos, la referencia siempre es tu neurólogo o equipo de rehabilitación."
        ],
        en: [
          "Feeling a heavy foot, noticing the toes catch on the floor, or dragging slightly while walking is a common experience in multiple sclerosis. Many people describe it as carrying an invisible weight around the ankle or calf.",
          "Several factors often overlap: neuromuscular fatigue, calf stiffness, altered signal conduction, and reduced fine control late in a stride. Heat and cumulative exertion tend to magnify these shifts.",
          "Pushing through with faster pace or longer walks without rest frequently triggers hip and lower-back compensation and raises trip risk.",
          "A grounded routine pairs gentle mobility work (such as assisted dorsiflexion or bounce-free stretches), safe environmental supports, and short breaks before balance erodes.",
          "Whenever a symptom is new, escalates abruptly, or appears alongside other neurological changes, consult your neurologist or rehab team."
        ]
      }
    }
  ]
};

function generarCodigoLocal() {
  return `EM-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

function cargarPerfil() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    if (!p.codigoLocal) p.codigoLocal = generarCodigoLocal();
    return p;
  } catch (e) {
    return null;
  }
}

function guardarPerfil(perfil) {
  const limpio = {
    ...DEFAULT_PROFILE,
    ...perfil,
    codigoLocal: perfil.codigoLocal || generarCodigoLocal()
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limpio));
  } catch (e) {
    // Continuar sin bloquear
  }
  return limpio;
}

function cargarHistorial() {
  try {
    const raw = localStorage.getItem(HISTORIAL_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function registrarEnHistorial(perfil) {
  try {
    const prev = cargarHistorial();
    const entrada = {
      fecha: new Date().toISOString().slice(0, 16).replace("T", " "),
      clima: perfil.clima,
      esfuerzoHoy: perfil.esfuerzoHoy,
      alimentacion: perfil.alimentacion,
      horaCritica: perfil.horaCritica || "16:00"
    };
    const next = [entrada, ...prev].slice(0, 14);
    localStorage.setItem(HISTORIAL_KEY, JSON.stringify(next));
    return next;
  } catch (e) {
    return [];
  }
}

function borrarTodoLocal() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(HISTORIAL_KEY);
  } catch (e) {
    // Ignorar
  }
}

function aplicarIdiomaOpciones(idioma) {
  const lang = idioma === "en" ? "en" : "es";
  const form = document.getElementById("form-presentacion");
  if (!form) return;

  Object.entries(OPCIONES_SELECT).forEach(([campo, mapa]) => {
    const select = form.elements[campo];
    if (!select || !mapa[lang]) return;
    Array.from(select.options).forEach((opt) => {
      if (mapa[lang][opt.value]) {
        opt.textContent = mapa[lang][opt.value];
      }
    });
  });

  const labelsMov = OPCIONES_MOVILIDAD[lang] || OPCIONES_MOVILIDAD.es;
  form.querySelectorAll('input[name="movilidad"]').forEach((cb) => {
    const texto = labelsMov[cb.value];
    if (!texto) return;
    const labelPadre = cb.closest("label");
    if (!labelPadre) return;
    const nodosTexto = Array.from(labelPadre.childNodes).filter((n) => n.nodeType === Node.TEXT_NODE);
    if (nodosTexto.length) {
      nodosTexto[nodosTexto.length - 1].textContent = ` ${texto}`;
    } else {
      labelPadre.appendChild(document.createTextNode(` ${texto}`));
    }
  });
}

function aplicarIdiomaUI(idioma) {
  const lang = idioma === "en" ? "en" : "es";
  const t = TEXTOS_UI[lang];
  document.documentElement.lang = lang;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  const setPh = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.placeholder = val;
  };

  setText("txt-titulo-app", t.tituloApp);
  setText("txt-bajada-app", t.bajadaApp);
  setText("btn-editar-perfil", t.btnEditar);
  setText("btn-borrar-perfil", t.btnBorrar);
  setText("txt-titulo-form", t.tituloForm);
  setText("lbl-codigo", t.lblCodigo);
  setText("lbl-nombre", t.lblNombre);
  setPh("nombre", t.phNombre);
  setText("lbl-correo", t.lblCorreo);
  setPh("correoOpcional", t.phCorreo);
  setText("lbl-tipo-em", t.lblTipoEM);
  setText("lbl-nivel", t.lblNivel);
  setText("lbl-dolor", t.lblDolor);
  setText("lbl-movilidad", t.lblMovilidad);
  setText("lbl-esfuerzo", t.lblEsfuerzo);
  setText("lbl-clima", t.lblClima);
  setText("lbl-momento", t.lblMomento);
  setText("lbl-hora-critica", t.lblHoraCritica);
  setText("lbl-alimentacion", t.lblAlimentacion);
  setText("lbl-vision", t.lblVision);
  setText("lbl-habitos", t.lblHabitos);
  setText("btn-guardar-contexto", t.btnGuardar);

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.classList.toggle("activo", btn.getAttribute("data-lang-btn") === lang);
  });

  aplicarIdiomaOpciones(lang);
}

function construirPlanAnticipacion(p, historial) {
  const lang = p.idioma === "en" ? "en" : "es";
  const hora = p.horaCritica || "16:00";
  const calor = p.clima === "calor";
  const esfuerzo = p.esfuerzoHoy === "alto";
  const comidaPesada = p.alimentacion === "pesada_tarde" || p.alimentacion === "irregular";

  const riesgo =
    (calor && esfuerzo) || (esfuerzo && comidaPesada)
      ? lang === "en"
        ? "High (sensitive window)"
        : "Alto (ventana sensible)"
      : lang === "en"
      ? "Moderate"
      : "Moderado";

  const acciones = [];
  if (calor || esfuerzo) {
    acciones.push(
      lang === "en"
        ? `Before ${hora}: move to shade/cooling, sip water, and reduce long walks.`
        : `Antes de las ${hora}: buscá frescura o sombra, hidratate a sorbos y reducí caminatas largas.`
    );
  }
  if (comidaPesada) {
    acciones.push(
      lang === "en"
        ? `Avoid heavy late meals before ${hora}; choose lighter, easier-to-digest food.`
        : `Evitá comidas pesadas o tardías antes de las ${hora}; preferí algo liviano y fácil de digerir.`
    );
  }
  if (!acciones.length) {
    acciones.push(
      lang === "en"
        ? `Keep short breaks every 60–90 min ahead of ${hora}.`
        : `Mantené pausas breves cada 60–90 min antes de las ${hora}.`
    );
  }

  const calorCount = historial.filter((h) => h.clima === "calor").length;
  const notaPatron =
    lang === "en"
      ? calorCount >= 2
        ? `Heat appeared in ${calorCount} of your last ${historial.length} local logs; keep early cooling active.`
        : "As you save more days locally, anticipation adapts to your patterns."
      : calorCount >= 2
      ? `El calor se repitió en ${calorCount} de tus últimos ${historial.length} registros locales; mantené el enfriamiento temprano.`
      : "A medida que guardes más días en este dispositivo, la anticipación se afina.";

  return { riesgo, hora, acciones, notaPatron };
}

function analizarPerfil(perfil, historial = []) {
  const p = { ...DEFAULT_PROFILE, ...perfil };
  const lang = p.idioma === "en" ? "en" : "es";
  const t = TEXTOS_UI[lang];
  const tokens = [
    ...p.movilidad,
    p.clima,
    p.esfuerzoHoy,
    p.momentoCansancio,
    p.alimentacion,
    p.habitos,
    p.tipoEM,
    p.nivelEtapa,
    p.dolorZonas
  ];

  const ordenar = (items) =>
    [...items]
      .map((item) => ({
        ...item,
        puntaje:
          (item.prioridadBase || 0) +
          item.tags.filter((tag) => tokens.includes(tag)).length * 25
      }))
      .sort((a, b) => b.puntaje - a.puntaje);

  return {
    lang,
    t,
    saludo: `${t.saludoPrefijo} ${p.nombre && p.nombre.trim() ? p.nombre.trim() : lang === "en" ? "you" : "vos"}`,
    codigoLocal: p.codigoLocal,
    correoOpcional: p.correoOpcional || t.noRegistrado,
    formatoLecturaComoda: p.vision === "fatiga_borrosa",
    planAnticipacion: construirPlanAnticipacion(p, historial),
    ejercicios: ordenar(CONTENIDOS.ejercicios),
    alimentacion: ordenar(CONTENIDOS.alimentacion),
    articulos: ordenar(CONTENIDOS.articulos),
    fuentes: FUENTES_REFERENCIA
  };
}

function renderizarPanel(container, data, historial) {
  const { lang, t } = data;
  container.classList.toggle("lectura-amplia", data.formatoLecturaComoda);
  const plan = data.planAnticipacion;

  const ejerciciosHtml = data.ejercicios
    .map(
      (e) => `
      <article class="tarjeta-derivacion">
        <h4>${e.titulo[lang]}</h4>
        <p class="meta-item">${e.duracion[lang]}</p>
        <p>${e.resumen[lang]}</p>
        <ol class="lista-pasos">${e.pasos[lang].map((s) => `<li>${s}</li>`).join("")}</ol>
      </article>`
    )
    .join("");

  const alimentacionHtml = data.alimentacion
    .map(
      (a) => `
      <article class="tarjeta-derivacion">
        <h4>${a.titulo[lang]}</h4>
        <p>${a.resumen[lang]}</p>
        <ul class="lista-pasos">${a.detalle[lang].map((d) => `<li>${d}</li>`).join("")}</ul>
      </article>`
    )
    .join("");

  const articulosHtml = data.articulos
    .map((art, i) => {
      const id = `art-full-${art.id}-${i}`;
      return `
      <article class="tarjeta-derivacion">
        <h4>${art.titulo[lang]}</h4>
        <p class="meta-item">${art.lectura[lang]} · ${art.fuente[lang]}</p>
        <p>${art.resumen[lang]}</p>
        <button type="button" class="btn-lectura" data-toggle-id="${id}" aria-expanded="false" aria-controls="${id}">
          ${t.btnLeer}
        </button>
        <div id="${id}" class="articulo-completo oculto">
          ${art.parrafos[lang].map((p) => `<p>${p}</p>`).join("")}
        </div>
      </article>`;
    })
    .join("");

  const fuentesHtml = data.fuentes
    .map((f) => {
      const ref = f.url
        ? `<a href="${f.url}" target="_blank" rel="noopener noreferrer">${f.url}</a>`
        : `<span>${f.referencia}</span>`;
      return `<li><strong>${f.nombre[lang]}</strong> — ${ref} (${f.nota[lang]})</li>`;
    })
    .join("");

  container.innerHTML = `
    <section>
      <h3>${data.saludo}</h3>
      <p class="meta-item">
        ${t.metaCodigo}: <strong>${data.codigoLocal}</strong> ·
        ${t.metaDias}: <strong>${historial.length}</strong> ·
        ${t.metaCorreo}: <strong>${data.correoOpcional}</strong>
      </p>
      <p class="aviso-aclaracion">${t.avisoLegal}</p>
    </section>

    <section class="bloque-alerta">
      <h3>${t.tituloAnticipacion}: ${plan.riesgo}</h3>
      <p class="meta-item">${t.horaCriticaTexto}: <strong>${plan.hora}</strong></p>
      <ul class="lista-pasos">${plan.acciones.map((x) => `<li>${x}</li>`).join("")}</ul>
      <p class="meta-item">${plan.notaPatron}</p>
    </section>

    <section><h3>${t.secEjercicios}</h3>${ejerciciosHtml}</section>
    <section><h3>${t.secAlimentacion}</h3>${alimentacionHtml}</section>
    <section><h3>${t.secArticulos}</h3>${articulosHtml}</section>
    <section class="bibliografia"><h3>${t.secBiblio}</h3><ul class="lista-pasos">${fuentesHtml}</ul></section>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-presentacion");
  const panel = document.getElementById("panel-derivacion");
  const btnEditar = document.getElementById("btn-editar-perfil");
  const btnBorrar = document.getElementById("btn-borrar-perfil");

  let perfil = cargarPerfil() || { ...DEFAULT_PROFILE, codigoLocal: generarCodigoLocal() };
  let historial = cargarHistorial();

  aplicarIdiomaUI(perfil.idioma);
  if (form) rellenarForm(form, perfil);

  if (cargarPerfil() && panel) {
    renderizarPanel(panel, analizarPerfil(perfil, historial), historial);
    if (form) form.classList.add("oculto");
  }

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      perfil = guardarPerfil({ ...perfil, idioma: btn.getAttribute("data-lang-btn") });
      aplicarIdiomaUI(perfil.idioma);
      if (panel && panel.innerHTML.trim()) {
        renderizarPanel(panel, analizarPerfil(perfil, historial), historial);
      }
    });
  });

  if (panel) {
    panel.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-toggle-id]");
      if (!btn) return;
      const cuerpo = document.getElementById(btn.getAttribute("data-toggle-id"));
      if (!cuerpo) return;
      const abierto = !cuerpo.classList.contains("oculto");
      cuerpo.classList.toggle("oculto", abierto);
      btn.setAttribute("aria-expanded", String(!abierto));
      const t = TEXTOS_UI[perfil.idioma === "en" ? "en" : "es"];
      btn.textContent = abierto ? t.btnLeer : t.btnCerrar;
    });
  }

  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      const movilidad = fd.getAll("movilidad");
      perfil = guardarPerfil({
        ...perfil,
        codigoLocal: (fd.get("codigoLocal") || "").toString().trim() || perfil.codigoLocal,
        nombre: (fd.get("nombre") || "").toString().trim(),
        correoOpcional: (fd.get("correoOpcional") || "").toString().trim(),
        tipoEM: fd.get("tipoEM") || perfil.tipoEM,
        nivelEtapa: fd.get("nivelEtapa") || perfil.nivelEtapa,
        dolorZonas: fd.get("dolorZonas") || perfil.dolorZonas,
        movilidad: movilidad.length ? movilidad : [...DEFAULT_PROFILE.movilidad],
        esfuerzoHoy: fd.get("esfuerzoHoy") || perfil.esfuerzoHoy,
        clima: fd.get("clima") || perfil.clima,
        momentoCansancio: fd.get("momentoCansancio") || perfil.momentoCansancio,
        horaCritica: fd.get("horaCritica") || perfil.horaCritica,
        alimentacion: fd.get("alimentacion") || perfil.alimentacion,
        vision: fd.get("vision") || perfil.vision,
        habitos: fd.get("habitos") || perfil.habitos
      });
      historial = registrarEnHistorial(perfil);
      if (panel) {
        renderizarPanel(panel, analizarPerfil(perfil, historial), historial);
        form.classList.add("oculto");
        panel.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  if (btnEditar && form) {
    btnEditar.addEventListener("click", () => {
      form.classList.remove("oculto");
      form.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (btnBorrar) {
    btnBorrar.addEventListener("click", () => {
      borrarTodoLocal();
      perfil = { ...DEFAULT_PROFILE, codigoLocal: generarCodigoLocal() };
      historial = [];
      aplicarIdiomaUI(perfil.idioma);
      if (panel) panel.innerHTML = "";
      if (form) {
        form.reset();
        rellenarForm(form, perfil);
        form.classList.remove("oculto");
      }
    });
  }
});

function rellenarForm(form, p) {
  [
    "codigoLocal", "nombre", "correoOpcional", "tipoEM", "nivelEtapa", "dolorZonas",
    "esfuerzoHoy", "clima", "momentoCansancio", "horaCritica", "alimentacion", "vision", "habitos"
  ].forEach((k) => {
    if (form.elements[k] && p[k] !== undefined) form.elements[k].value = p[k];
  });
  form.querySelectorAll('input[name="movilidad"]').forEach((cb) => {
    cb.checked = Array.isArray(p.movilidad) && p.movilidad.includes(cb.value);
  });
}
