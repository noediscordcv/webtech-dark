const SERVICES = new Set(["prestamos", "crece-negocios", "paginas-web", "otros-servicios"]);
const ENUMS = {
  presence: new Set(["none", "basic", "active"]),
  salesChannel: new Set(["none", "social", "web", "mixed"]),
  leadCapture: new Set(["none", "referrals", "digital", "mixed"]),
  websiteType: new Set(["landing", "corporate", "catalog", "store"]),
  deadline: new Set(["flexible", "month", "quarter", "specific"])
};

function jsonResponse(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function boundedText(value, min, max) {
  return typeof value === "string" && value.trim().length >= min && value.trim().length <= max
    ? value.trim()
    : null;
}

function validateDetails(service, details) {
  if (!details || typeof details !== "object" || Array.isArray(details)) return null;
  if (service === "prestamos") {
    const motive = boundedText(details.motive, 3, 1200);
    return motive ? { motive } : null;
  }
  if (service === "crece-negocios") {
    const keys = ["presence", "salesChannel", "leadCapture"];
    if (keys.some((key) => !ENUMS[key].has(details[key]))) return null;
    return Object.fromEntries(keys.map((key) => [key, details[key]]));
  }
  if (service === "paginas-web") {
    const websiteType = details.websiteType;
    const deadline = details.deadline;
    const objective = boundedText(details.objective, 3, 1200);
    const features = boundedText(details.features, 3, 1200);
    if (!ENUMS.websiteType.has(websiteType) || !ENUMS.deadline.has(deadline) || !objective || !features) return null;
    return { websiteType, objective, features, deadline };
  }
  const projectDescription = boundedText(details.projectDescription, 3, 1200);
  const expectedOutcome = boundedText(details.expectedOutcome, 3, 1200);
  return projectDescription && expectedOutcome ? { projectDescription, expectedOutcome } : null;
}

async function submitInquiry(request, env) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Método no permitido." }, 405);
  }
  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ error: "El formato de la solicitud debe ser JSON." }, 415);
  }
  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > 16_384) {
    return jsonResponse({ error: "La solicitud supera el tamaño permitido." }, 413);
  }

  let payload;
  try {
    const text = await request.text();
    if (text.length > 16_384) return jsonResponse({ error: "La solicitud supera el tamaño permitido." }, 413);
    payload = JSON.parse(text);
  } catch {
    return jsonResponse({ error: "No pudimos leer la solicitud. Revisa los datos e inténtalo de nuevo." }, 400);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonResponse({ error: "La solicitud no tiene el formato esperado." }, 400);
  }

  const requestId = boundedText(payload.requestId, 16, 80);
  const name = boundedText(payload.name, 2, 100);
  const contact = boundedText(payload.contact, 5, 120);
  const service = payload.service;
  if (!requestId || !/^[a-zA-Z0-9-]+$/.test(requestId)) {
    return jsonResponse({ error: "No pudimos validar la solicitud. Recarga el formulario e inténtalo de nuevo." }, 400);
  }
  if (!name || !contact || !/[A-Za-z0-9]/.test(contact)) {
    return jsonResponse({ error: "Completa un nombre y un medio de contacto válido." }, 400);
  }
  const digits = contact.replace(/\D/g, "").length;
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  if (!email && digits < 7) {
    return jsonResponse({ error: "Escribe un correo válido o un teléfono con al menos 7 dígitos." }, 400);
  }
  if (!SERVICES.has(service)) {
    return jsonResponse({ error: "Selecciona un servicio válido." }, 400);
  }
  const details = validateDetails(service, payload.details);
  if (!details) {
    return jsonResponse({ error: "Revisa las respuestas obligatorias del formulario e inténtalo de nuevo." }, 400);
  }
  if (!env.DB) {
    return jsonResponse({ error: "El almacenamiento de consultas aún no está configurado. Puedes continuar preparando un mensaje para WhatsApp." }, 503);
  }

  try {
    const existing = await env.DB.prepare("SELECT request_id FROM consultas WHERE request_id = ?1")
      .bind(requestId).first();
    if (existing) return jsonResponse({ ok: true, duplicate: true }, 200);
    await env.DB.prepare(
      "INSERT OR IGNORE INTO consultas (request_id, servicio, nombre, contacto, detalles_json, estado, creado_en) VALUES (?1, ?2, ?3, ?4, ?5, 'Nueva', datetime('now'))"
    ).bind(requestId, service, name, contact, JSON.stringify(details)).run();
    const saved = await env.DB.prepare("SELECT request_id FROM consultas WHERE request_id = ?1")
      .bind(requestId).first();
    if (!saved) throw new Error("D1 did not persist the consultation.");
    return jsonResponse({ ok: true, duplicate: false }, 201);
  } catch (error) {
    console.error("Consultation storage failed:", error instanceof Error ? error.message : "unknown database error");
    return jsonResponse({ error: "No pudimos guardar tu consulta en este momento. Inténtalo de nuevo más tarde." }, 503);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/consultas") return submitInquiry(request, env);
    if (url.pathname.startsWith("/api/")) return jsonResponse({ error: "Ruta de API no encontrada." }, 404);
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Contenido estático sin configurar.", { status: 503 });
  }
};
