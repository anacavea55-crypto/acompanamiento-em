// js/app.js - Motor de presentación inicial, lectura y derivación (sin servidores ni correos)

const STORAGE_KEY = "em_acompanamiento_perfil_v1";

const DEFAULT_PROFILE = {
  nombre: "",
  etapa: "en_movimiento", // en_movimiento | mas_desgaste | fluctuante
  movilidad: ["pie_pesado"], // pie_pesado | lado_izquierdo | lado_derecho | sin_caminar | rigidez_fatiga
  vision: "sin_dificultad", // sin_dificultad | fatiga_borrosa
  clima: "calor", // calor | frio | templado
  momentoCansancio: "tarde", // manana | tarde | noche | todo_el_dia
  alimentacion: "irregular", // ordenada | irregular | pesada_tarde
  habitos: "pantallas_poco_descanso" // pausas_activas | pantallas_poco_descanso
};

// Contenidos base de derivación: Ejercicios, Alimentación y Artículos
const CONTENIDOS = {
  ejercicios: [
    {
      id: "pie_pesado_dorsiflexion",
      titulo: "Dorsiflexión asistida o en descarga (pie pesado / arrastre)",
      tags: ["pie_pesado"],
      prioridadBase: 100,
      duracion: "3–5 min · Sentada o acostada",
      resumen:
        "Llevá suavemente la punta del pie hacia arriba (hacia la espinilla) con el resto de la pierna tranquila. Si cuesta levantarla, usá una toalla enrollada, banda elástica o cinta bajo el antepié y acompañá sin forzar ni buscar agotamiento."
    },
    {
      id: "pie_pesado_pantorrilla_apoyo",
      titulo: "Estiramiento suave de pantorrilla y talones/puntas con apoyo",
      tags: ["pie_pesado", "rigidez_fatiga"],
      prioridadBase: 90,
      duracion: "3–5 min · Con apoyo firme",
      resumen:
        "La tensión en la pantorrilla dificulta flexionar el tobillo al dar el paso. Realizá estiramientos suaves sin tirones y, si tenés equilibrio seguro tomándote de un respaldo o mesa, alterná subir a puntas y apoyar talones con pausas."
    },
    {
      id: "adaptado_movilidad_reducida",
      titulo: "Movilidad suave y segura en descarga (silla o cama)",
      tags: ["lado_izquierdo", "lado_derecho", "sin_caminar"],
      prioridadBase: 105,
      duracion: "3–5 min · Sin exigir marcha",
      resumen:
        "Priorizá movimientos cortos, controlados y cómodos en silla o en posición recostada, respetando cualquier limitación de un lado o del caminar. Nunca fuerces posturas inestables ni busques cansancio muscular."
    },
    {
      id: "micro_pausa_descarga",
      titulo: "Micro-pausa de descarga y respiración tranquila",
      tags: ["pie_pesado", "lado_izquierdo", "lado_derecho", "sin_caminar", "rigidez_fatiga"],
      prioridadBase: 85,
      duracion: "5–10 min · Ritmo pausado",
      resumen:
        "Cuando el cansancio o el calor aprietan, frená antes de colapsar: hacé respiraciones lentas y cómodas o recostate un momento en un lugar fresco y con poca luz para descargar el sistema."
    }
  ],
  alimentacion: [
    {
      id: "comidas_livianas_regulares",
      titulo: "Comidas simples, livianas y sin saltear en exceso",
      tags: ["irregular", "pesada_tarde"],
      prioridadBase: 95,
      resumen:
        "Las comidas muy pesadas o tardías suelen sumar pesadez digestiva y sensación de bajón. Elegí platos sencillos, fáciles de digerir y sostené una hidratación pareja durante el día."
    },
    {
      id: "organizacion_diaria_platos",
      titulo: "Estructura práctica para días de poca energía",
      tags: ["ordenada", "irregular", "pesada_tarde"],
      prioridadBase: 75,
      resumen:
        "Tené resueltas opciones rápidas y accesibles para los momentos en que no tenés ganas ni energía de cocinar desde cero, priorizando comodidad y constancia sin rigidez."
    }
  ],
  articulos: [
    {
      id: "art_pie_pesado_caminar",
      titulo: "Por qué se siente el pie pesado o se arrastra al caminar",
      tags: ["pie_pesado"],
      prioridadBase: 100,
      lectura: "Lectura breve · 2 min",
      resumen:
        "Cómo influyen la fatiga muscular, la rigidez en la pantorrilla y el control fino del tobillo al dar el paso, y por qué las pausas breves cuidan mejor el movimiento que insistir hasta agotarse."
    },
    {
      id: "art_calor_y_fatiga",
      titulo: "Calor, temperatura y cansancio: cómo leer la señal del día",
      tags: ["calor", "tarde", "todo_el_dia"],
      prioridadBase: 95,
      lectura: "Lectura breve · 2 min",
      resumen:
        "Registrar si hace calor, frío o está templado junto con el momento del día ayuda a anticipar bajones de energía y ajustar el ritmo antes de llegar al agotamiento."
    },
    {
      id: "art_acompanamiento_cotidiano",
      titulo: "Cómo usar esta bitácora de acompañamiento en tu rutina",
      tags: ["en_movimiento", "mas_desgaste", "fluctuante", "frio", "templado", "manana", "noche"],
      prioridadBase: 70,
      lectura: "Lectura breve · 2 min",
      resumen:
        "Esta herramienta es un espacio de registro, observación y acompañamiento cotidiano con ejercicios y orientación general; no constituye un diagnóstico ni reemplaza la atención de profesionales de la salud."
    }
  ]
};

function cargarPerfil() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch (e) {
    return null;
  }
}

function guardarPerfil(perfil) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(perfil));
  } catch (e) {
    // Si el navegador bloquea almacenamiento, continúa en memoria sin fallar
  }
}

function borrarPerfil() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // Ignorar error de acceso
  }
}

function analizarPerfil(perfil) {
  const p = { ...DEFAULT_PROFILE, ...perfil };
  const nombreSaludo = p.nombre && p.nombre.trim() ? p.nombre.trim() : "vos";
  const alertas = [];

  if (p.movilidad.includes("pie_pesado")) {
    alertas.push(
      "Detectamos registro de pie pesado o arrastre al caminar: priorizamos ejercicios focalizados en tobillo/pie (dorsiflexión asistida y estiramiento suave con apoyo) y pausas cortas."
    );
  }
  if (
    p.movilidad.includes("lado_izquierdo") ||
    p.movilidad.includes("lado_derecho") ||
    p.movilidad.includes("sin_caminar")
  ) {
    alertas.push(
      "Consideramos tu situación de movilidad y marcha: destacamos opciones seguras adaptadas sin exigir movimientos de pie o sobrecarga del lado más sensible."
    );
  }
  if (p.clima === "calor") {
    alertas.push(
      "Día con calor: convenís bajar el ritmo, buscar frescura y no exigir sesiones largas cuando sube la temperatura."
    );
  } else if (p.clima === "frio") {
    alertas.push(
      "Día frío: tené en cuenta la rigidez corporal al arrancar y hacé movimientos suaves y graduales."
    );
  }
  if (p.alimentacion !== "ordenada") {
    alertas.push(
      "Alimentación a observar: priorizá comidas sencillas y livianas para no sumar pesadez ni desgaste extra."
    );
  }

  const ordenarPorAfinidad = (items) =>
    [...items]
      .map((item) => {
        let puntaje = item.prioridadBase || 0;
        const coincidencias = item.tags.filter(
          (tag) =>
            p.movilidad.includes(tag) ||
            p.clima === tag ||
            p.momentoCansancio === tag ||
            p.alimentacion === tag ||
            p.etapa === tag ||
            p.habitos === tag
        ).length;
        puntaje += coincidencias * 25;
        return { ...item, puntaje };
      })
      .sort((a, b) => b.puntaje - a.puntaje);

  return {
    saludo: `Lectura de acompañamiento para ${nombreSaludo}`,
    avisoLegal:
      "Herramienta de observación y acompañamiento cotidiano. No es un diagnóstico médico ni reemplaza la atención profesional.",
    formatoLecturaComoda: p.vision === "fatiga_borrosa",
    alertas,
    ejerciciosDerivados: ordenarPorAfinidad(CONTENIDOS.ejercicios),
    alimentacionDerivada: ordenarPorAfinidad(CONTENIDOS.alimentacion),
    articulosDerivados: ordenarPorAfinidad(CONTENIDOS.articulos)
  };
}

// Conexión con el DOM cuando exista formulario o panel en la página
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-presentacion");
  const panel = document.getElementById("panel-derivacion");
  const btnEditar = document.getElementById("btn-editar-perfil");
  const btnReset = document.getElementById("btn-borrar-perfil");

  const perfilGuardado = cargarPerfil();
  if (perfilGuardado && panel) {
    renderizarPanel(panel, analizarPerfil(perfilGuardado), perfilGuardado);
  }

  if (form) {
    if (perfilGuardado) {
      rellenarFormulario(form, perfilGuardado);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nuevoPerfil = leerFormulario(form);
      guardarPerfil(nuevoPerfil);
      if (panel) {
        renderizarPanel(panel, analizarPerfil(nuevoPerfil), nuevoPerfil);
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
      borrarPerfil();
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
  return {
    nombre: (data.get("nombre") || "").toString().trim(),
    etapa: data.get("etapa") || DEFAULT_PROFILE.etapa,
    movilidad: movilidad.length ? movilidad : [...DEFAULT_PROFILE.movilidad],
    vision: data.get("vision") || DEFAULT_PROFILE.vision,
    clima: data.get("clima") || DEFAULT_PROFILE.clima,
    momentoCansancio: data.get("momentoCansancio") || DEFAULT_PROFILE.momentoCansancio,
    alimentacion: data.get("alimentacion") || DEFAULT_PROFILE.alimentacion,
    habitos: data.get("habitos") || DEFAULT_PROFILE.habitos
  };
}

function rellenarFormulario(form, perfil) {
  if (form.elements["nombre"]) form.elements["nombre"].value = perfil.nombre || "";
  if (form.elements["etapa"]) form.elements["etapa"].value = perfil.etapa;
  if (form.elements["vision"]) form.elements["vision"].value = perfil.vision;
  if (form.elements["clima"]) form.elements["clima"].value = perfil.clima;
  if (form.elements["momentoCansancio"]) {
    form.elements["momentoCansancio"].value = perfil.momentoCansancio;
  }
  if (form.elements["alimentacion"]) {
    form.elements["alimentacion"].value = perfil.alimentacion;
  }
  if (form.elements["habitos"]) form.elements["habitos"].value = perfil.habitos;

  const checks = form.querySelectorAll('input[name="movilidad"]');
  checks.forEach((input) => {
    input.checked = Array.isArray(perfil.movilidad) && perfil.movilidad.includes(input.value);
  });
}

function renderizarPanel(container, analisis, perfil) {
  container.classList.toggle("lectura-amplia", analisis.formatoLecturaComoda);

  const renderLista = (lista, mostrarDuracion) =>
    lista
      .map(
        (item) => `
        <article class="tarjeta-derivacion">
          <h4>${item.titulo}</h4>
          ${mostrarDuracion && item.duracion ? `<p class="meta-item">${item.duracion}</p>` : ""}
          ${!mostrarDuracion && item.lectura ? `<p class="meta-item">${item.lectura}</p>` : ""}
          <p>${item.resumen}</p>
        </article>
      `
      )
      .join("");

  container.innerHTML = `
    <section class="resumen-lectura">
      <h3>${analisis.saludo}</h3>
      <p class="aviso-aclaracion">${analisis.avisoLegal}</p>
      <ul class="lista-lectura">
        ${analisis.alertas.map((a) => `<li>${a}</li>`).join("")}
      </ul>
      <p class="estado-guardado">
        Perfil guardado en este dispositivo (cansancio principal: <strong>${perfil.momentoCansancio}</strong>).
      </p>
    </section>

    <section id="seccion-ejercicios">
      <h3>Ejercicios recomendados para derivarte</h3>
      ${renderLista(analisis.ejerciciosDerivados, true)}
    </section>

    <section id="seccion-alimentacion">
      <h3>Alimentación y hábitos cotidianos</h3>
      ${renderLista(analisis.alimentacionDerivada, false)}
    </section>

    <section id="seccion-articulos">
      <h3>Artículos breves</h3>
      ${renderLista(analisis.articulosDerivados, false)}
    </section>
  `;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { analizarPerfil, cargarPerfil, guardarPerfil, borrarPerfil };
}
