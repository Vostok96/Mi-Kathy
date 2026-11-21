import { getStore } from "@netlify/blobs";

const PINS = {
  DRGP: { id: "kathy", name: "Kathy" },
  KMPV: { id: "denis", name: "Denis" },
};

const STORE_NAME = "mi-kathy-universe";
const STATE_KEY = "couple-state-v1";

function createDefaultState() {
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
      history: [
        {
          id: "seed-1",
          who: "kathy",
          route: "Andahuaylas ↔ Ayacucho ↔ Lima ↔ Huaraz",
          note: "10 viajes iniciales acumulados",
          count: 10,
          createdAt: "2026-11-21T12:00:00-05:00",
        },
        {
          id: "seed-2",
          who: "denis",
          route: "Huaraz ↔ Lima ↔ Ayacucho ↔ Andahuaylas",
          note: "4 viajes iniciales acumulados (avión + combi)",
          count: 4,
          createdAt: "2026-11-21T12:05:00-05:00",
        },
      ],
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

function getIdentity(req) {
  const raw = (req.headers.get("x-couple-pin") || "").trim().toUpperCase();
  return PINS[raw] || null;
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function sanitizeText(val, maxLen = 600) {
  return String(val ?? "").trim().slice(0, maxLen);
}

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }

  let store;
  try {
    store = getStore(STORE_NAME);
  } catch (err) {
    return jsonResponse({ error: "Blobs unavailable", detail: err.message }, 503);
  }

  let state = null;
  try {
    state = await store.get(STATE_KEY, { type: "json" });
  } catch {
    state = null;
  }

  if (!state || typeof state !== "object") {
    state = createDefaultState();
    try {
      await store.setJSON(STATE_KEY, state);
    } catch {
      // ignore seed write error on readonly preview
    }
  }

  const user = getIdentity(req);

  if (req.method === "GET") {
    const publicPayload = {
      updatedAt: state.updatedAt,
      hearts: state.hearts ?? 0,
      reunion: state.reunion ?? { date: "", city: "Andahuaylas", note: "" },
      pact: state.pact ?? createDefaultState().pact,
      flights: state.flights ?? createDefaultState().flights,
      goals: Array.isArray(state.goals) ? state.goals : createDefaultState().goals,
      destinations: Array.isArray(state.destinations) ? state.destinations : [],
      cooldown: state.cooldown ?? null,
      mailboxCount: Array.isArray(state.mailbox) ? state.mailbox.length : 0,
      openPeaceCount: Array.isArray(state.mailbox)
        ? state.mailbox.filter((m) => m.type === "peace" && m.status === "open").length
        : 0,
      authenticatedAs: user,
      mailbox: user ? state.mailbox || [] : null,
    };
    return jsonResponse(publicPayload);
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON" }, 400);
    }

    const action = body?.action;

    if (action === "verify_pin") {
      if (!user) return jsonResponse({ ok: false, error: "PIN incorrecto" }, 401);
      return jsonResponse({
        ok: true,
        user,
        mailbox: state.mailbox || [],
      });
    }

    if (action === "send_heart") {
      state.hearts = (state.hearts || 0) + 1;
      state.updatedAt = new Date().toISOString();
      await store.setJSON(STATE_KEY, state);
      return jsonResponse({ ok: true, hearts: state.hearts });
    }

    if (action === "pact_no_click") {
      state.pact = state.pact || createDefaultState().pact;
      state.pact.noClicks = (state.pact.noClicks || 0) + 1;
      state.updatedAt = new Date().toISOString();
      await store.setJSON(STATE_KEY, state);
      return jsonResponse({ ok: true, pact: state.pact });
    }

    // All other mutations require valid couple PIN (DRGP or KMPV)
    if (!user) {
      return jsonResponse({ error: "Identifícate con tu PIN personal (DRGP o KMPV)" }, 401);
    }

    const now = new Date().toISOString();

    switch (action) {
      case "sign_pact": {
        state.pact = state.pact || createDefaultState().pact;
        if (user.id === "kathy") {
          state.pact.kathySigned = true;
          state.pact.kathySignedAt = now;
        } else {
          state.pact.denisSigned = true;
          state.pact.denisSignedAt = now;
        }
        break;
      }

      case "add_flight": {
        const target = body.who === "kathy" || body.who === "denis" ? body.who : user.id;
        const delta = body.delta === -1 ? -1 : 1;
        state.flights = state.flights || { kathy: 10, denis: 4, history: [] };
        state.flights[target] = Math.max(0, (state.flights[target] || 0) + delta);
        if (delta > 0) {
          state.flights.history = state.flights.history || [];
          state.flights.history.unshift({
            id: `fl-${Date.now()}`,
            who: target,
            route: sanitizeText(body.route || "Lima ↔ Andahuaylas / Huaraz", 120),
            note: sanitizeText(body.note || `Registrado por ${user.name}`, 180),
            count: 1,
            createdAt: now,
          });
          state.flights.history = state.flights.history.slice(0, 40);
        }
        break;
      }

      case "toggle_goal": {
        const goalId = body.id;
        const order = ["pending", "in_progress", "done"];
        state.goals = (state.goals || []).map((g) => {
          if (g.id !== goalId) return g;
          const next = body.status && order.includes(body.status)
            ? body.status
            : order[(order.indexOf(g.status) + 1) % order.length];
          return { ...g, status: next, updatedBy: user.name, updatedAt: now };
        });
        break;
      }

      case "add_goal": {
        const title = sanitizeText(body.title, 140);
        if (!title) return jsonResponse({ error: "Escribe la meta" }, 400);
        state.goals = state.goals || [];
        state.goals.push({
          id: `g-${Date.now()}`,
          title,
          category: sanitizeText(body.category || "Amor", 40),
          status: "pending",
          createdBy: user.name,
          createdAt: now,
        });
        break;
      }

      case "add_destination": {
        const name = sanitizeText(body.name, 100);
        if (!name) return jsonResponse({ error: "Escribe el destino" }, 400);
        state.destinations = state.destinations || [];
        state.destinations.unshift({
          id: `d-${Date.now()}`,
          name,
          note: sanitizeText(body.note || "Por descubrir juntos", 240),
          proposedBy: user.name,
          visited: false,
          createdAt: now,
        });
        break;
      }

      case "toggle_destination": {
        const destId = body.id;
        state.destinations = (state.destinations || []).map((d) =>
          d.id === destId ? { ...d, visited: !d.visited, visitedAt: !d.visited ? now : null } : d
        );
        break;
      }

      case "delete_destination": {
        state.destinations = (state.destinations || []).filter((d) => d.id !== body.id);
        break;
      }

      case "set_reunion": {
        state.reunion = {
          date: sanitizeText(body.date, 30),
          city: sanitizeText(body.city || "Andahuaylas", 60),
          note: sanitizeText(body.note || "Nuestro próximo abrazo", 140),
          updatedBy: user.name,
        };
        break;
      }

      case "add_message": {
        const msgType = body.type === "peace" || body.type === "whiteflag" ? "peace" : "love";
        const newMsg = {
          id: `msg-${Date.now()}`,
          type: msgType,
          subtype: body.type === "whiteflag" ? "whiteflag" : msgType,
          authorId: user.id,
          authorName: user.name,
          tag: sanitizeText(body.tag || (msgType === "peace" ? "Puente de Paz" : "Carta de Amor"), 60),
          title: sanitizeText(body.title || "", 120),
          body: sanitizeText(body.body || "", 1500),
          feeling: sanitizeText(body.feeling || "", 80),
          hurt: sanitizeText(body.hurt || "", 500),
          need: sanitizeText(body.need || "", 400),
          myPart: sanitizeText(body.myPart || "", 400),
          createdAt: now,
          status: "open",
          replies: [],
        };
        if (!newMsg.body && !newMsg.hurt && !newMsg.title) {
          return jsonResponse({ error: "Escribe un mensaje" }, 400);
        }
        state.mailbox = state.mailbox || [];
        state.mailbox.unshift(newMsg);
        state.mailbox = state.mailbox.slice(0, 120);
        break;
      }

      case "resolve_peace": {
        const msgId = body.id;
        const replyText = sanitizeText(body.reply || "Te leí, te entiendo y elijo nuestra paz.", 400);
        const lesson = sanitizeText(body.lesson || "", 300);
        state.mailbox = (state.mailbox || []).map((m) => {
          if (m.id !== msgId) return m;
          const replies = Array.isArray(m.replies) ? [...m.replies] : [];
          replies.push({
            authorId: user.id,
            authorName: user.name,
            text: replyText,
            createdAt: now,
          });
          return {
            ...m,
            status: body.close !== false ? "resolved" : m.status,
            resolvedAt: body.close !== false ? now : m.resolvedAt,
            resolvedBy: body.close !== false ? user.name : m.resolvedBy,
            lesson: lesson || m.lesson || "",
            replies,
          };
        });
        break;
      }

      case "set_cooldown": {
        const minutes = Math.min(720, Math.max(10, Number(body.minutes) || 30));
        const until = new Date(Date.now() + minutes * 60 * 1000).toISOString();
        state.cooldown = {
          active: true,
          authorId: user.id,
          authorName: user.name,
          minutes,
          until,
          message: sanitizeText(
            body.message || "Necesito respirar un poquito para no herirte. Vuelvo contigo con calma. Te amo.",
            240
          ),
          createdAt: now,
        };
        break;
      }

      case "clear_cooldown": {
        state.cooldown = null;
        break;
      }

      default:
        return jsonResponse({ error: "Acción no reconocida" }, 400);
    }

    state.updatedAt = now;
    await store.setJSON(STATE_KEY, state);

    return jsonResponse({
      ok: true,
      state: {
        ...state,
        mailboxCount: (state.mailbox || []).length,
        openPeaceCount: (state.mailbox || []).filter((m) => m.type === "peace" && m.status === "open").length,
        authenticatedAs: user,
      },
    });
  }

  return jsonResponse({ error: "Method not allowed" }, 405);
};

export const config = {
  path: "/api/state",
};
