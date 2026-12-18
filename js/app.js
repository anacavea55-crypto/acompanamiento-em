// check deploy// js/app.js - Acompañamiento EM bilingüe (ES/EN), 100 % local en el navegador.
const STORAGE_KEY = "em_acompanamiento_perfil_v4";
const HISTORIAL_KEY = "em_acompanamiento_historial_v2";

const FUENTES_REFERENCIA = [
  {
    nombre: { es: "Sociedad Nacional de Esclerosis Múltiple (ES)", en: "National Multiple Sclerosis Society" },
    url: "https://www.nationalmssociety.org/es/",
    nota: { es: "Síntomas, rehabilitación y vida cotidiana.", en: "Symptoms, rehabilitation, and daily living." }
  },
  {
    nombre: { es: "MedlinePlus (NIH)", en: "MedlinePlus (NIH)" },
    referencia: "medlineplus@service.govdelivery.com",
    nota: { es: "Fatiga, calor, visión y alimentación.", en: "Fatigue, heat, vision, and nutrition." }
  },
  {
    nombre: { es: "Observatorio de Esclerosis Múltiple", en: "Multiple Sclerosis Observatory" },
    referencia: "info@observatorioesclerosismultiple.c (incompleto)",
    nota: { es: "Divulgación; verificar enlace antes de citar.", en: "Outreach; verify link before citing." }
  }
];

const DEFAULT_PROFILE = {
  idioma: "es", codigoLocal: "", nombre: "", correoOpcional: "",
  tipoEM: "rr", nivelEtapa: "moderado", dolorZonas: "piernas_espalda",
  movilidad: ["pie_pesado"], vision: "sin_dificultad", clima: "calor",
  esfuerzoHoy: "moderado", momentoCansancio: "tarde", horaCritica: "16:00",
  alimentacion: "irregular", habitos: "pantallas_poco_descanso"
};

const TEXTOS_UI = {
  es: {
    tituloApp: "Acompañamiento cotidiano — Esclerosis Múltiple",
    bajadaApp: "Espacio gratuito y bilingüe de registro local y anticipación de fatiga. Correo opcional; no reemplaza a tu neurólogo.",
    btnEditar: "Editar contexto", btnBorrar: "Borrar datos locales",
    tituloForm: "Tu contexto rápido (correo opcional)",
    lblCodigo: "Código local (opcional)", lblNombre: "Nombre (opcional)", phNombre: "¿Cómo te llamamos?",
    lblCorreo: "Correo electrónico (opcional)", phCorreo: "tu-correo@ejemplo.com",
    lblTipoEM: "Tipo de EM", lblNivel: "Nivel / carga actual", lblDolor: "Zona de dolor o molestia",
    lblMovilidad: "Movilidad", lblEsfuerzo: "Esfuerzo del día", lblClima: "Clima actual",
    lblMomento: "Franja habitual de cansancio", lblHoraCritica: "Hora crítica a anticipar",
    lblAlimentacion: "Alimentación del día", lblVision: "Visión y lectura", lblHabitos: "Hábitos",
    btnGuardar: "Guardar contexto y ver anticipación", btnLeer: "Leer artículo completo", btnCerrar: "Cerrar lectura",
    avisoLegal: "Registro local de contexto. No es historia clínica oficial ni reemplaza a tu neurólogo.",
    saludoPrefijo: "Lectura para", metaCodigo: "Código", metaDias: "Días", metaCorreo: "Correo",
    noRegistrado: "no ingresado", tituloAnticipacion: "Anticipación preventiva",
    horaCriticaTexto: "Hora crítica", secEjercicios: "Ejercicios",
    secAlimentacion: "Alimentación y hábitos", secArticulos: "Artículos extensos", secBiblio: "Bibliografía"
  },
  en: {
    tituloApp: "Everyday Companion — Multiple Sclerosis",
    bajadaApp: "Free bilingual local tracking and fatigue anticipation. Email is optional; not neurology care.",
    btnEditar: "Edit context", btnBorrar: "Clear local data",
    tituloForm: "Quick context (optional email)",
    lblCodigo: "Local code (optional)", lblNombre: "Name (optional)", phNombre: "What should we call you?",
    lblCorreo: "Email (optional)", phCorreo: "you@example.com",
    lblTipoEM: "MS type", lblNivel: "Current load", lblDolor: "Pain or discomfort area",
    lblMovilidad: "Mobility", lblEsfuerzo: "Effort today", lblClima: "Weather",
    lblMomento: "Usual fatigue window", lblHoraCritica: "Critical hour",
    lblAlimentacion: "Nutrition today", lblVision: "Vision & reading", lblHabitos: "Habits",
    btnGuardar: "Save context & view anticipation", btnLeer: "Read full article", btnCerrar: "Close article",
    avisoLegal: "Local context log. Not an official medical record or neurology replacement.",
    saludoPrefijo: "Reading for", metaCodigo: "Code", metaDias: "Days", metaCorreo: "Email",
    noRegistrado: "not provided", tituloAnticipacion: "Preventive anticipation",
    horaCriticaTexto: "Critical hour", secEjercicios: "Exercises",
    secAlimentacion: "Nutrition & habits", secArticulos: "Long-form articles", secBiblio: "Bibliography"
  }
};

const OPCIONES_SELECT = {
  tipoEM: { es: { rr: "RR", sp: "SP", pp: "PP", no_definido: "No especificado" }, en: { rr: "RR", sp: "SP", pp: "PP", no_definido: "Unspecified" } },
  nivelEtapa: { es: { leve: "Leve", moderado: "Moderado", alto_apoyo: "Mayor apoyo" }, en: { leve: "Mild", moderado: "Moderate", alto_apoyo: "Higher support" } },
  dolorZonas: {
    es: { piernas_espalda: "Piernas / lumbar", articulaciones_rigidez: "Rigidez", cabeza_ocular: "Cabeza / ocular", sin_dolor: "Sin dolor" },
    en: { piernas_espalda: "Legs / lower back", articulaciones_rigidez: "Stiffness", cabeza_ocular: "Head / eye strain", sin_dolor: "No pain" }
  },
  esfuerzoHoy: { es: { bajo: "Suave", moderado: "Moderado", alto: "Intenso" }, en: { bajo: "Light", moderado: "Moderate", alto: "High" } },
  clima: { es: { calor: "Calor", templado: "Templado", frio: "Frío" }, en: { calor: "Heat", templado: "Mild", frio: "Cold" } },
  momentoCansancio: { es: { manana: "Mañana", tarde: "Tarde", noche: "Noche", todo_el_dia: "Todo el día" }, en: { manana: "Morning", tarde: "Afternoon", noche: "Evening", todo_el_dia: "All day" } },
  alimentacion: { es: { ordenada: "Liviana", irregular: "Irregular", pesada_tarde: "Pesada / tarde" }, en: { ordenada: "Light", irregular: "Irregular", pesada_tarde: "Heavy / late" } },
  vision: { es: { sin_dificultad: "Normal", fatiga_borrosa: "Letra amplia" }, en: { sin_dificultad: "Normal", fatiga_borrosa: "Large print" } },
  habitos: { es: { pantallas_poco_descanso: "Pantallas / poco descanso", pausas_activas: "Pausas activas" }, en: { pantallas_poco_descanso: "Screens / low rest", pausas_activas: "Scheduled breaks" } }
};

const OPCIONES_MOVILIDAD = {
  es: { pie_pesado: "Pie pesado / arrastre", lado_izquierdo: "Lado izquierdo", lado_derecho: "Lado derecho", sin_caminar: "Silla / apoyo" },
  en: { pie_pesado: "Heavy foot / drag", lado_izquierdo: "Left side", lado_derecho: "Right side", sin_caminar: "Wheelchair / support" }
};

const CONTENIDOS = {
  ejercicios: [{
    id: "dorsiflexion", tags: ["pie_pesado", "piernas_espalda"], prioridadBase: 100,
    titulo: { es: "Dorsiflexión asistida en descarga", en: "Assisted unloaded dorsiflexion" },
    duracion: { es: "3–5 min", en: "3–5 min" },
    resumen: { es: "Activar tobillo con toalla o apoyo antes de caminar.", en: "Cue ankle mobility with a towel or support before walking." },
    pasos: { es: ["Apoyá la pierna y usá toalla si cuesta subir.", "Cortá si hay tirón."], en: ["Support leg and use a towel if needed.", "Stop on pull or fatigue."] }
  }],
  alimentacion: [{
    id: "comida_liviana", tags: ["irregular", "pesada_tarde", "calor"], prioridadBase: 95,
    titulo: { es: "Comida liviana antes de tu pico", en: "Lighter meal before your peak" },
    resumen: { es: "Evitá digestiones pesadas antes de la hora crítica.", en: "Avoid heavy digestion right before your critical hour." },
    detalle: { es: ["Priorizá proteína accesible e hidratación a sorbos."], en: ["Favor accessible protein and steady hydration."] }
  }],
  articulos: [{
    id: "art_ventana", tags: ["calor", "tarde", "alto", "pesada_tarde"], prioridadBase: 100,
    fuente: { es: "National MS Society & MedlinePlus", en: "National MS Society & MedlinePlus" },
    lectura: { es: "~500 palabras · 3–4 min", en: "~500 words · 3–4 min" },
    resumen: { es: "Cómo anticipar la ventana de fatiga cruzando calor, esfuerzo y comida.", en: "How to anticipate fatigue windows by combining heat, effort, and meals." },
    parrafos: {
      es: [
        "En la esclerosis múltiple, la fatiga extrema suele acumularse por capas: un día caluroso, un entrenamiento exigente por la mañana y una comida pesada o tardía pueden adelantar el bajón antes de las 16:00.",
        "Anticipar implica actuar temprano: buscar sombra o frescura, hidratarte a sorbos y bajar exigencia visual 30–60 minutos antes de tu hora crítica.",
        "Si aparece pie pesado o rigidez, priorizá movilidad suave con apoyo y registrá el patrón en tu código local sin reemplazar a tu neurólogo."
      ],
      en: [
        "In multiple sclerosis, peak fatigue often compounds: heat, a demanding morning workout, and a heavy or late meal can pull exhaustion forward before 4:00 p.m.",
        "Anticipation starts early: cool down, sip water, and reduce screen load 30–60 minutes ahead of your critical hour.",
        "If foot drag or stiffness appears, favor supported mobility and keep local pattern notes without replacing neurology care."
      ]
    }
  }]
};

const codeGen = () => `EM-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
const loadJson = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const saveJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

function aplicarIdioma(lang) {
  const l = lang === "en" ? "en" : "es";
  const t = TEXTOS_UI[l];
  document.documentElement.lang = l;
  const map = {
    "txt-titulo-app": t.tituloApp, "txt-bajada-app": t.bajadaApp, "btn-editar-perfil": t.btnEditar,
    "btn-borrar-perfil": t.btnBorrar, "txt-titulo-form": t.tituloForm, "lbl-codigo": t.lblCodigo,
    "lbl-nombre": t.lblNombre, "lbl-correo": t.lblCorreo, "lbl-tipo-em": t.lblTipoEM,
    "lbl-nivel": t.lblNivel, "lbl-dolor": t.lblDolor, "lbl-movilidad": t.lblMovilidad,
    "lbl-esfuerzo": t.lblEsfuerzo, "lbl-clima": t.lblClima, "lbl-momento": t.lblMomento,
    "lbl-hora-critica": t.lblHoraCritica, "lbl-alimentacion": t.lblAlimentacion,
    "lbl-vision": t.lblVision, "lbl-habitos": t.lblHabitos, "btn-guardar-contexto": t.btnGuardar
  };
  Object.entries(map).forEach(([id, txt]) => { const el = document.getElementById(id); if (el) el.textContent = txt; });
  const n = document.getElementById("nombre"); if (n) n.placeholder = t.phNombre;
  const c = document.getElementById("correoOpcional"); if (c) c.placeholder = t.phCorreo;
  document.querySelectorAll("[data-lang-btn]").forEach((b) => b.classList.toggle("activo", b.dataset.langBtn === l));

  const form = document.getElementById("form-presentacion");
  if (!form) return;
  Object.entries(OPCIONES_SELECT).forEach(([k, m]) => {
    const sel = form.elements[k];
    if (sel) Array.from(sel.options).forEach((o) => { if (m[l][o.value]) o.textContent = m[l][o.value]; });
  });
  form.querySelectorAll('input[name="movilidad"]').forEach((cb) => {
    const lbl = cb.closest("label"), txt = OPCIONES_MOVILIDAD[l][cb.value];
    if (lbl && txt) {
      const nodes = Array.from(lbl.childNodes).filter((x) => x.nodeType === Node.TEXT_NODE);
      (nodes[nodes.length - 1] ?? lbl.appendChild(document.createTextNode(""))).textContent = ` ${txt}`;
    }
  });
}

function renderPanel(panel, p, hist) {
  const l = p.idioma === "en" ? "en" : "es", t = TEXTOS_UI[l];
  panel.classList.toggle("lectura-amplia", p.vision === "fatiga_borrosa");
  const alto = (p.clima === "calor" && p.esfuerzoHoy === "alto") || (p.esfuerzoHoy === "alto" && p.alimentacion !== "ordenada");
  const riesgo = alto ? (l === "en" ? "High" : "Alto") : (l === "en" ? "Moderate" : "Moderado");
  const acciones = [
    l === "en" ? `Before ${p.horaCritica}: cool down, hydrate, and lower load.` : `Antes de las ${p.horaCritica}: refrescate, hidratate y bajá carga.`,
    p.alimentacion !== "ordenada" ? (l === "en" ? "Keep meals light ahead of your peak." : "Comida liviana antes del pico.") : (l === "en" ? "Keep scheduled breaks." : "Mantené pausas cortas.")
  ];
  panel.classList.remove("oculto");
  panel.innerHTML = `
    <h3>${t.saludoPrefijo} ${p.nombre || (l === "en" ? "you" : "vos")}</h3>
    <p class="meta-item">${t.metaCodigo}: <strong>${p.codigoLocal}</strong> · ${t.metaDias}: <strong>${hist.length}</strong> · ${t.metaCorreo}: <strong>${p.correoOpcional || t.noRegistrado}</strong></p>
    <p class="aviso-aclaracion">${t.avisoLegal}</p>
   const lang = (typeof l !== "undefined" && l === "en") ? "en" : "es";
const safeArr = (arr) => (Array.isArray(arr) ? arr.filter(Boolean) : []);
const txt = (obj, key = "titulo") => obj?.[key]?.[lang] ?? obj?.[key]?.es ?? obj?.[key]?.en ?? "";

panel.innerHTML = `
  <h3>${t.saludoPrefijo} ${p.nombre || (lang === "en" ? "you" : "vos")}</h3>
  <p class="meta-item">${t.metaCodigo}: <strong>${p.codigoLocal}</strong> · ${t.metaDias}: <strong>${hist.length}</strong></p>
  <p class="aviso-aclaracion">${t.avisoLegal}</p>
  <div class="bloque-alerta">
    <h3>${t.tituloAnticipacion}: ${riesgo} (${t.horaCriticaTexto} ${p.horaCritica})</h3>
    <ul>${safeArr(acciones).map((a) => `<li>${a}</li>`).join("")}</ul>
  </div>
  <h3>${t.secEjercicios}</h3>
  ${safeArr(CONTENIDOS?.ejercicios).map((e) => `<article class="tarjeta-derivacion"><h4>${txt(e)}</h4></article>`).join("")}
  <h3>${t.secAlimentacion}</h3>
  ${safeArr(CONTENIDOS?.alimentacion).map((a) => `<article class="tarjeta-derivacion"><h4>${txt(a)}</h4></article>`).join("")}
  <h3>${t.secArticulos}</h3>
  ${safeArr(CONTENIDOS?.articulos).map((art) => `<article class="tarjeta-derivacion"><h4>${txt(art)}</h4></article>`).join("")}
  <section class="bibliografia">
    <h3>${t.secBiblio}</h3>
    <ul>${safeArr(FUENTES_REFERENCIA).map((f) => `<li><strong>${txt(f, "nombre")}</strong> — ${f?.url ?? ""}</li>`).join("")}</ul>
  </section>
`;

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-presentacion"), panel = document.getElementById("panel-derivacion");
  let perfil = { ...DEFAULT_PROFILE, ...loadJson(STORAGE_KEY, {}), codigoLocal: loadJson(STORAGE_KEY, {})?.codigoLocal || codeGen() };
  let hist = loadJson(HISTORIAL_KEY, []);
  const fill = () => {
    Object.keys(DEFAULT_PROFILE).forEach((k) => {
      if (form?.elements[k] && k !== "movilidad" && k !== "idioma") form.elements[k].value = perfil[k];
    });
    form?.querySelectorAll('input[name="movilidad"]').forEach((cb) => { cb.checked = perfil.movilidad.includes(cb.value); });
  };
  aplicarIdioma(perfil.idioma); fill();
  if (localStorage.getItem(STORAGE_KEY) && panel) { renderPanel(panel, perfil, hist); form?.classList.add("oculto"); }
  document.querySelectorAll("[data-lang-btn]").forEach((b) => b.addEventListener("click", () => {
    perfil.idioma = b.dataset.langBtn; saveJson(STORAGE_KEY, perfil); aplicarIdioma(perfil.idioma);
    if (panel?.innerHTML.trim()) renderPanel(panel, perfil, hist);
  }));
  panel?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle]"); if (!btn) return;
    const box = document.getElementById(btn.dataset.toggle); if (!box) return;
    const open = !box.classList.contains("oculto"); box.classList.toggle("oculto", open);
    const t = TEXTOS_UI[perfil.idioma === "en" ? "en" : "es"]; btn.textContent = open ? t.btnLeer : t.btnCerrar;
  });
form?.addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      const fd = new FormData(form);
      const mov = fd.getAll("movilidad");
      perfil = {
        ...perfil,
        codigoLocal: String(fd.get("codigoLocal") || "").trim() || perfil.codigoLocal,
        nombre: String(fd.get("nombre") || "").trim(),
        correoOpcional: String(fd.get("correoOpcional") || "").trim(),
        movilidad: mov.length ? mov : perfil.movilidad
      };
      ["tipoEM","nivelEtapa","dolorZonas","esfuerzoHoy","clima","momentoCansancio","horaCritica","alimentacion","vision","habitos"].forEach((k) => {
        const v = fd.get(k);
        if (v) perfil[k] = String(v);
      });
      hist = [{ fecha: new Date().toISOString().slice(0, 16).replace("T", " "), clima: perfil.clima }, ...hist].slice(0, 14);
      saveJson(STORAGE_KEY, perfil);
      saveJson(HISTORIAL_KEY, hist);
      if (panel) {
        renderPanel(panel, perfil, hist);
        panel.classList.remove("oculto");
        form.classList.add("oculto");
        panel.scrollIntoView({ behavior: "smooth" });
      }
    } catch (err) {
      alert("Error al guardar: " + err.message);
    }
  });
  document.getElementById("btn-editar-perfil")?.addEventListener("click", () => { form?.classList.remove("oculto"); form?.scrollIntoView({ behavior: "smooth" }); });
  document.getElementById("btn-borrar-perfil")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY); localStorage.removeItem(HISTORIAL_KEY);
    perfil = { ...DEFAULT_PROFILE, codigoLocal: codeGen() }; hist = [];
    if (panel) { panel.innerHTML = ""; panel.classList.add("oculto"); }
    form?.reset(); fill(); aplicarIdioma(perfil.idioma); form?.classList.remove("oculto");
  });
});
