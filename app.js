/* =========================================================================
   MI KATHY — DENIS & KATHY • NUESTRO UNIVERSO
   Arquitectura: Mobile-First • Cloud Sync (Netlify Blobs) + Local Fallback
========================================================================= */

const PINS = {
  DRGP: { id: "kathy", name: "Kathy" },
  KMPV: { id: "denis", name: "Denis" },
};

// Clave pública Web Push (VAPID) reservada para futuras notificaciones push
const PUSH_CONFIG = {
  vapidPublicKey:
    "BC5Szq4NuMJ-_pg81jfCB_n_dQFwf9MAna0k_ma2GntEP5FE7eQXztoB7RHM8K57XneN73p46u9vhIZmvT9Ct5U",
};

const APP_VERSION = "20261201-2";
const LOCAL_STORAGE_KEY = "mi_kathy_state_v1";
const PIN_STORAGE_KEY = "mi_kathy_pin_v1";

/* -------------------------------------------------------------------------
   ACTUALIZACIÓN AUTOMÁTICA DE CACHÉ (EVITA VERSIONES ANTIGUAS EN MÓVIL)
------------------------------------------------------------------------- */
async function checkAppVersionAndReload() {
  if (window.location.protocol === "file:") return;
  try {
    const res = await fetch(`version.json?t=${Date.now()}`, {
      cache: "no-store",
      headers: { "Cache-Control": "no-cache" },
    });
    if (!res.ok) return;
    const data = await res.json();
    const remoteVersion = data && data.version;
    if (!remoteVersion || remoteVersion === APP_VERSION) return;

    const reloadGuardKey = `mi_kathy_reloaded_${remoteVersion}`;
    if (sessionStorage.getItem(reloadGuardKey)) return;
    sessionStorage.setItem(reloadGuardKey, "1");

    if ("caches" in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }

    const url = new URL(window.location.href);
    url.searchParams.set("v", remoteVersion);
    window.location.replace(url.toString());
  } catch {
    // Sin conexión o entorno local: continuar normalmente
  }
}

/* -------------------------------------------------------------------------
   DATOS MULTIMEDIA: POLAROIDS, GALERÍA Y VIDEOS
------------------------------------------------------------------------- */
const POLAROID_PHOTOS = [
  { src: "assets/images/hero-kiss.jpg", caption: "Nuestro beso bajo las luces navideñas" },
  { src: "assets/images/photo-01.jpg", caption: "Tu abrazo es mi lugar seguro" },
  { src: "assets/images/photo-09.jpg", caption: "Contigo cualquier camino es mi favorito" },
  { src: "assets/images/photo-11.jpg", caption: "Promesa de meñique: nunca soltarnos" },
  { src: "assets/images/photo-04.jpg", caption: "Besos robados y tardes bonitas" },
  { src: "assets/images/photo-18.jpg", caption: "Radiante con tu trébol de oro 🍀" },
];

const ALL_GALLERY_PHOTOS = [
  ...POLAROID_PHOTOS,
  { src: "assets/images/photo-02.jpg", caption: "Un instante íntimo que guardo en el alma" },
  { src: "assets/images/photo-03.jpg", caption: "Tu sonrisa que me desarma" },
  { src: "assets/images/photo-05.jpg", caption: "Nuestra primera Navidad juntos" },
  { src: "assets/images/photo-06.jpg", caption: "Caminatas nocturnas por Huaraz" },
  { src: "assets/images/photo-07.jpg", caption: "Gorritos navideños y risas infinitas" },
  { src: "assets/images/photo-08.jpg", caption: "Siempre mirándote con amor" },
  { src: "assets/images/photo-10.jpg", caption: "Despertar a tu lado es mi paz" },
  { src: "assets/images/photo-12.jpg", caption: "Los famosos taquitos al pastor y su limón 🌮🍋" },
  { src: "assets/images/photo-13.jpg", caption: "Corazón de pétalos y globos para ti" },
  { src: "assets/images/photo-14.jpg", caption: "Desayuno sorpresa y nuestros llaveritos" },
  { src: "assets/images/photo-15.jpg", caption: "Noche de pelis, galletas y nuestra taza" },
  { src: "assets/images/photo-16.jpg", caption: "Compartiendo la vida con nuestras familias" },
  { src: "assets/images/photo-17.jpg", caption: "Riendo como niños en los juegos" },
  { src: "assets/images/collage-ratoncitos.png", caption: "Nuestro collage favorito" },
];

const REEL_VIDEOS = [
  {
    src: "assets/videos/video-01-te-amo.mp4",
    title: "Te amo, mi amor",
    subtitle: "El video que me derrite el corazón",
  },
  {
    src: "assets/videos/video-02-laboratorio.mp4",
    title: "Risas en el laboratorio",
    subtitle: "Complicidad hasta en el trabajo",
  },
  {
    src: "assets/videos/video-03-especial.mp4",
    title: "Eso la hace especial",
    subtitle: "Así de cerquita, siempre",
  },
  {
    src: "assets/videos/video-04-renos.mp4",
    title: "Noche de locuras",
    subtitle: "Riendo a carcajadas en la plaza",
  },
];

/* -------------------------------------------------------------------------
   DATOS DE LA HISTORIETA (10 CAPÍTULOS REALES DE DENIS & KATHY)
------------------------------------------------------------------------- */
const COMIC_CHAPTERS = [
  {
    num: "Capítulo 01",
    short: "Yungay",
    title: "Modo antisocial… hasta que llegaste tú",
    date: "Finales de 2025 • Yungay",
    image: "assets/comic/comic-01-yungay.jpg",
    realPhoto: "assets/atlas/hospital_yungay/1.webp",
    realLabel: "Ver foto real en Hospital Yungay",
    story:
      "Ella había llegado a trabajar a Yungay y yo llegué los últimos días del mes, dobleteando con Huaraz. En mi cabeza iba en modo 100% antisocial: cumplir mis funciones y chau, cero amistades y cero parejas. Pero Kathy se acercó a socializar conmigo. Al principio me dio miedo… hasta que sus detalles y su interés derritieron todas mis defensas.",
    dialogue: "Denis: “Yo vine solo a trabajar…” • Kathy: “Pues qué pena, ya te toca sonreír.”",
  },
  {
    num: "Capítulo 02",
    short: "Detalles",
    title: "Almuerzos en Yungay e invitaciones a Huaraz",
    date: "Diciembre 2025",
    image: "assets/images/photo-14.jpg",
    story:
      "Empezamos a salir, la invité a Huaraz y ella me consentía preparándome almuerzos y cenas en Yungay. Sin darme cuenta, aquel hombre reservado terminó perdidamente enamorado de ella.",
    dialogue: "“De pronto, el lugar que menos esperaba se volvió el comienzo de mi historia favorita.”",
  },
  {
    num: "Capítulo 03",
    short: "Los perros 😂",
    title: "La noche en que me abandonaste por unos perros",
    date: "Huaraz de noche",
    image: "assets/comic/comic-02-perros.jpg",
    story:
      "Una noche que viniste a Huaraz, unos perros salieron a atacarnos. Casi me muerden a mí mientras yo hacía frente… y cuando me di la vuelta como héroe para proteger a Kathy, ¡ya estabas corriendo a una cuadra de distancia! Desde ese día jamás te dejaré olvidar que me abandonaste.",
    dialogue: "Denis: “¡Tranquila amor, yo te protejo! … ¿Kathy? ¡¿KATHY?!” 😂",
  },
  {
    num: "Capítulo 04",
    short: "Taquitos 🌮",
    title: "Taquitos al pastor… y limón directo a la boca",
    date: "Cena en casa",
    image: "assets/comic/comic-03-tacos.jpg",
    realPhoto: "assets/images/photo-12.jpg",
    realLabel: "Ver los taquitos reales",
    story:
      "Una noche te preparé taquitos al pastor para cenar. Comiste tan feliz y con tantas ganas que hasta te exprimías el limón directo a la boca mientras masticabas. Verte disfrutar así me dio más felicidad que cualquier restaurante cinco estrellas.",
    dialogue: "“Nadie en el planeta disfruta un taco con limón como tú, mi amor.” 🍋",
  },
  {
    num: "Capítulo 05",
    short: "Trébol 🍀",
    title: "Un trébol de oro para secar tus lágrimas",
    date: "Un detalle del corazón",
    image: "assets/comic/comic-04-trebol.jpg",
    realPhoto: "assets/images/photo-18.jpg",
    realLabel: "Ver a Kathy con su trébol",
    story:
      "Cuando perdiste tu anillo y llorabas con tanta pena, lo único que quería era borrar esa tristeza de tus ojitos. Te regalé un dije de trébol de oro para recordarte que la buena suerte de mi vida eres tú, y que siempre voy a cuidarte.",
    dialogue: "“No quiero verte llorar nunca; aquí tienes un poquito de suerte y todo mi amor.”",
  },
  {
    num: "Capítulo 06",
    short: "Navidad & 2026",
    title: "Nuestra primera Navidad y Año Nuevo en Chimbote",
    date: "Dic 2025 – Ene 2026",
    image: "assets/images/hero-kiss.jpg",
    story:
      "Celebramos nuestra primera Navidad bajo las luces de la Plaza de Armas de Huaraz y recibimos el 2026 brindando juntos en Chimbote. También escapamos a Laguna Parón, Caraz (donde casi perdemos el carro por comer pollito) y nos besamos frente al mar en Huanchaco.",
    dialogue: "“Que cada año nuevo nos encuentre así: abrazados y con nuevas anécdotas.”",
  },
  {
    num: "Capítulo 07",
    short: "Familias",
    title: "Chiclayo, Trujillo y Huaraz: unir nuestros mundos",
    date: "2026",
    image: "assets/images/photo-16.jpg",
    story:
      "Viajamos a visitar a tus papás en Chiclayo y a mi mamá y mi hermana en Trujillo, y hasta los trajimos a conocer Huaraz. Porque cuando el amor es de verdad, quieres compartirlo con quienes más amas.",
    dialogue: "“Dos familias, un mismo cariño y un futuro que empieza a tomar forma.”",
  },
  {
    num: "Capítulo 08",
    short: "Nuestro hogar",
    title: "Vivir juntos y decidir nunca rendirnos",
    date: "1 de marzo de 2026",
    image: "assets/images/photo-11.jpg",
    story:
      "Al inicio tuvimos peleas muy fuertes que casi nos quiebran, pero cuando empezaste a trabajar en Huaraz nos mudamos juntos a nuestra primera casita. Y el 1 de marzo sellamos nuestra promesa: pase lo que pase, decidimos nunca terminar esta relación.",
    dialogue: "“No somos perfectos, pero nos elegimos todos los días.”",
  },
  {
    num: "Capítulo 09",
    short: "Vuelos & Sueños",
    title: "Andahuaylas, tus sueños, tu tesis y nuestros vuelos",
    date: "Etapa actual • Huaraz ↔ Andahuaylas",
    image: "assets/comic/comic-05-vuelos.jpg",
    story:
      "Cuando llegó tu oportunidad en el Hospital Subregional de Andahuaylas, te acompañé en la mudanza y puse tus primeros pasajes de avión para que empieces tranquila. Caminamos por Lima comprando materiales para tus sueños de velas, jabones y tu emprendimiento, y te ayudé a sacar adelante tu tesis de segunda especialidad en Laboratorio Clínico. Hoy los aviones nos unen cada vez que nos extrañamos.",
    dialogue: "“Tu crecimiento siempre será mi orgullo. Siempre voy a caminar contigo.” ✈️",
  },
  {
    num: "Capítulo 10",
    short: "Hoy y siempre",
    title: "Superar las tormentas y amarnos para siempre",
    date: "Continuará…",
    image: "assets/images/photo-09.jpg",
    story:
      "Incluso hoy, si el resentimiento o el orgullo nos hacen tropezar y no entendernos, esta página existe para recordarnos todo lo que hemos construido. Porque deseo con todo mi corazón reconciliarnos cada vez que haga falta y seguir amándonos hasta llegar a viejitos.",
    dialogue: "“El capítulo más bonito todavía lo estamos escribiendo juntos, mi Kathy.” ❤️",
  },
];

/* -------------------------------------------------------------------------
   DATOS DEL ATLAS (13 LUGARES DE ALBUM-KATHY + 3 NUEVOS HITOS)
------------------------------------------------------------------------- */
const ATLAS_PLACES = [
  {
    nombre: "Paradero Yungay",
    coords: [-9.140483, -77.747122],
    carpeta: "assets/atlas/paradero_yungay/",
    archivos: ["1.webp", "2.webp"],
    detalle: "Donde todo comenzó.",
  },
  {
    nombre: "Hospital Yungay",
    coords: [-9.138485550280874, -77.74547412468203],
    carpeta: "assets/atlas/hospital_yungay/",
    archivos: ["1.webp", "2.webp", "3.webp", "4.webp", "5-optimizada.webp", "6.webp"],
    detalle: "El lugar menos esperado para iniciar una historia (donde rompiste mi modo antisocial).",
  },
  {
    nombre: "Restaurante Alpamayo",
    coords: [-9.137856496203716, -77.74927478735465],
    carpeta: "assets/atlas/restaurante_alpamayo/",
    archivos: ["1.webp", "2.webp"],
    detalle: "Uno de esos lugares que ya se sienten nuestros.",
  },
  {
    nombre: "Plaza de Armas de Huaraz",
    coords: [-9.530076652832513, -77.5289125049557],
    carpeta: "assets/atlas/plaza_huaraz/",
    archivos: ["1.webp", "2.webp", "3.webp", "4.webm", "5.webp"],
    detalle: "Nuestra primera Navidad y una foto inolvidable bajo las luces.",
  },
  {
    nombre: "Pastorita Huarazina",
    coords: [-9.523613044180848, -77.52563108130438],
    carpeta: "assets/atlas/pastorita/",
    archivos: ["1.webp", "2.webp", "3.webp"],
    detalle: "Me encanta tu compañía y volver aquí contigo.",
  },
  {
    nombre: "Santa Cruz",
    coords: [-9.52636950512217, -77.53031466746233],
    carpeta: "assets/atlas/santa_cruz/",
    archivos: ["1.webp"],
    detalle: "Ya se volvió uno de nuestros favoritos.",
  },
  {
    nombre: "Nuestra primera casita",
    coords: [-9.531765036825135, -77.52417912371611],
    carpeta: "assets/atlas/primera_casita/",
    archivos: ["1.webp", "2.webp", "3.webp"],
    detalle: "Nuestro primer rinconcito para compartir lo cotidiano, taquitos y películas.",
  },
  {
    nombre: "Hospital Víctor Ramos",
    coords: [-9.534458845513504, -77.52929508952055],
    carpeta: "assets/atlas/victor_ramos/",
    archivos: ["1.webp"],
    detalle: "A donde llegaste sin pensarlo y empezó otro hermoso capítulo.",
  },
  {
    nombre: "Laguna Parón",
    coords: [-8.992755144750406, -77.67236627008545],
    carpeta: "assets/atlas/primera_laguna/",
    archivos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
    detalle: "Nuestra primera laguna y una vista imposible de olvidar.",
  },
  {
    nombre: "Caraz",
    coords: [-9.047670367115265, -77.81054769300849],
    carpeta: "assets/atlas/caraz/",
    archivos: ["1.webm"],
    detalle: "Casi nos quedamos sin carro por comer pollito.",
  },
  {
    nombre: "Año Nuevo en Chimbote",
    coords: [-9.079268557290458, -78.58671285799079],
    carpeta: "assets/atlas/chimbote/",
    archivos: ["1.webp", "2.webp", "3.webm", "4.webp", "5.webp", "6.webp"],
    detalle: "La noche del brindis recibiendo el 2026 juntos.",
  },
  {
    nombre: "Huanchaco",
    coords: [-8.079947, -79.120712],
    carpeta: "assets/atlas/huanchaco/",
    archivos: ["1.webp", "2.webp"],
    detalle: "Un beso frente al mar y otro recuerdo que vale la pena guardar.",
  },
  {
    nombre: "Plaza de Armas de Trujillo",
    coords: [-8.111786, -79.028776],
    carpeta: "assets/atlas/plaza_trujillo/",
    archivos: ["1.webp", "2.webp"],
    detalle: "Visitando a mi mamá y mi hermana, caminando de la mano.",
  },
  {
    nombre: "Chiclayo (Con tus papás)",
    coords: [-6.77137, -79.84088],
    carpeta: "assets/images/",
    archivos: ["photo-16.jpg"],
    detalle: "Visitando a tus padres y compartiendo en familia.",
    isNew: true,
  },
  {
    nombre: "Lima (Escala y sueños)",
    coords: [-12.046374, -77.042793],
    carpeta: "assets/images/",
    archivos: ["photo-09.jpg"],
    detalle: "Caminando juntos comprando materiales para tus velas, jabones y proyectos, y nuestro puente aéreo.",
    isNew: true,
  },
  {
    nombre: "Andahuaylas (Hospital Subregional)",
    coords: [-13.6556, -73.3872],
    carpeta: "assets/comic/",
    archivos: ["comic-05-vuelos.jpg"],
    detalle: "Tu nueva etapa profesional, tu mudanza juntos y el destino de nuestros vuelos por amor.",
    isNew: true,
  },
];

/* -------------------------------------------------------------------------
   ESTADO COMPARTIDO POR DEFECTO (FALLBACK LOCAL + SINCRONIZADO EN NETLIFY)
------------------------------------------------------------------------- */
function getDefaultState() {
  return {
    updatedAt: new Date().toISOString(),
    hearts: 24,
    reunion: {
      date: "",
      city: "Andahuaylas",
      note: "Próximo abrazo sin soltarnos",
    },
    pact: {
      kathySigned: false,
      kathySignedAt: null,
      denisSigned: true,
      denisSignedAt: "2026-11-21T18:00:00-05:00",
      noClicks: 0,
    },
    flights: {
      kathy: 10,
      denis: 4,
      history: [],
    },
    goals: [
      { id: "g-1", title: "Tener una empresa juntos", category: "Sueños", status: "done" },
      { id: "g-2", title: "Hacer jabones", category: "Sueños", status: "pending" },
      { id: "g-3", title: "Hacer velas", category: "Sueños", status: "done" },
      { id: "g-4", title: "Hacer dedicatorias", category: "Sueños", status: "done" },
      { id: "g-5", title: "Importar joyas", category: "Sueños", status: "in_progress" },
      { id: "g-6", title: "Nombrarnos o tener estabilidad laboral", category: "Futuro", status: "pending" },
      { id: "g-7", title: "Tener estabilidad económica", category: "Futuro", status: "pending" },
      { id: "g-8", title: "Quedarnos en un lugar", category: "Hogar", status: "pending" },
      { id: "g-9", title: "Comprar nuestra casa", category: "Hogar", status: "pending" },
      { id: "g-10", title: "Comprar nuestro carro", category: "Hogar", status: "pending" },
      { id: "g-11", title: "Casarnos", category: "Amor", status: "pending" },
      { id: "g-12", title: "Tener nuestros hijos", category: "Familia", status: "pending" },
      { id: "g-13", title: "Vivir de nuestras empresas felices para siempre", category: "Sueños", status: "pending" },
    ],
    destinations: [
      {
        id: "d-1",
        name: "Cusco y Machu Picchu",
        note: "Recorrer el Valle Sagrado tomados de la mano y ver el amanecer juntos.",
        proposedBy: "Denis",
        visited: false,
        createdAt: "2026-11-21T12:00:00-05:00",
      },
      {
        id: "d-2",
        name: "Arequipa",
        note: "Caminar por el mirador de Yanahuara y probar comida rica sin apuros.",
        proposedBy: "Kathy",
        visited: false,
        createdAt: "2026-11-21T12:01:00-05:00",
      },
      {
        id: "d-3",
        name: "Paracas y Huacachina",
        note: "Atardecer en las dunas y escapada de fin de semana frente al mar.",
        proposedBy: "Denis",
        visited: false,
        createdAt: "2026-11-21T12:02:00-05:00",
      },
    ],
    cooldown: null,
    mailboxCount: 1,
    openPeaceCount: 0,
    mailbox: [
      {
        id: "msg-welcome-1",
        type: "love",
        authorId: "denis",
        authorName: "Denis",
        tag: "Para ti, mi amor",
        title: "Aunque a veces nos cueste entendernos, siempre te elijo",
        body: "Kathy, creé este rincón solo para nosotros dos. Porque sé que entre la distancia, el cansancio y el orgullo a veces nos herimos sin querer, pero también sé que eres lo más bonito que me pasó desde aquel día en Yungay. No importa cuántas tormentas pasen ni cuántos aviones falten: mi lugar siempre es contigo. Te amo y lo arriesgo todo por ti.",
        createdAt: "2026-11-21T18:00:00-05:00",
        status: "open",
      },
    ],
  };
}

let appState = loadLocalState();
let currentPin = (localStorage.getItem(PIN_STORAGE_KEY) || "").toUpperCase();
if (!PINS[currentPin]) currentPin = "";
let currentUser = currentPin ? PINS[currentPin] : null;
let cloudAvailable = false;
let pendingPinCallback = null;
let currentComicIndex = 0;
let showingRealPhoto = false;
let atlasMap = null;
let atlasMarkers = [];
let lightboxItems = [];
let lightboxIdx = 0;
let dogJokeStep = 0;

const DOG_JOKES = [
  {
    title: "¿Cómo que NO? 🤨",
    body: "El perrito ya te miró feo y te está cerrando la luna. Vuelve a intentarlo correctamente.",
  },
  {
    title: "¿Otra vez NO?! 🚗💨",
    body: "Ese botón está de adorno, mi amor. El perrito no te va a bajar la luna hasta que firmes SÍ.",
  },
  {
    title: "Ni lo sueñes 😤🐾",
    body: "Ya quedaste avisada: cero peleas sin reconciliarnos. ¡Dale al botón de SÍ y hagamos las paces!",
  },
];

/* -------------------------------------------------------------------------
   UTILIDADES
------------------------------------------------------------------------- */
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[ch]);
}

function formatDateShort(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("es-PE", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast-item";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.3s ease";
    setTimeout(() => el.remove(), 300);
  }, 2800);
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...getDefaultState(), ...parsed };
    }
  } catch {
    // ignore
  }
  return getDefaultState();
}

function saveLocalState() {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(appState));
  } catch {
    // ignore
  }
}

function setSyncStatus(online) {
  cloudAvailable = online;
  const dot = document.getElementById("sync-dot");
  if (!dot) return;
  dot.className = online
    ? "w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0"
    : "w-2 h-2 rounded-full bg-amber-400 flex-shrink-0";
  dot.title = online
    ? "Sincronizado en vivo en la nube"
    : "Modo local (se sincronizará automáticamente al desplegar en Netlify)";
}

/* -------------------------------------------------------------------------
   API DE SINCRONIZACIÓN EN LA NUBE (NETLIFY BLOBS) + FALLBACK LOCAL
------------------------------------------------------------------------- */
async function syncFromCloud() {
  try {
    const headers = {};
    if (currentPin) headers["X-Couple-Pin"] = currentPin;
    const res = await fetch("/api/state", { headers, cache: "no-store" });
    if (!res.ok) throw new Error("offline");
    const data = await res.json();
    if (data && typeof data === "object" && !data.error) {
      appState = {
        ...appState,
        ...data,
        mailbox: data.mailbox !== null ? data.mailbox : appState.mailbox,
      };
      saveLocalState();
      setSyncStatus(true);
      renderDynamicUI();
      return true;
    }
  } catch {
    setSyncStatus(false);
  }
  return false;
}

async function mutateState(action, payload = {}, localUpdater) {
  // Optimistic local update
  if (typeof localUpdater === "function") {
    localUpdater(appState);
    appState.updatedAt = new Date().toISOString();
    saveLocalState();
    renderDynamicUI();
  }

  try {
    const headers = { "Content-Type": "application/json" };
    if (currentPin) headers["X-Couple-Pin"] = currentPin;
    const res = await fetch("/api/state", {
      method: "POST",
      headers,
      body: JSON.stringify({ action, ...payload }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.state) {
        appState = { ...appState, ...data.state };
        saveLocalState();
        renderDynamicUI();
      } else if (typeof data.hearts === "number") {
        appState.hearts = data.hearts;
        saveLocalState();
        renderDynamicUI();
      } else if (data.pact) {
        appState.pact = data.pact;
        saveLocalState();
        renderDynamicUI();
      }
      setSyncStatus(true);
    }
  } catch {
    setSyncStatus(false);
  }
}

/* -------------------------------------------------------------------------
   IDENTIDAD & PIN (DRGP = KATHY, KMPV = DENIS)
------------------------------------------------------------------------- */
function requirePin(callback) {
  if (currentUser) {
    callback(currentUser);
    return;
  }
  pendingPinCallback = callback;
  openPinModal();
}

function openPinModal() {
  const modal = document.getElementById("pin-modal");
  const input = document.getElementById("pin-input");
  const err = document.getElementById("pin-error");
  const logoutArea = document.getElementById("pin-logout-area");
  err.classList.add("hidden");
  input.value = "";
  logoutArea.classList.toggle("hidden", !currentUser);
  modal.classList.add("active");
  setTimeout(() => input.focus(), 120);
}

function closePinModal() {
  document.getElementById("pin-modal").classList.remove("active");
}

function updateIdentityUI() {
  const label = document.getElementById("identity-label");
  const locked = document.getElementById("mailbox-locked-view");
  const unlocked = document.getElementById("mailbox-unlocked-view");

  if (currentUser) {
    const icon = currentUser.id === "kathy" ? "💗" : "💙";
    label.textContent = `${icon} ${currentUser.name}`;
    locked.classList.add("hidden");
    unlocked.classList.remove("hidden");
  } else {
    label.textContent = "🔒 Identificarme";
    locked.classList.remove("hidden");
    unlocked.classList.add("hidden");
  }
}

/* -------------------------------------------------------------------------
   SOBRE 3D, AUDIO Y PARTÍCULAS
------------------------------------------------------------------------- */
function initEnvelopeAndAudio() {
  const envelopeScreen = document.getElementById("envelope-screen");
  const envelopeTrigger = document.getElementById("envelope-trigger");
  const waxSealBtn = document.getElementById("wax-seal-btn");
  const audio = document.getElementById("romantic-audio");
  const vinyl = document.getElementById("vinyl-disc");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const toggleBtn = document.getElementById("toggle-audio-btn");
  const fallbackLink = document.getElementById("audio-fallback-link");
  const audioSublabel = document.getElementById("audio-sublabel");

  let audioFailed = false;

  audio.addEventListener("error", () => {
    audioFailed = true;
    fallbackLink.classList.remove("hidden");
    audioSublabel.textContent = "Toca ▶ para escuchar";
  });

  function playMusic() {
    if (audioFailed) {
      fallbackLink.classList.remove("hidden");
      return;
    }
    audio
      .play()
      .then(() => {
        vinyl.classList.add("playing");
        playIcon.classList.add("hidden");
        pauseIcon.classList.remove("hidden");
      })
      .catch(() => {
        // Si el archivo MP3 aún no fue subido, mostramos acceso directo sin error molesto
        if (audio.readyState === 0) {
          fallbackLink.classList.remove("hidden");
        }
      });
  }

  function pauseMusic() {
    audio.pause();
    vinyl.classList.remove("playing");
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
  }

  function openEnvelope() {
    if (envelopeTrigger.classList.contains("opening")) return;
    envelopeTrigger.classList.add("opening");
    playMusic();
    setTimeout(() => {
      envelopeScreen.classList.add("opened");
      initParticles();
    }, 850);
  }

  envelopeTrigger.addEventListener("click", openEnvelope);
  envelopeTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });
  waxSealBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEnvelope();
  });

  toggleBtn.addEventListener("click", () => {
    if (audioFailed) {
      window.open(fallbackLink.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (audio.paused) playMusic();
    else pauseMusic();
  });
}

function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas || canvas.dataset.started) return;
  canvas.dataset.started = "1";
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const celebration = getMonthlyCelebrationInfo();
  const isChristmasDay = celebration.active && celebration.isDecember;
  const count = window.innerWidth < 768 ? (isChristmasDay ? 22 : 14) : (isChristmasDay ? 34 : 24);
  const particles = Array.from({ length: count }, (_, idx) => {
    const isSnow = isChristmasDay && idx % 2 === 0;
    return {
      x: Math.random() * w,
      y: Math.random() * h - h,
      size: isSnow ? Math.random() * 3.4 + 2.2 : Math.random() * 6 + 4,
      speedX: (Math.random() - 0.5) * (isSnow ? 0.55 : 0.9),
      speedY: Math.random() * 0.85 + (isSnow ? 0.45 : 0.55),
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.025,
      osc: Math.random() * 0.018 + 0.008,
      color: isSnow
        ? Math.random() > 0.3
          ? "rgba(255, 255, 255, 0.85)"
          : "rgba(245, 212, 133, 0.78)"
        : Math.random() > 0.42
        ? "rgba(230, 118, 150, 0.42)"
        : "rgba(245, 212, 133, 0.55)",
      kind: isSnow ? "snow" : Math.random() > 0.35 ? "petal" : "sparkle",
    };
  });

  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.y += p.speedY;
      p.x += Math.sin(p.y * p.osc) * 0.65 + p.speedX;
      p.rot += p.rotSpeed;
      if (p.y > h + 20) {
        p.y = -20;
        p.x = Math.random() * w;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.kind === "snow") {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.1;
        for (let a = 0; a < 3; a++) {
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.lineTo(p.size, 0);
          ctx.stroke();
          ctx.rotate(Math.PI / 3);
        }
      } else {
        ctx.beginPath();
        if (p.kind === "petal") ctx.ellipse(0, 0, p.size, p.size * 1.45, Math.PI / 4, 0, Math.PI * 2);
        else ctx.arc(0, 0, p.size * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* -------------------------------------------------------------------------
   MESIVERSARIO AUTOMÁTICO (CADA DÍA 1 HASTA LAS 23:59:59 HORA PERÚ)
   + EDICIÓN NAVIDEÑA EN DICIEMBRE
------------------------------------------------------------------------- */
const MONTH_NAMES_ES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

function getPeruNowParts() {
  const peruMs = Date.now() - 5 * 3600 * 1000;
  const d = new Date(peruMs);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hour: d.getUTCHours(),
    minute: d.getUTCMinutes(),
    second: d.getUTCSeconds(),
    remainingSecOfDay:
      (23 - d.getUTCHours()) * 3600 +
      (59 - d.getUTCMinutes()) * 60 +
      (59 - d.getUTCSeconds()),
  };
}

function getMonthlyCelebrationInfo() {
  const params = new URLSearchParams(window.location.search);
  const previewParam = (params.get("celebrar") || "").toLowerCase();
  const forcePreview = previewParam === "1" || previewParam === "navidad" || previewParam === "true";

  const now = getPeruNowParts();
  const active = forcePreview || now.day === 1;
  const isDecember = previewParam === "navidad" ? true : now.month === 12;

  // Novios desde el 1 de marzo de 2026
  const monthsSince = Math.max(1, (now.year - 2026) * 12 + (now.month - 3));
  const years = Math.floor(monthsSince / 12);
  const remMonths = monthsSince % 12;

  let milestonePhrase = `${monthsSince} ${monthsSince === 1 ? "mes" : "meses"}`;
  if (years >= 1 && remMonths === 0) {
    milestonePhrase = `${years} ${years === 1 ? "año" : "años"}`;
  } else if (years >= 1) {
    milestonePhrase = `${years} ${years === 1 ? "año" : "años"} y ${remMonths} ${remMonths === 1 ? "mes" : "meses"}`;
  }

  return {
    active,
    isDecember,
    monthName: MONTH_NAMES_ES[(now.month - 1 + 12) % 12],
    monthsSince,
    milestonePhrase,
    remainingSecOfDay: now.remainingSecOfDay,
  };
}

function formatHms(totalSec) {
  const s = Math.max(0, totalSec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function renderMonthlyCelebration() {
  const info = getMonthlyCelebrationInfo();
  const card = document.getElementById("monthly-celebration-card");
  if (!card) return;

  const envBadge = document.getElementById("envelope-top-badge");
  const envSub = document.getElementById("envelope-subtitle");

  if (!info.active) {
    card.classList.add("hidden");
    if (envBadge) envBadge.textContent = "RyM • Edición Única";
    if (envSub) envSub.textContent = "Nuestro rincón eterno, hecho con todo el amor de Denis para ti.";
    return;
  }

  card.classList.remove("hidden");

  const garland = document.getElementById("festive-garland-bar");
  const pill = document.getElementById("celebration-pill");
  const countdown = document.getElementById("celebration-countdown");
  const heading = document.getElementById("celebration-heading");
  const copy = document.getElementById("celebration-copy");
  const giftLabel = document.getElementById("open-month-gift-label");
  const giftEmoji = document.getElementById("gift-emoji-badge");
  const giftKicker = document.getElementById("gift-kicker");
  const giftTitle = document.getElementById("gift-title");
  const giftMessage = document.getElementById("gift-message");
  const giftCoupon = document.getElementById("gift-coupon-text");

  if (garland) garland.classList.toggle("hidden", !info.isDecember);

  if (countdown) {
    countdown.textContent = `⏳ Solo por hoy · quedan ${formatHms(info.remainingSecOfDay)}`;
  }

  if (info.isDecember) {
    if (envBadge) envBadge.textContent = `🎄 Hoy celebramos ${info.milestonePhrase} juntos • 1 de Diciembre`;
    if (envSub) envSub.textContent = "Un mes más eligiéndonos… justo cuando empieza la magia de nuestra Navidad.";
    if (pill) pill.textContent = `🎄 Mesiversario Navideño • 1 de ${info.monthName}`;
    if (heading) {
      heading.innerHTML = `¡Felices ${escapeHtml(info.milestonePhrase)}, <span class="gold-shimmer italic font-normal">mi Kathy</span>!`;
    }
    if (copy) {
      copy.textContent =
        "Un mes más eligiéndonos… y esta vez con la magia navideña encendiendo diciembre. Y lo más hermoso: en solo 4 días celebramos un año desde que empezó nuestra historia en Yungay.";
    }
    if (giftLabel) giftLabel.textContent = `Abrir regalito de nuestros ${info.milestonePhrase}`;
    if (giftEmoji) giftEmoji.textContent = "🎄";
    if (giftKicker) giftKicker.textContent = `Edición Navideña • 1 de Diciembre`;
    if (giftTitle) giftTitle.textContent = `Nuestros ${info.milestonePhrase} + Navidad`;
    if (giftMessage) {
      giftMessage.textContent =
        "Gracias por cada vuelo, cada sonrisa, cada abrazo que cura el cansancio y por seguir construyendo este camino conmigo. Aunque diciembre nos encuentre entre montañas, mi mejor regalo de Navidad siempre serás tú, mi Kathy.";
    }
    if (giftCoupon) {
      giftCoupon.textContent =
        "Vale por una noche navideña abrazados bajo las luces, taquitos al pastor con mucho limón, películas y la promesa de elegirnos siempre.";
    }
  } else {
    if (envBadge) envBadge.textContent = `✨ Hoy celebramos ${info.milestonePhrase} juntos • 1 de ${info.monthName}`;
    if (envSub) envSub.textContent = "Otro primero de mes eligiéndonos y sumando capítulos a nuestra historia.";
    if (pill) pill.textContent = `✨ Día 1 • Nuestro Mesiversario (${info.monthName})`;
    if (heading) {
      heading.innerHTML = `¡Felices ${escapeHtml(info.milestonePhrase)}, <span class="gold-shimmer italic font-normal">mi Kathy</span>!`;
    }
    if (copy) {
      copy.textContent =
        "Cada primero de mes nuestra web se viste de fiesta para recordarte que eres la mejor decisión de mi vida. Gracias por caminar conmigo incluso a la distancia.";
    }
    if (giftLabel) giftLabel.textContent = `Abrir regalito de nuestros ${info.milestonePhrase}`;
    if (giftEmoji) giftEmoji.textContent = "🎁";
    if (giftKicker) giftKicker.textContent = `Regalo del Día 1 • ${info.monthName}`;
    if (giftTitle) giftTitle.textContent = `¡Felices ${info.milestonePhrase} juntos!`;
    if (giftMessage) {
      giftMessage.textContent =
        "Un mes más sumando sueños, risas y ganas de abrazarnos. No importa cuántos kilómetros nos separen hoy: mi corazón siempre celebra contigo cada día 1.";
    }
    if (giftCoupon) {
      giftCoupon.textContent =
        "Vale por una cita especial en nuestro próximo reencuentro: tu comida favorita, abrazos infinitos y cero orgullo.";
    }
  }
}

function burstFestive(x, y, count = 14) {
  const info = getMonthlyCelebrationInfo();
  const icons = info.isDecember ? ["❤️", "✨", "❄️", "🎄", "💛"] : ["❤️", "✨", "💛", "🌸"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.textContent = icons[i % icons.length];
    el.style.position = "fixed";
    el.style.left = `${x + (Math.random() * 70 - 35)}px`;
    el.style.top = `${y}px`;
    el.style.fontSize = `${16 + Math.random() * 10}px`;
    el.style.pointerEvents = "none";
    el.style.zIndex = "220";
    el.style.transition = "transform 1.8s ease-out, opacity 1.8s ease-out";
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = `translate(${(Math.random() - 0.5) * 190}px, -${130 + Math.random() * 140}px) scale(1.25) rotate(${Math.random() * 80 - 40}deg)`;
      el.style.opacity = "0";
    });
    setTimeout(() => el.remove(), 1850);
  }
}

/* -------------------------------------------------------------------------
   CONTADORES DE FECHAS EN VIVO (SIN ELEFANTE)
------------------------------------------------------------------------- */
function startLiveCounters() {
  const milestones = [
    { prefix: "aventura", date: new Date("2025-12-05T00:00:00-05:00") },
    { prefix: "novios", date: new Date("2026-03-01T00:00:00-05:00") },
  ];

  function tick() {
    const now = Date.now();
    for (const m of milestones) {
      const diff = Math.max(0, now - m.date.getTime());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const min = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const map = { dias: d, horas: h, minutos: min, segundos: s };
      for (const [k, v] of Object.entries(map)) {
        const el = document.getElementById(`${m.prefix}-${k}`);
        if (el) el.textContent = String(v);
      }
    }
    renderCooldownClock();
    renderMonthlyCelebration();
  }

  tick();
  setInterval(tick, 1000);
}

/* -------------------------------------------------------------------------
   NAVEGACIÓN POR PESTAÑAS (BOTTOM DOCK)
------------------------------------------------------------------------- */
function switchTab(tabName) {
  document.querySelectorAll(".tab-view").forEach((s) => s.classList.remove("active"));
  document.querySelectorAll(".dock-btn").forEach((b) => b.classList.remove("active"));

  const target = document.getElementById(`tab-${tabName}`);
  const btn = document.querySelector(`.dock-btn[data-tab="${tabName}"]`);
  if (target) target.classList.add("active");
  if (btn) btn.classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (tabName === "atlas") {
    setTimeout(() => {
      initAtlasMap();
      if (atlasMap) atlasMap.invalidateSize();
    }, 120);
  }
}

/* -------------------------------------------------------------------------
   GALERÍA POLAROID, VIDEOS Y LIGHTBOX UNIVERSAL
------------------------------------------------------------------------- */
function renderStaticGalleries() {
  const polaroidGrid = document.getElementById("polaroid-grid");
  polaroidGrid.innerHTML = POLAROID_PHOTOS.map(
    (p, idx) => `
      <article class="polaroid-card group" data-open-gallery="${idx}">
        <div class="polaroid-img-wrapper">
          <img src="${p.src}" alt="${escapeHtml(p.caption)}" loading="${idx < 3 ? "eager" : "lazy"}" />
        </div>
        <p class="font-serif italic text-center text-stone-700 text-lg mt-3 group-hover:text-rose-deep transition-colors">
          ${escapeHtml(p.caption)}
        </p>
      </article>
    `
  ).join("");

  const videosGrid = document.getElementById("videos-grid");
  videosGrid.innerHTML = REEL_VIDEOS.map(
    (v) => `
      <article class="video-reel-card">
        <video controls playsinline preload="metadata" src="${v.src}"></video>
        <div class="p-3.5 bg-white">
          <h4 class="font-serif text-xl font-bold text-berry leading-tight">${escapeHtml(v.title)}</h4>
          <p class="text-[11px] text-stone-500 mt-0.5">${escapeHtml(v.subtitle)}</p>
        </div>
      </article>
    `
  ).join("");

  const fullGrid = document.getElementById("full-photo-grid");
  fullGrid.innerHTML = ALL_GALLERY_PHOTOS.slice(POLAROID_PHOTOS.length)
    .map(
      (p, i) => `
      <div class="grid-photo-card" data-open-gallery="${i + POLAROID_PHOTOS.length}">
        <img src="${p.src}" alt="${escapeHtml(p.caption)}" loading="lazy" />
      </div>
    `
    )
    .join("");

  document.querySelectorAll("[data-open-gallery]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(ALL_GALLERY_PHOTOS, Number(el.dataset.openGallery));
    });
  });
}

function openLightbox(items, startIndex = 0) {
  lightboxItems = items;
  lightboxIdx = startIndex;
  updateLightbox();
  document.getElementById("lightbox-modal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox-modal").classList.remove("active");
  document.body.style.overflow = "";
}

function updateLightbox() {
  const item = lightboxItems[lightboxIdx];
  if (!item) return;
  document.getElementById("lightbox-img").src = item.src;
  document.getElementById("lightbox-caption").textContent = item.caption || "";
  document.getElementById("lightbox-index").textContent = `${lightboxIdx + 1} de ${lightboxItems.length}`;
}

function initLightboxControls() {
  const modal = document.getElementById("lightbox-modal");
  const next = () => {
    lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
    updateLightbox();
  };
  const prev = () => {
    lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  };

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-next").addEventListener("click", next);
  document.getElementById("lb-prev").addEventListener("click", prev);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  window.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });

  let startX = 0;
  modal.addEventListener("touchstart", (e) => (startX = e.changedTouches[0].screenX), { passive: true });
  modal.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].screenX - startX;
      if (dx < -45) next();
      if (dx > 45) prev();
    },
    { passive: true }
  );
}

/* -------------------------------------------------------------------------
   HISTORIETA INTERACTIVA
------------------------------------------------------------------------- */
function renderComic() {
  const pills = document.getElementById("comic-pills");
  const stage = document.getElementById("comic-stage");
  const progress = document.getElementById("comic-progress-label");

  pills.innerHTML = COMIC_CHAPTERS.map(
    (c, idx) => `
      <button type="button" data-comic-idx="${idx}" class="place-chip ${idx === currentComicIndex ? "is-active" : ""}">
        ${idx + 1}. ${escapeHtml(c.short)}
      </button>
    `
  ).join("");

  pills.querySelectorAll("[data-comic-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentComicIndex = Number(btn.dataset.comicIdx);
      showingRealPhoto = false;
      renderComic();
    });
  });

  const ch = COMIC_CHAPTERS[currentComicIndex];
  const activeImg = showingRealPhoto && ch.realPhoto ? ch.realPhoto : ch.image;

  stage.innerHTML = `
    <article class="comic-card">
      <div class="comic-frame">
        <img id="comic-active-img" src="${activeImg}" alt="${escapeHtml(ch.title)}" />
        <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-berry/90 text-gold-light text-[10px] font-bold uppercase tracking-widest shadow">
          ${escapeHtml(ch.num)} • ${escapeHtml(ch.date)}
        </span>
        ${
          ch.realPhoto
            ? `<button id="comic-flip-btn" type="button" class="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-white/95 border border-gold/50 text-[11px] font-bold text-berry shadow-md hover:bg-rose-mist transition">
                ${showingRealPhoto ? "🎨 Ver ilustración" : `📷 ${escapeHtml(ch.realLabel || "Ver foto real")}`}
              </button>`
            : ""
        }
      </div>
      <div class="p-6 sm:p-7">
        <h3 class="font-serif text-3xl font-bold text-berry leading-tight">${escapeHtml(ch.title)}</h3>
        <p class="text-xs sm:text-sm text-stone-700 leading-relaxed mt-3">${escapeHtml(ch.story)}</p>
        <div class="comic-speech mt-4">
          <p class="font-serif italic text-lg text-rose-deep font-medium">${escapeHtml(ch.dialogue)}</p>
        </div>
      </div>
    </article>
  `;

  const flipBtn = document.getElementById("comic-flip-btn");
  if (flipBtn) {
    flipBtn.addEventListener("click", () => {
      showingRealPhoto = !showingRealPhoto;
      renderComic();
    });
  }

  document.getElementById("comic-active-img").addEventListener("click", () => {
    openLightbox([{ src: activeImg, caption: `${ch.num}: ${ch.title}` }], 0);
  });

  progress.textContent = `Capítulo ${currentComicIndex + 1} de ${COMIC_CHAPTERS.length}`;
}

function renderAllComicGrid() {
  const grid = document.getElementById("comic-all-grid");
  grid.innerHTML = COMIC_CHAPTERS.map(
    (ch) => `
      <article class="comic-card">
        <div class="comic-frame">
          <img src="${ch.image}" alt="${escapeHtml(ch.title)}" loading="lazy" />
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-berry/90 text-gold-light text-[10px] font-bold uppercase tracking-widest">
            ${escapeHtml(ch.num)}
          </span>
        </div>
        <div class="p-5">
          <h4 class="font-serif text-2xl font-bold text-berry">${escapeHtml(ch.title)}</h4>
          <p class="text-xs text-stone-600 leading-relaxed mt-2">${escapeHtml(ch.story)}</p>
          <p class="font-serif italic text-base text-rose-deep mt-3">${escapeHtml(ch.dialogue)}</p>
        </div>
      </article>
    `
  ).join("");
}

/* -------------------------------------------------------------------------
   ATLAS INTERACTIVO (LEAFLET)
------------------------------------------------------------------------- */
function initAtlasMap() {
  if (atlasMap || typeof L === "undefined") return;

  atlasMap = L.map("atlas-map", { zoomControl: true }).setView([-10.2, -76.5], 6);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    attribution: "&copy; OpenStreetMap &amp; CARTO",
    subdomains: "abcd",
    maxZoom: 19,
  }).addTo(atlasMap);

  const listEl = document.getElementById("atlas-places-list");
  listEl.innerHTML = ATLAS_PLACES.map(
    (lugar, idx) => `
      <button type="button" class="place-chip" data-atlas-idx="${idx}">
        ${lugar.isNew ? "✦ " : "♥ "}${escapeHtml(lugar.nombre)}
      </button>
    `
  ).join("");

  atlasMarkers = ATLAS_PLACES.map((lugar, idx) => {
    const icon = L.divIcon({
      html: `<div class="memory-pin ${lugar.isNew ? "is-new-pin" : ""}"><span>${lugar.isNew ? "✦" : "♥"}</span></div>`,
      className: "memory-marker",
      iconSize: [34, 40],
      iconAnchor: [17, 38],
      popupAnchor: [0, -34],
    });

    const mediaHtml = lugar.archivos
      .map((file, mIdx) => {
        const fullPath = lugar.carpeta + file;
        if (file.endsWith(".webm") || file.endsWith(".mp4")) {
          return `<video class="popup-media" controls playsinline preload="none" src="${fullPath}"></video>`;
        }
        return `<img class="popup-media" src="${fullPath}" alt="${escapeHtml(lugar.nombre)} ${mIdx + 1}" loading="lazy" data-atlas-lb="${idx}:${mIdx}" />`;
      })
      .join("");

    const popupHtml = `
      <div>
        <div class="popup-carousel thin-scroll">${mediaHtml}</div>
        <div class="p-3.5">
          <p class="text-[10px] uppercase tracking-[0.18em] text-rose-deep font-bold">${lugar.archivos.length} ${lugar.archivos.length === 1 ? "recuerdo" : "recuerdos"}</p>
          <h4 class="font-serif text-2xl font-bold text-berry leading-tight mt-0.5">${escapeHtml(lugar.nombre)}</h4>
          <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">${escapeHtml(lugar.detalle)}</p>
        </div>
      </div>
    `;

    const marker = L.marker(lugar.coords, { icon }).addTo(atlasMap).bindPopup(popupHtml, { maxWidth: 274 });
    marker.on("popupopen", () => highlightAtlasChip(idx));
    return marker;
  });

  // Línea sutil conectando el puente aéreo Huaraz - Lima - Andahuaylas
  L.polyline(
    [
      [-9.53, -77.5289],
      [-12.0464, -77.0428],
      [-13.1631, -74.2236],
      [-13.6556, -73.3872],
    ],
    {
      color: "#b98a3b",
      weight: 2.2,
      opacity: 0.7,
      dashArray: "6, 8",
    }
  ).addTo(atlasMap);

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-atlas-idx]");
    if (!btn) return;
    openAtlasMemory(Number(btn.dataset.atlasIdx));
  });

  // Delegación para abrir lightbox desde imágenes del popup
  document.getElementById("atlas-map").addEventListener("click", (e) => {
    const img = e.target.closest("[data-atlas-lb]");
    if (!img) return;
    const [pIdx, mIdx] = img.dataset.atlasLb.split(":").map(Number);
    const lugar = ATLAS_PLACES[pIdx];
    const photos = lugar.archivos
      .filter((f) => !f.endsWith(".webm") && !f.endsWith(".mp4"))
      .map((f) => ({ src: lugar.carpeta + f, caption: `${lugar.nombre} — ${lugar.detalle}` }));
    if (photos.length) {
      openLightbox(photos, Math.min(mIdx, photos.length - 1));
    }
  });

  document.getElementById("atlas-fit-btn").addEventListener("click", () => {
    atlasMap.fitBounds(L.featureGroup(atlasMarkers).getBounds().pad(0.14), { animate: true });
  });

  let lastRand = -1;
  document.getElementById("atlas-random-btn").addEventListener("click", () => {
    let idx = Math.floor(Math.random() * ATLAS_PLACES.length);
    if (idx === lastRand) idx = (idx + 1) % ATLAS_PLACES.length;
    lastRand = idx;
    openAtlasMemory(idx);
  });
}

function highlightAtlasChip(index) {
  document.querySelectorAll("[data-atlas-idx]").forEach((c) => c.classList.remove("is-active"));
  const chip = document.querySelector(`[data-atlas-idx="${index}"]`);
  if (chip) {
    chip.classList.add("is-active");
    chip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
}

function openAtlasMemory(index) {
  if (!atlasMap) initAtlasMap();
  const lugar = ATLAS_PLACES[index];
  const marker = atlasMarkers[index];
  atlasMap.flyTo(lugar.coords, lugar.isNew ? 10 : 14, { duration: 0.9 });
  marker.openPopup();
  highlightAtlasChip(index);
}

/* -------------------------------------------------------------------------
   RENDERIZADO DE ESTADO DINÁMICO (ACTA, VUELOS, METAS, DESTINOS, BUZÓN)
------------------------------------------------------------------------- */
function renderDynamicUI() {
  updateIdentityUI();
  renderHeartsAndReunion();
  renderPactUI();
  renderFlightsUI();
  renderGoalsUI();
  renderDestinationsUI();
  renderMailboxUI();
  renderCooldownClock();
}

function renderHeartsAndReunion() {
  document.getElementById("hearts-count").textContent = String(appState.hearts ?? 0);

  const summary = document.getElementById("reunion-summary");
  const r = appState.reunion || {};
  if (r.date) {
    const target = new Date(`${r.date}T00:00:00-05:00`);
    const diffDays = Math.ceil((target.getTime() - Date.now()) / 86400000);
    if (diffDays > 0) {
      summary.textContent = `Faltan ${diffDays} ${diffDays === 1 ? "día" : "días"} para abrazarnos en ${r.city || "nuestro reencuentro"}`;
    } else if (diffDays === 0) {
      summary.textContent = `¡HOY es el día de vernos en ${r.city || "nuestro encuentro"}! ❤️`;
    } else {
      summary.textContent = `Último encuentro registrado en ${r.city || "nuestra ruta"} (${r.date})`;
    }
  } else {
    summary.textContent = "Toca “Editar fecha” para contar los días hasta el próximo abrazo";
  }
}

function renderPactUI() {
  const p = appState.pact || { kathySigned: false, denisSigned: true };
  const mini = document.getElementById("pact-mini-status");
  const sDenis = document.getElementById("sign-status-denis");
  const sKathy = document.getElementById("sign-status-kathy");

  sDenis.textContent = p.denisSigned ? "Firmado ✓" : "Pendiente…";
  sDenis.className = p.denisSigned
    ? "font-serif text-xl font-bold text-emerald-700 mt-1"
    : "font-serif text-xl font-bold text-stone-400 mt-1";

  sKathy.textContent = p.kathySigned ? "Firmado ✓" : "Pendiente…";
  sKathy.className = p.kathySigned
    ? "font-serif text-xl font-bold text-emerald-700 mt-1"
    : "font-serif text-xl font-bold text-stone-400 mt-1";

  if (p.kathySigned && p.denisSigned) {
    mini.innerHTML = `<span class="text-emerald-700 font-bold">✓ Compromiso firmado por ambos 💍</span>`;
  } else if (p.denisSigned && !p.kathySigned) {
    mini.innerHTML = `<span class="text-rose-deep font-semibold">Denis ya firmó • Falta tu firma, Kathy</span>`;
  } else {
    mini.innerHTML = `<span class="text-stone-500">Pendiente de firmar nuestro compromiso</span>`;
  }
}

function renderFlightsUI() {
  const k = appState.flights?.kathy ?? 10;
  const d = appState.flights?.denis ?? 4;
  const total = Math.max(1, k + d);

  document.getElementById("score-kathy").textContent = String(k);
  document.getElementById("score-denis").textContent = String(d);

  const kPct = Math.round((k / total) * 100);
  const dPct = 100 - kPct;
  document.getElementById("flight-bar-kathy").style.width = `${kPct}%`;
  document.getElementById("flight-bar-denis").style.width = `${dPct}%`;

  const badge = document.getElementById("flight-leader-badge");
  const comm = document.getElementById("flight-commentary");
  const crownK = document.getElementById("crown-kathy");
  const crownD = document.getElementById("crown-denis");
  const cardK = document.getElementById("card-score-kathy");
  const cardD = document.getElementById("card-score-denis");

  crownK.classList.add("hidden");
  crownD.classList.add("hidden");
  cardK.classList.remove("ring-2", "ring-gold");
  cardD.classList.remove("ring-2", "ring-gold");

  if (k > d) {
    crownK.classList.remove("hidden");
    cardK.classList.add("ring-2", "ring-gold");
    badge.textContent = `👑 Va ganando Kathy (+${k - d})`;
    comm.textContent = `Kathy lidera el marcador por ${k - d} ${k - d === 1 ? "viaje" : "viajes"}. ¡Te toca remontar, Denis! ✈️`;
  } else if (d > k) {
    crownD.classList.remove("hidden");
    cardD.classList.add("ring-2", "ring-gold");
    badge.textContent = `👑 Va ganando Denis (+${d - k})`;
    comm.textContent = `¡Remontada histórica! Denis va arriba por ${d - k} ${d - k === 1 ? "viaje" : "viajes"}. ✈️`;
  } else {
    crownK.classList.remove("hidden");
    crownD.classList.remove("hidden");
    badge.textContent = "🤝 ¡Empate técnico!";
    comm.textContent = `Empatados ${k} a ${d}. Al final, cada vuelo lo ganamos los dos. ❤️`;
  }
}

function renderGoalsUI() {
  const goals = appState.goals || [];
  const list = document.getElementById("goals-list");
  const doneCount = goals.filter((g) => g.status === "done").length;
  const halfCount = goals.filter((g) => g.status === "in_progress").length;
  const score = doneCount + halfCount * 0.5;
  const pct = goals.length ? Math.round((score / goals.length) * 100) : 0;

  document.getElementById("goals-progress-text").textContent = `${doneCount} logradas · ${halfCount} a medias · ${goals.length} total`;
  document.getElementById("goals-progress-bar").style.width = `${pct}%`;

  const statusMeta = {
    done: {
      icon: "✓",
      label: "Logrado",
      box: "bg-emerald-50/70 border-emerald-200",
      badge: "bg-emerald-600 text-white",
      text: "line-through text-stone-500",
    },
    in_progress: {
      icon: "◐",
      label: "A medias",
      box: "bg-amber-50/75 border-gold/40",
      badge: "bg-amber-500 text-white",
      text: "text-berry font-semibold",
    },
    pending: {
      icon: "○",
      label: "Por cumplir",
      box: "bg-white border-rose-soft",
      badge: "bg-rose-mist text-berry border border-rose-soft",
      text: "text-ink font-medium",
    },
  };

  list.innerHTML = goals
    .map((g) => {
      const m = statusMeta[g.status] || statusMeta.pending;
      return `
        <button type="button" data-goal-id="${escapeHtml(g.id)}" class="goal-item w-full text-left flex items-center justify-between gap-3 p-3.5 rounded-2xl border ${m.box} hover:shadow-sm transition">
          <div class="flex items-center gap-3 min-w-0">
            <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${m.badge}">${m.icon}</span>
            <div class="min-w-0">
              <p class="text-xs sm:text-sm ${m.text}">${escapeHtml(g.title)}</p>
              <span class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">${escapeHtml(g.category || "Meta")}</span>
            </div>
          </div>
          <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex-shrink-0 ${m.badge}">${m.label}</span>
        </button>
      `;
    })
    .join("");

  list.querySelectorAll("[data-goal-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.goalId;
      requirePin((user) => {
        const order = ["pending", "in_progress", "done"];
        mutateState("toggle_goal", { id }, (st) => {
          st.goals = st.goals.map((g) => {
            if (g.id !== id) return g;
            const next = order[(order.indexOf(g.status) + 1) % order.length];
            return { ...g, status: next, updatedBy: user.name };
          });
        });
        showToast("Meta actualizada ✨");
      });
    });
  });
}

function renderDestinationsUI() {
  const dests = appState.destinations || [];
  const container = document.getElementById("destinations-list");

  if (!dests.length) {
    container.innerHTML = `<p class="text-xs text-stone-500 col-span-full text-center py-4">Aún no hay destinos en la lista. ¡Agrega el primero arriba!</p>`;
    return;
  }

  container.innerHTML = dests
    .map(
      (d) => `
      <article class="p-4 rounded-2xl border ${d.visited ? "bg-emerald-50/60 border-emerald-200" : "bg-white border-rose-soft"} shadow-sm flex flex-col justify-between gap-3">
        <div>
          <div class="flex items-start justify-between gap-2">
            <h4 class="font-serif text-2xl font-bold ${d.visited ? "line-through text-stone-500" : "text-berry"}">${escapeHtml(d.name)}</h4>
            <span class="text-[10px] px-2 py-0.5 rounded-full bg-rose-mist text-rose-deep font-semibold flex-shrink-0">
              ${escapeHtml(d.proposedBy || "Nosotros")}
            </span>
          </div>
          <p class="text-xs text-stone-600 mt-1 leading-relaxed">${escapeHtml(d.note || "Por descubrir juntos")}</p>
        </div>
        <div class="flex items-center justify-between gap-2 pt-2 border-t border-rose-soft/60">
          <button type="button" data-dest-toggle="${escapeHtml(d.id)}" class="text-[11px] font-bold ${d.visited ? "text-emerald-700" : "text-berry hover:text-rose-deep"}">
            ${d.visited ? "✓ ¡Ya lo conocimos!" : "✈ Marcar como visitado"}
          </button>
          <button type="button" data-dest-del="${escapeHtml(d.id)}" class="text-[11px] text-stone-400 hover:text-rose-deep" title="Quitar">Quitar</button>
        </div>
      </article>
    `
    )
    .join("");

  container.querySelectorAll("[data-dest-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.destToggle;
      requirePin(() => {
        mutateState("toggle_destination", { id }, (st) => {
          st.destinations = st.destinations.map((d) =>
            d.id === id ? { ...d, visited: !d.visited } : d
          );
        });
        showToast("Lista de destinos actualizada 🗺️");
      });
    });
  });

  container.querySelectorAll("[data-dest-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.destDel;
      requirePin(() => {
        mutateState("delete_destination", { id }, (st) => {
          st.destinations = st.destinations.filter((d) => d.id !== id);
        });
        showToast("Destino eliminado");
      });
    });
  });
}

function renderMailboxUI() {
  const badge = document.getElementById("mailbox-dock-badge");
  const totalBadge = appState.openPeaceCount > 0 ? appState.openPeaceCount : appState.mailboxCount || 0;
  if (totalBadge > 0) {
    badge.textContent = String(totalBadge);
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }

  if (!currentUser) return;

  const messages = appState.mailbox || [];
  const loveMsgs = messages.filter((m) => m.type === "love");
  const peaceMsgs = messages.filter((m) => m.type === "peace");

  const loveList = document.getElementById("love-messages-list");
  if (!loveMsgs.length) {
    loveList.innerHTML = `<p class="text-xs text-stone-500 text-center py-6">Aún no hay cartas aquí. Sé el primero en escribir una.</p>`;
  } else {
    loveList.innerHTML = loveMsgs
      .map(
        (m) => `
        <article class="lux-card p-5 relative">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="px-3 py-0.5 rounded-full bg-rose-mist border border-rose-soft text-[10px] font-bold uppercase tracking-wider text-rose-deep">
              💌 ${escapeHtml(m.tag || "Carta de amor")}
            </span>
            <span class="text-[11px] text-stone-400">${escapeHtml(m.authorName)} • ${formatDateShort(m.createdAt)}</span>
          </div>
          ${m.title ? `<h4 class="font-serif text-2xl font-bold text-berry mb-1.5">${escapeHtml(m.title)}</h4>` : ""}
          <p class="text-xs sm:text-sm text-stone-700 leading-relaxed whitespace-pre-line">${escapeHtml(m.body)}</p>
        </article>
      `
      )
      .join("");
  }

  const peaceList = document.getElementById("peace-messages-list");
  if (!peaceMsgs.length) {
    peaceList.innerHTML = `
      <div class="lux-card p-6 text-center">
        <p class="font-serif text-xl text-berry font-semibold">Todo en paz por aquí 🕊️</p>
        <p class="text-xs text-stone-500 mt-1">Si alguna vez discutimos, aquí podemos hablarnos sin orgullo.</p>
      </div>
    `;
  } else {
    peaceList.innerHTML = peaceMsgs
      .map((m) => {
        const isResolved = m.status === "resolved";
        const isWhiteFlag = m.subtype === "whiteflag";
        const waText = encodeURIComponent(
          `Mi amor, dejé un mensaje en nuestro Puente de Paz 🕊️ porque te amo más que cualquier pelea. Ábrelo aquí: ${window.location.href}`
        );
        return `
          <article class="lux-card p-5 border ${isResolved ? "border-emerald-200 bg-emerald-50/40" : "border-gold/50"}">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span class="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                isResolved
                  ? "bg-emerald-100 text-emerald-800"
                  : isWhiteFlag
                  ? "bg-amber-100 text-gold-dark"
                  : "bg-rose-mist text-rose-deep"
              }">
                ${isResolved ? "✓ Tormenta superada juntos" : isWhiteFlag ? "🏳️ Bandera Blanca" : "🕊️ Carta de Tregua"}
              </span>
              <span class="text-[11px] text-stone-400">${escapeHtml(m.authorName)} • ${formatDateShort(m.createdAt)}</span>
            </div>

            ${
              isWhiteFlag
                ? `<p class="font-serif text-2xl italic text-berry my-2">“${escapeHtml(m.body)}”</p>`
                : `
                  <div class="space-y-2 text-xs sm:text-sm text-stone-700 mt-2">
                    ${m.feeling ? `<p><strong class="text-berry">Sentí:</strong> ${escapeHtml(m.feeling)}</p>` : ""}
                    ${m.hurt ? `<p><strong class="text-berry">Me dolió:</strong> ${escapeHtml(m.hurt)}</p>` : ""}
                    ${m.need ? `<p><strong class="text-berry">Necesito de ti:</strong> ${escapeHtml(m.need)}</p>` : ""}
                    ${m.myPart ? `<p class="p-2.5 rounded-xl bg-amber-50/80 border border-gold/30"><strong class="text-gold-dark">Mi parte:</strong> ${escapeHtml(m.myPart)}</p>` : ""}
                  </div>
                `
            }

            ${
              (m.replies || []).length
                ? `<div class="mt-3 pt-3 border-t border-rose-soft/70 space-y-2">
                    ${m.replies
                      .map(
                        (r) => `
                        <div class="p-2.5 rounded-xl bg-white/85 border border-emerald-200 text-xs text-stone-700">
                          <strong class="text-emerald-800">${escapeHtml(r.authorName)}:</strong> ${escapeHtml(r.text)}
                        </div>
                      `
                      )
                      .join("")}
                  </div>`
                : ""
            }

            <div class="mt-4 pt-3 border-t border-rose-soft/60 flex flex-wrap items-center justify-between gap-2">
              <a href="https://wa.me/?text=${waText}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-stone-500 hover:text-berry underline">
                Avisar por WhatsApp
              </a>
              ${
                !isResolved
                  ? `<button type="button" data-resolve-peace="${escapeHtml(m.id)}" class="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition">
                      🤝 Te leí y firmamos la paz
                    </button>`
                  : `<span class="text-[11px] font-semibold text-emerald-700">Cerrado con amor por ${escapeHtml(m.resolvedBy || "ambos")}</span>`
              }
            </div>
          </article>
        `;
      })
      .join("");

    peaceList.querySelectorAll("[data-resolve-peace]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.resolvePeace;
        const reply = prompt(
          "Escribe unas palabras suaves para cerrar esta pelea y reconciliarse:",
          "Te leí, te entiendo y te amo. Hablemos con calma, somos equipo."
        );
        if (reply === null) return;
        mutateState("resolve_peace", { id, reply, close: true }, (st) => {
          st.mailbox = st.mailbox.map((m) =>
            m.id === id
              ? {
                  ...m,
                  status: "resolved",
                  resolvedBy: currentUser.name,
                  replies: [
                    ...(m.replies || []),
                    { authorId: currentUser.id, authorName: currentUser.name, text: reply, createdAt: new Date().toISOString() },
                  ],
                }
              : m
          );
          st.openPeaceCount = st.mailbox.filter((m) => m.type === "peace" && m.status === "open").length;
        });
        showToast("🕊️ ¡Tormenta superada juntos!");
        burstHearts(window.innerWidth / 2, window.innerHeight / 2, 10);
      });
    });
  }
}

function renderCooldownClock() {
  const cd = appState.cooldown;
  const globalBanner = document.getElementById("global-cooldown-banner");
  const box = document.getElementById("cooldown-active-box");
  const clearBtn = document.getElementById("clear-cooldown-btn");

  if (!cd || !cd.active || !cd.until) {
    globalBanner.classList.add("hidden");
    box.classList.add("hidden");
    clearBtn.classList.add("hidden");
    return;
  }

  const remainingMs = new Date(cd.until).getTime() - Date.now();
  if (remainingMs <= 0) {
    globalBanner.classList.add("hidden");
    box.classList.add("hidden");
    clearBtn.classList.add("hidden");
    return;
  }

  const mins = Math.floor(remainingMs / 60000);
  const secs = Math.floor((remainingMs % 60000) / 1000);
  const timeStr = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")} restantes`;

  globalBanner.classList.remove("hidden");
  document.getElementById("global-cooldown-text").textContent = `${cd.authorName}: “${cd.message}”`;
  document.getElementById("global-cooldown-timer").textContent = `⏳ ${timeStr}`;

  box.classList.remove("hidden");
  clearBtn.classList.remove("hidden");
  document.getElementById("cooldown-box-msg").textContent = `${cd.authorName}: “${cd.message}”`;
  document.getElementById("cooldown-box-time").textContent = timeStr;
}

/* -------------------------------------------------------------------------
   CORAZONES FLOTANTES
------------------------------------------------------------------------- */
function burstHearts(x, y, count = 6) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = `<svg class="w-6 h-6 text-rose-deep fill-current drop-shadow" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    heart.style.position = "fixed";
    heart.style.left = `${x + (Math.random() * 50 - 25)}px`;
    heart.style.top = `${y}px`;
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "200";
    heart.style.transition = "transform 1.7s ease-out, opacity 1.7s ease-out";
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translate(${(Math.random() - 0.5) * 140}px, -${130 + Math.random() * 110}px) scale(1.25) rotate(${Math.random() * 50 - 25}deg)`;
      heart.style.opacity = "0";
    });
    setTimeout(() => heart.remove(), 1750);
  }
}

/* -------------------------------------------------------------------------
   INICIALIZACIÓN DE EVENTOS
------------------------------------------------------------------------- */
function initEvents() {
  // Bottom Dock
  document.querySelectorAll(".dock-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Identidad / PIN
  document.getElementById("identity-pill").addEventListener("click", openPinModal);
  document.getElementById("unlock-mailbox-btn").addEventListener("click", openPinModal);
  document.getElementById("close-pin-modal").addEventListener("click", closePinModal);
  document.getElementById("pin-modal").addEventListener("click", (e) => {
    if (e.target.id === "pin-modal") closePinModal();
  });

  document.getElementById("pin-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const val = document.getElementById("pin-input").value.trim().toUpperCase();
    const err = document.getElementById("pin-error");

    if (!PINS[val]) {
      err.textContent = "Clave incorrecta. Usa tu PIN personal de 4 letras.";
      err.classList.remove("hidden");
      return;
    }

    currentPin = val;
    currentUser = PINS[val];
    localStorage.setItem(PIN_STORAGE_KEY, currentPin);
    closePinModal();
    updateIdentityUI();
    showToast(`¡Bienvenida/o, ${currentUser.name}! ❤️`);
    await syncFromCloud();

    if (typeof pendingPinCallback === "function") {
      const cb = pendingPinCallback;
      pendingPinCallback = null;
      cb(currentUser);
    }
  });

  document.getElementById("pin-logout-btn").addEventListener("click", () => {
    currentPin = "";
    currentUser = null;
    localStorage.removeItem(PIN_STORAGE_KEY);
    closePinModal();
    updateIdentityUI();
    showToast("Sesión bloqueada 🔒");
  });

  // Botón de Latidos
  document.getElementById("send-love-btn").addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    burstHearts(rect.left + rect.width / 2, rect.top, 7);
    mutateState("send_heart", {}, (st) => {
      st.hearts = (st.hearts || 0) + 1;
    });
  });

  // Acta de Compromiso + Broma Perro Enojado
  const pactModal = document.getElementById("pact-modal");
  const dogModal = document.getElementById("dog-modal");

  document.getElementById("open-pact-btn").addEventListener("click", () => pactModal.classList.add("active"));
  document.getElementById("close-pact-modal").addEventListener("click", () => pactModal.classList.remove("active"));
  pactModal.addEventListener("click", (e) => {
    if (e.target === pactModal) pactModal.classList.remove("active");
  });

  document.getElementById("pact-yes-btn").addEventListener("click", () => {
    requirePin((user) => {
      mutateState("sign_pact", {}, (st) => {
        st.pact = st.pact || {};
        if (user.id === "kathy") {
          st.pact.kathySigned = true;
          st.pact.kathySignedAt = new Date().toISOString();
        } else {
          st.pact.denisSigned = true;
          st.pact.denisSignedAt = new Date().toISOString();
        }
      });
      burstHearts(window.innerWidth / 2, window.innerHeight / 2, 14);
      showToast(`💍 ¡Compromiso firmado por ${user.name}!`);
    });
  });

  document.getElementById("pact-no-btn").addEventListener("click", () => {
    const joke = DOG_JOKES[dogJokeStep % DOG_JOKES.length];
    dogJokeStep++;
    document.getElementById("dog-joke-title").textContent = joke.title;
    document.getElementById("dog-joke-body").textContent = joke.body;
    dogModal.classList.add("active");
    mutateState("pact_no_click", {}, (st) => {
      st.pact = st.pact || {};
      st.pact.noClicks = (st.pact.noClicks || 0) + 1;
    });
  });

  document.getElementById("dog-ok-btn").addEventListener("click", () => dogModal.classList.remove("active"));
  dogModal.addEventListener("click", (e) => {
    if (e.target === dogModal) dogModal.classList.remove("active");
  });

  // Próximo Reencuentro
  const reunionModal = document.getElementById("reunion-modal");
  document.getElementById("edit-reunion-btn").addEventListener("click", () => {
    requirePin(() => {
      document.getElementById("reunion-date-input").value = appState.reunion?.date || "";
      document.getElementById("reunion-city-input").value = appState.reunion?.city || "Andahuaylas";
      document.getElementById("reunion-note-input").value = appState.reunion?.note || "";
      reunionModal.classList.add("active");
    });
  });
  document.getElementById("close-reunion-modal").addEventListener("click", () => reunionModal.classList.remove("active"));
  document.getElementById("reunion-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const date = document.getElementById("reunion-date-input").value;
    const city = document.getElementById("reunion-city-input").value.trim();
    const note = document.getElementById("reunion-note-input").value.trim();
    mutateState("set_reunion", { date, city, note }, (st) => {
      st.reunion = { date, city, note };
    });
    reunionModal.classList.remove("active");
    showToast("Fecha de reencuentro guardada ✈️❤️");
  });

  // Historieta controles
  document.getElementById("comic-prev-btn").addEventListener("click", () => {
    currentComicIndex = (currentComicIndex - 1 + COMIC_CHAPTERS.length) % COMIC_CHAPTERS.length;
    showingRealPhoto = false;
    renderComic();
  });
  document.getElementById("comic-next-btn").addEventListener("click", () => {
    currentComicIndex = (currentComicIndex + 1) % COMIC_CHAPTERS.length;
    showingRealPhoto = false;
    renderComic();
  });
  document.getElementById("toggle-all-comic-btn").addEventListener("click", (e) => {
    const grid = document.getElementById("comic-all-grid");
    const isHidden = grid.classList.toggle("hidden");
    e.currentTarget.textContent = isHidden
      ? "Ver todos los capítulos en tira completa"
      : "Ocultar tira completa";
  });

  // Marcador de Vuelos
  document.querySelectorAll(".flight-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const who = btn.dataset.flightWho;
      const delta = Number(btn.dataset.flightDelta);
      requirePin(() => {
        mutateState("add_flight", { who, delta }, (st) => {
          st.flights = st.flights || { kathy: 10, denis: 4, history: [] };
          st.flights[who] = Math.max(0, (st.flights[who] || 0) + delta);
        });
        showToast(delta > 0 ? `✈️ +1 viaje sumado para ${who === "kathy" ? "Kathy" : "Denis"}` : "Marcador ajustado");
      });
    });
  });

  // Nueva Meta
  document.getElementById("add-goal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("new-goal-input").value.trim();
    const category = document.getElementById("new-goal-cat").value;
    if (!title) return;
    requirePin((user) => {
      mutateState("add_goal", { title, category }, (st) => {
        st.goals.push({
          id: `g-${Date.now()}`,
          title,
          category,
          status: "pending",
          createdBy: user.name,
        });
      });
      document.getElementById("new-goal-input").value = "";
      showToast("Nueva meta agregada juntos ✨");
    });
  });

  // Nuevo Destino
  document.getElementById("add-dest-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("new-dest-name").value.trim();
    const note = document.getElementById("new-dest-note").value.trim();
    if (!name) return;
    requirePin((user) => {
      mutateState("add_destination", { name, note }, (st) => {
        st.destinations.unshift({
          id: `d-${Date.now()}`,
          name,
          note: note || "Por descubrir juntos",
          proposedBy: user.name,
          visited: false,
          createdAt: new Date().toISOString(),
        });
      });
      document.getElementById("new-dest-name").value = "";
      document.getElementById("new-dest-note").value = "";
      showToast(`🗺️ ${name} agregado a nuestros destinos`);
    });
  });

  // Buzón: Switch Amor vs Puente de Paz
  const modeLoveBtn = document.getElementById("mode-love-btn");
  const modePeaceBtn = document.getElementById("mode-peace-btn");
  const panelLove = document.getElementById("panel-love");
  const panelPeace = document.getElementById("panel-peace");

  function setMailboxMode(mode) {
    const isLove = mode === "love";
    panelLove.classList.toggle("hidden", !isLove);
    panelPeace.classList.toggle("hidden", isLove);
    modeLoveBtn.className = isLove
      ? "py-3 rounded-xl text-xs sm:text-sm font-bold transition bg-gradient-to-r from-berry to-rose-deep text-white shadow"
      : "py-3 rounded-xl text-xs sm:text-sm font-bold transition text-berry hover:bg-rose-mist";
    modePeaceBtn.className = !isLove
      ? "py-3 rounded-xl text-xs sm:text-sm font-bold transition bg-gradient-to-r from-berry to-rose-deep text-white shadow"
      : "py-3 rounded-xl text-xs sm:text-sm font-bold transition text-berry hover:bg-rose-mist";

    if (!isLove) {
      // Rotar foto feliz en el Botiquín Anti-Impulso
      const rnd = POLAROID_PHOTOS[Math.floor(Math.random() * POLAROID_PHOTOS.length)];
      document.getElementById("anti-pride-photo").src = rnd.src;
    }
  }

  modeLoveBtn.addEventListener("click", () => setMailboxMode("love"));
  modePeaceBtn.addEventListener("click", () => setMailboxMode("peace"));

  // Enviar Carta de Amor
  document.getElementById("love-letter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const tag = document.getElementById("love-tag").value;
    const title = document.getElementById("love-title").value.trim();
    const body = document.getElementById("love-body").value.trim();
    if (!body) return;
    requirePin((user) => {
      mutateState("add_message", { type: "love", tag, title, body }, (st) => {
        st.mailbox = st.mailbox || [];
        st.mailbox.unshift({
          id: `msg-${Date.now()}`,
          type: "love",
          authorId: user.id,
          authorName: user.name,
          tag,
          title,
          body,
          createdAt: new Date().toISOString(),
          status: "open",
        });
        st.mailboxCount = st.mailbox.length;
      });
      document.getElementById("love-title").value = "";
      document.getElementById("love-body").value = "";
      showToast("💌 Carta guardada en nuestro buzón");
      burstHearts(window.innerWidth / 2, window.innerHeight / 2, 8);
    });
  });

  // Botones Bandera Blanca (1 toque)
  document.querySelectorAll(".whiteflag-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.dataset.flag;
      requirePin((user) => {
        mutateState("add_message", { type: "whiteflag", tag: "Bandera Blanca", body: text }, (st) => {
          st.mailbox = st.mailbox || [];
          st.mailbox.unshift({
            id: `msg-${Date.now()}`,
            type: "peace",
            subtype: "whiteflag",
            authorId: user.id,
            authorName: user.name,
            tag: "Bandera Blanca",
            body: text,
            createdAt: new Date().toISOString(),
            status: "open",
            replies: [],
          });
          st.mailboxCount = st.mailbox.length;
          st.openPeaceCount = st.mailbox.filter((m) => m.type === "peace" && m.status === "open").length;
        });
        showToast("🏳️ Bandera blanca enviada. Qué valiente elegir el amor.");
      });
    });
  });

  // Temporizador de Enfriamiento con Amor
  document.querySelectorAll(".cooldown-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const minutes = Number(btn.dataset.mins);
      requirePin((user) => {
        const message = "Necesito respirar un poquito para no decir nada que te duela. Vuelvo contigo con calma. Te amo.";
        const until = new Date(Date.now() + minutes * 60000).toISOString();
        mutateState("set_cooldown", { minutes, message }, (st) => {
          st.cooldown = { active: true, authorId: user.id, authorName: user.name, minutes, until, message };
        });
        showToast(`⏳ Pausa con amor activada (${minutes} min)`);
      });
    });
  });

  document.getElementById("clear-cooldown-btn").addEventListener("click", () => {
    requirePin(() => {
      mutateState("clear_cooldown", {}, (st) => {
        st.cooldown = null;
      });
      showToast("🕊️ Pausa finalizada. Listos para hablar con amor.");
    });
  });

  // Chips de sentimientos
  document.querySelectorAll(".feeling-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const input = document.getElementById("peace-feeling");
      input.value = chip.dataset.val;
    });
  });

  // Carta Guiada Sin Ataques
  document.getElementById("peace-letter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const feeling = document.getElementById("peace-feeling").value.trim();
    const hurt = document.getElementById("peace-hurt").value.trim();
    const need = document.getElementById("peace-need").value.trim();
    const myPart = document.getElementById("peace-mypart").value.trim();
    if (!hurt || !need) return;

    requirePin((user) => {
      mutateState("add_message", { type: "peace", tag: "Carta de Tregua", feeling, hurt, need, myPart }, (st) => {
        st.mailbox = st.mailbox || [];
        st.mailbox.unshift({
          id: `msg-${Date.now()}`,
          type: "peace",
          subtype: "peace",
          authorId: user.id,
          authorName: user.name,
          tag: "Carta de Tregua",
          feeling,
          hurt,
          need,
          myPart,
          createdAt: new Date().toISOString(),
          status: "open",
          replies: [],
        });
        st.mailboxCount = st.mailbox.length;
        st.openPeaceCount = st.mailbox.filter((m) => m.type === "peace" && m.status === "open").length;
      });
      document.getElementById("peace-feeling").value = "";
      document.getElementById("peace-hurt").value = "";
      document.getElementById("peace-need").value = "";
      document.getElementById("peace-mypart").value = "";
      showToast("🕊️ Carta enviada al Puente de Paz");
    });
  });

  // Eventos del Detalle Especial de Mesiversario (Día 1)
  const monthGiftModal = document.getElementById("month-gift-modal");
  const openMonthGiftBtn = document.getElementById("open-month-gift-btn");
  const closeMonthGiftBtn = document.getElementById("close-month-gift-modal");
  const claimMonthGiftBtn = document.getElementById("claim-month-gift-btn");

  if (openMonthGiftBtn && monthGiftModal) {
    openMonthGiftBtn.addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      burstFestive(rect.left + rect.width / 2, rect.top, 16);
      monthGiftModal.classList.add("active");
    });
  }
  if (closeMonthGiftBtn && monthGiftModal) {
    closeMonthGiftBtn.addEventListener("click", () => monthGiftModal.classList.remove("active"));
    monthGiftModal.addEventListener("click", (e) => {
      if (e.target === monthGiftModal) monthGiftModal.classList.remove("active");
    });
  }
  if (claimMonthGiftBtn && monthGiftModal) {
    claimMonthGiftBtn.addEventListener("click", () => {
      burstFestive(window.innerWidth / 2, window.innerHeight / 2, 20);
      mutateState("send_heart", {}, (st) => {
        st.hearts = (st.hearts || 0) + 1;
      });
      monthGiftModal.classList.remove("active");
      showToast("🎄❤️ ¡Feliz mesiversario, mi amor! Tu vale quedó guardado.");
    });
  }

  // Mini polaroids navideñas -> abrir en lightbox
  const festiveLightboxPhotos = [
    { src: "assets/images/hero-kiss.jpg", caption: "Nuestro beso bajo las luces navideñas 🎄" },
    { src: "assets/images/photo-05.jpg", caption: "Nuestra primera Navidad juntos con gorritos 🎅❤️" },
  ];
  document.querySelectorAll("[data-celebration-photo]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(festiveLightboxPhotos, Number(el.dataset.celebrationPhoto) || 0);
    });
  });
}

/* -------------------------------------------------------------------------
   ARRANQUE GENERAL
------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  checkAppVersionAndReload();
  renderMonthlyCelebration();
  initEnvelopeAndAudio();
  startLiveCounters();
  renderStaticGalleries();
  initLightboxControls();
  renderComic();
  renderAllComicGrid();
  initEvents();
  renderDynamicUI();
  syncFromCloud();

  // Refresco suave cada 30 segundos para mantener ambos celulares al día
  setInterval(() => {
    if (document.visibilityState === "visible") {
      syncFromCloud();
      checkAppVersionAndReload();
    }
  }, 30000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      checkAppVersionAndReload();
      syncFromCloud();
    }
  });
});
