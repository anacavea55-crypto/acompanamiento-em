// js/app.js - Acompañamiento EM con anticipación de fatiga, lectura desplegable y bibliografía
// 100 % local en el navegador (localStorage): sin correos, sin servidores ni bases externas.

const STORAGE_KEY = "em_acompanamiento_perfil_v3";
const HISTORIAL_KEY = "em_acompanamiento_historial_v1";

const FUENTES_REFERENCIA = [
  {
    nombre: "Sociedad Nacional de Esclerosis Múltiple (ES)",
    url: "https://www.nationalmssociety.org/es/",
    nota: "Síntomas, rehabilitación, movilidad y vida cotidiana."
  },
  {
    nombre: "MedlinePlus (NIH / Biblioteca Nacional de Medicina)",
    referencia: "medlineplus@service.govdelivery.com",
    nota: "Información general sobre fatiga, calor, visión y alimentación."
  },
  {
    nombre: "Observatorio de Esclerosis Múltiple",
    referencia: "info@observatorioesclerosismultiple.c (incompleto en registro)",
    nota: "Experiencias y divulgación; verificar enlace directo antes de citar."
  }
];

const DEFAULT_PROFILE = {
  codigoLocal: "",
  nombre: "",
  tipoEM: "rr", // rr | sp | pp | no_definido
  nivelEtapa: "moderado", // leve | moderado | alto_apoyo
  dolorZonas: "piernas_espalda", // sin_dolor | piernas_espalda | articulaciones_rigidez | cabeza_ocular
  movilidad: ["pie_pesado"],
  vision: "sin_dificultad",
  clima: "calor",
  esfuerzoHoy: "moderado", // bajo | moderado | alto
  momentoCansancio: "tarde", // manana | tarde | noche | todo_el_dia
  horaCritica: "16:00",
  alimentacion: "irregular", // ordenada | irregular | pesada_tarde
  habitos: "pantallas_poco_descanso"
};

const CONTENIDOS = {
  ejercicios: [
    {
      id: "pie_pesado_dorsiflexion",
      titulo: "Dorsiflexión asistida o en descarga (pie pesado / arrastre)",
      tags: ["pie_pesado", "piernas_espalda"],
      prioridadBase: 100,
      duracion: "3–5 min · Sentada o recostada",
      resumen: "Activar tobillo y empeine con apoyo o toalla antes de caminar tramos largos.",
      pasos: [
        "Sentate con respaldo firme o recostate con la pierna apoyada.",
        "Usá toalla o banda suave bajo el antepié si cuesta elevar la punta.",
        "Cortá en cuanto aparezca tirón o fatiga."
      ]
    },
    {
      id: "pantorrilla_apoyo",
      titulo: "Estiramiento suave de pantorrilla y talones/puntas con apoyo",
      tags: ["pie_pesado", "articulaciones_rigidez"],
      prioridadBase: 90,
      duracion: "3–5 min · Apoyo firme",
      resumen: "Reducir rigidez posterior sin rebotes para cuidar la zancada.",
      pasos: [
        "Sostenete de una mesa firme, pared o respaldo estable.",
        "Hacé estiramientos breves y pausá si hay dolor."
      ]
    },
    {
      id: "descarga_silla_cama",
      titulo: "Movilidad suave en descarga (silla o cama)",
      tags: ["lado_izquierdo", "lado_derecho", "sin_caminar", "alto_apoyo"],
      prioridadBase: 105,
      duracion: "3–5 min · Sin exigir marcha",
      resumen: "Prioriza rango cómodo y seguridad cuando hay asimetría o apoyo constante.",
      pasos: [
        "Buscá postura estable con buen soporte lumbar y pélvico.",
        "Mové segmentos sin forzar equilibrio ni sostener apnea."
      ]
    },
    {
      id: "pausa_termica_previa",
      titulo: "Pausa preventiva en sombra o frescura + respiración",
      tags: ["calor", "tarde", "todo_el_dia", "alto"],
      prioridadBase: 96,
      duracion: "5–10 min · Antes del pico",
      resumen: "Bajar carga térmica y visual antes de la hora en que suele golpear el agotamiento.",
      pasos: [
        "Cortá pantallas y pasá a un ambiente fresco unos 30–60 min antes de tu pico.",
        "Hidratate a sorbos y retomá con tareas de baja demanda."
      ]
    }
  ],
  alimentacion: [
    {
      id: "prevencion_pesadez_tarde",
      titulo: "Comidas livianas y anticipadas en días de calor o esfuerzo",
      tags: ["irregular", "pesada_tarde", "calor"],
      prioridadBase: 98,
      resumen: "Evitar digestiones pesadas cerca del mediodía/tarde ayuda a no sumar somnolencia.",
      detalle: [
        "Si entrenaste fuerte por la mañana, priorizá proteína accesible y algo fresco sin saturar grasas.",
        "Evitá dejar el plato principal muy tarde o muy abundante antes de tu franja crítica."
      ]
    },
    {
      id: "base_practica_diaria",
      titulo: "Reserva simple para días de poca batería",
      tags: ["ordenada", "irregular"],
      prioridadBase: 75,
      resumen: "Tener resuelto lo básico reduce decisiones cuando baja la energía.",
      detalle: [
        "Frutas, verduras, fibra y líquidos a mano; ajustá texturas si hay molestias al tragar."
      ]
    }
  ],
  articulos: [
    {
      id: "art_pie_pesado",
      titulo: "Por qué se siente el pie pesado o se arrastra al caminar",
      tags: ["pie_pesado"],
      prioridadBase: 100,
      fuente: "Sociedad Nacional de Esclerosis Múltiple (ES) / MedlinePlus",
      lectura: "Lectura completa · 2–3 min",
      resumen: "Fatiga neuromuscular, rigidez y control del tobillo al avanzar.",
      parrafos: [
        "El pie pesado o el arrastre suelen aparecer cuando se suman debilidad o fatiga muscular, rigidez en la pantorrilla y menor precisión en el dorsiflexor al final del recorrido.",
        "Forzar el paso cuando la pierna ya está saturada eleva el riesgo de tropiezos. Conviene alternar movilidad suave, apoyo seguro y descansos cortos."
      ]
    },
    {
      id: "art_ventana_fatiga",
      titulo: "Anticipar las horas de fatiga extrema: calor, esfuerzo y ritmo",
      tags: ["calor", "tarde", "todo_el_dia", "alto"],
      prioridadBase: 97,
      fuente: "MedlinePlus / Sociedad Nacional de Esclerosis Múltiple (ES)",
      lectura: "Lectura completa · 2–3 min",
      resumen: "Cómo leer el cruce entre temperatura, entrenamiento matinal y comida pesada.",
      parrafos: [
        "El calor ambiental y el gasto físico pueden intensificar de forma temporal la fatiga y los síntomas motores o visuales.",
        "Cruzar tu registro diario con la hora en que solés caer permite adelantar el enfriamiento, bajar exigencia cognitiva y elegir comidas más livianas antes del pico."
      ]
    },
    {
      id: "art_alcance_registro",
      titulo: "Registro local de contexto vs. historia clínica médica",
      tags: ["rr", "sp", "pp", "no_definido"],
      prioridadBase: 80,
      fuente: "Criterio de acompañamiento y fuentes de referencia",
      lectura: "Lectura completa · 2 min",
      resumen: "Qué guarda este código en tu navegador y por qué no reemplaza al neurólogo.",
      parrafos: [
        "El código local solo identifica tu perfil en este dispositivo para recordar preferencias y patrones sin enviar datos a terceros.",
        "No constituye una historia clínica oficial ni un diagnóstico: llevá siempre cambios sostenidos de dolor, marcha, visión o recaídas a tu equipo de neurología."
      ]
    }
  ]
};

function generarCodigoLocal() {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `EM-${rand}`;
}

function cargarPerfil() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    if (!parsed.codigoLocal) parsed.codigoLocal = generarCodigoLocal();
    return parsed;
  } catch (e) {
    return null;
  }
}

function guardarPerfil(perfil) {
  try {
    const limpio = {
      ...DEFAULT_PROFILE,
      ...perfil,
      codigoLocal: perfil.codigoLocal || generarCodigoLocal()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limpio));
    return limpio;
  } catch (e) {
    return perfil;
  }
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
      horaCritica: perfil.horaCritica || "16:00",
      dolorZonas: perfil.dolorZonas
    };
    const siguiente = [entrada, ...prev].slice(0, 14);
    localStorage.setItem(HISTORIAL_KEY, JSON.stringify(siguiente));
    return siguiente;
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

function construirPlanAnticipacion(p, historial) {
  const hora = p.horaCritica || "16:00";
  const acciones = [];
  let riesgo = "Moderado";

  const calorAlto = p.clima === "calor";
  const esfuerzoFuerte = p.esfuerzoHoy === "alto";
  const comidaPesada = p.alimentacion === "pesada_tarde" || p.alimentacion === "irregular";
  const etapaPesada = p.nivelEtapa === "alto_apoyo" || p.tipoEM === "sp" || p.tipoEM === "pp";

  if ((calorAlto && esfuerzoFuerte) || (esfuerzoFuerte && comidaPesada) || (calorAlto && etapaPesada)) {
    riesgo = "Alto (ventana sensible)";
  } else if (!calorAlto && !esfuerzoFuerte && p.alimentacion === "ordenada") {
    riesgo = "Bajo a moderado";
  }

  if (calorAlto || esfuerzoFuerte) {
    acciones.push(
      `Antes de las ${hora}: buscá frescura, sombra o ventilación y reducí desplazamientos largos en la franja de mayor calor.`
    );
  }
  if (comidaPesada) {
    acciones.push(
      `Evitá comidas pesadas o tardías antes de las ${hora}; preferí algo liviano, fresco e hidratación gradual.`
    );
  }
  if (p.dolorZonas !== "sin_dolor") {
    acciones.push(
      `Programá una descarga corta (piernas/espalda/rigidez o descanso visual) 30–45 minutos antes de tu pico.`
    );
  }
  if (acciones.length === 0) {
    acciones.push(
      `Mantené pausas cortas cada 60–90 minutos y respetá el ritmo antes de las ${hora}.`
    );
  }

  const registrosCalorFatiga = historial.filter((h) => h.clima === "calor").length;
  const notaPatron =
    registrosCalorFatiga >= 2
      ? `En tus últimos ${historial.length} registros locales ya se repitió ${registrosCalorFatiga} veces el combo de calor; conviene sostener el plan preventivo temprano.`
      : "A medida que guardes días distintos en este dispositivo, la app afinará la alerta de tu franja crítica.";

  return { riesgo, hora, acciones, notaPatron };
}

function analizarPerfil(perfil, historial = []) {
  const p = { ...DEFAULT_PROFILE, ...perfil };
  const nombreSaludo = p.nombre && p.nombre.trim() ? p.nombre.trim() : "vos";
  const alertas = [];

  if (p.movilidad.includes("pie_pesado")) {
    alertas.push("Pie pesado / arrastre: dorsiflexión asistida, apoyo seguro y pausas breves.");
  }
  if (p.movilidad.some((m) => ["lado_izquierdo", "lado_derecho", "sin_caminar"].includes(m))) {
    alertas.push("Movilidad adaptada: prioridad a descarga en silla o cama sin forzar marcha.");
  }
  if (p.clima === "calor") {
    alertas.push("Calor activo: puede amplificar fatiga y rigidez temporal; anticipá enfriamiento.");
  }
  if (p.dolorZonas !== "sin_dolor") {
    alertas.push(`Molestia registrada (${p.dolorZonas.replace("_", " ")}): dosificá carga antes del pico.`);
  }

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
      .map((item) => {
        const hits = item.tags.filter((t) => tokens.includes(t)).length;
        return { ...item, puntaje: (item.prioridadBase || 0) + hits * 25 };
      })
      .sort((a, b) => b.puntaje - a.puntaje);

  return {
    saludo: `Lectura de acompañamiento para ${nombreSaludo}`,
    codigoLocal: p.codigoLocal,
    avisoLegal:
      "Registro local de contexto y acompañamiento cotidiano. No es historia clínica oficial, diagnóstico ni reemplazo de tu neurólogo.",
    formatoLecturaComoda: p.vision === "fatiga_borrosa",
    planAnticipacion: construirPlanAnticipacion(p, historial),
    alertas,
    ejerciciosDerivados: ordenar(CONTENIDOS.ejercicios),
    alimentacionDerivada: ordenar(CONTENIDOS.alimentacion),
    articulosDerivados: ordenar(CONTENIDOS.articulos),
    fuentes: FUENTES_REFERENCIA
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-presentacion");
  const panel = document.getElementById("panel-derivacion");
  const btnEditar = document.getElementById("btn-editar-perfil");
  const btnReset = document.getElementById("btn-borrar-perfil");

  let perfilGuardado = cargarPerfil();
  let historial = cargarHistorial();

  if (perfilGuardado && panel) {
    renderizarPanel(panel, analizarPerfil(perfilGuardado, historial), perfilGuardado, historial);
    if (form) form.classList.add("oculto");
  }

  if (panel) {
    panel.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-toggle-id]");
      if (!btn) return;
      const cuerpo = document.getElementById(btn.getAttribute("data-toggle-id"));
      if (!cuerpo) return;
      const abierto = !cuerpo.classList.contains("oculto");
      cuerpo.classList.toggle("oculto", abierto);
      btn.setAttribute("aria-expanded", String(!abierto));
      btn.textContent = abierto ? "Leer artículo completo" : "Cerrar lectura";
    });
  }

  if (form) {
    if (perfilGuardado) rellenarFormulario(form, perfilGuardado);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      perfilGuardado = guardarPerfil(leerFormulario(form));
      historial = registrarEnHistorial(perfilGuardado);
      if (panel) {
        renderizarPanel(panel, analizarPerfil(perfilGuardado, historial), perfilGuardado, historial);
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

  if (btnReset) {
    btnReset.addEventListener("click", () => {
      borrarTodoLocal();
      perfilGuardado = null;
      historial = [];
      if (panel) panel.innerHTML = "";
      if (form) {
        form.reset();
        form.classList.remove("oculto");
      }
    });
  }
});

function leerFormulario(form) {
  const data = new FormData(form);
  const movilidad = data.getAll("movilidad");
  const actual = cargarPerfil();
  return {
    codigoLocal: (data.get("codigoLocal") || "").toString().trim() || actual?.codigoLocal || generarCodigoLocal(),
    nombre: (data.get("nombre") || "").toString().trim(),
    tipoEM: data.get("tipoEM") || DEFAULT_PROFILE.tipoEM,
    nivelEtapa: data.get("nivelEtapa") || DEFAULT_PROFILE.nivelEtapa,
    dolorZonas: data.get("dolorZonas") || DEFAULT_PROFILE.dolorZonas,
    movilidad: movilidad.length ? movilidad : [...DEFAULT_PROFILE.movilidad],
    vision: data.get("vision") || DEFAULT_PROFILE.vision,
    clima: data.get("clima") || DEFAULT_PROFILE.clima,
    esfuerzoHoy: data.get("esfuerzoHoy") || DEFAULT_PROFILE.esfuerzoHoy,
    momentoCansancio: data.get("momentoCansancio") || DEFAULT_PROFILE.momentoCansancio,
    horaCritica: data.get("horaCritica") || DEFAULT_PROFILE.horaCritica,
    alimentacion: data.get("alimentacion") || DEFAULT_PROFILE.alimentacion,
    habitos: data.get("habitos") || DEFAULT_PROFILE.habitos
  };
}

function rellenarFormulario(form, perfil) {
  const campos = [
    "codigoLocal", "nombre", "tipoEM", "nivelEtapa", "dolorZonas",
    "vision", "clima", "esfuerzoHoy", "momentoCansancio", "horaCritica",
    "alimentacion", "habitos"
  ];
  campos.forEach((k) => {
    if (form.elements[k] && perfil[k] !== undefined) form.elements[k].value = perfil[k];
  });
  form.querySelectorAll('input[name="movilidad"]').forEach((input) => {
    input.checked = Array.isArray(perfil.movilidad) && perfil.movilidad.includes(input.value);
  });
}

function renderizarEjercicios(lista) {
  return lista.map((item) => `
    <article class="tarjeta-derivacion">
      <h4>${item.titulo}</h4>
      <p class="meta-item">${item.duracion}</p>
      <p>${item.resumen}</p>
      <ol class="lista-pasos">${item.pasos.map((p) => `<li>${p}</li>`).join("")}</ol>
    </article>
  `).join("");
}

function renderizarAlimentacion(lista) {
  return lista.map((item) => `
    <article class="tarjeta-derivacion">
      <h4>${item.titulo}</h4>
      <p>${item.resumen}</p>
      <ul class="lista-pasos">${item.detalle.map((d) => `<li>${d}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderizarArticulos(lista) {
  return lista.map((item, idx) => {
    const cuerpoId = `articulo-cuerpo-${item.id}-${idx}`;
    return `
      <article class="tarjeta-derivacion">
        <h4>${item.titulo}</h4>
        <p class="meta-item">${item.lectura} · Fuente: ${item.fuente}</p>
        <p>${item.resumen}</p>
        <button
          type="button"
          class="btn-lectura"
          data-toggle-id="${cuerpoId}"
          aria-expanded="false"
          aria-controls="${cuerpoId}"
        >Leer artículo completo</button>
        <div id="${cuerpoId}" class="articulo-completo oculto">
          ${item.parrafos.map((par) => `<p>${par}</p>`).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function renderizarFuentes(fuentes) {
  return `
    <ul class="lista-pasos">
      ${fuentes.map((f) => {
        const ref = f.url
          ? `<a href="${f.url}" target="_blank" rel="noopener noreferrer">${f.url}</a>`
          : `<span>${f.referencia}</span>`;
        return `<li><strong>${f.nombre}</strong> — ${ref} (${f.nota})</li>`;
      }).join("")}
    </ul>
  `;
}

function renderizarPanel(container, analisis, perfil, historial) {
  container.classList.toggle("lectura-amplia", analisis.formatoLecturaComoda);
  const plan = analisis.planAnticipacion;

  container.innerHTML = `
    <section class="resumen-lectura">
      <h3>${analisis.saludo}</h3>
      <p class="meta-item">Código local de dispositivo: <strong>${analisis.codigoLocal}</strong> · Días registrados aquí: <strong>${historial.length}</strong></p>
      <p class="aviso-aclaracion">${analisis.avisoLegal}</p>
      <ul class="lista-lectura">${analisis.alertas.map((a) => `<li>${a}</li>`).join("")}</ul>
    </section>

    <section class="bloque-alerta">
      <h3>Anticipación preventiva · Riesgo estimado: ${plan.riesgo}</h3>
      <p class="meta-item">Franja crítica configurada: <strong>${plan.hora}</strong></p>
      <ul class="lista-pasos">${plan.acciones.map((acc) => `<li>${acc}</li>`).join("")}</ul>
      <p class="estado-guardado">${plan.notaPatron}</p>
    </section>

    <section id="seccion-ejercicios">
      <h3>Ejercicios recomendados</h3>
      ${renderizarEjercicios(analisis.ejerciciosDerivados)}
    </section>

    <section id="seccion-alimentacion">
      <h3>Alimentación y hábitos cotidianos</h3>
      ${renderizarAlimentacion(analisis.alimentacionDerivada)}
    </section>

    <section id="seccion-articulos">
      <h3>Artículos (con lectura desplegable)</h3>
      ${renderizarArticulos(analisis.articulosDerivados)}
    </section>

    <section id="seccion-bibliografia" class="bibliografia">
      <h3>Bibliografía y base de consulta</h3>
      ${renderizarFuentes(analisis.fuentes)}
    </section>
  `;
}
