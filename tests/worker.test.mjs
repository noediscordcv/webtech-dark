import assert from "node:assert/strict";
import test from "node:test";
import worker from "../worker.mjs";

function createDatabase() {
  const records = new Map();
  return {
    records,
    prepare(query) {
      return {
        bind(...values) {
          return {
            async first() {
              return records.get(values[0]) || null;
            },
            async run() {
              if (query.startsWith("INSERT OR IGNORE")) {
                if (!records.has(values[0])) {
                  records.set(values[0], {
                    requestId: values[0],
                    service: values[1],
                    name: values[2],
                    contact: values[3],
                    details: JSON.parse(values[4]),
                    status: "Nueva"
                  });
                }
              }
              return { success: true };
            }
          };
        }
      };
    }
  };
}

function makeRequest(payload, options = {}) {
  return new Request("https://nlxbrand.example/api/consultas", {
    method: options.method || "POST",
    headers: options.headers || { "Content-Type": "application/json" },
    body: options.method === "GET" ? undefined : JSON.stringify(payload)
  });
}

const validPayload = {
  requestId: "7b2c4fa8-83be-44db-a63f-0c1a8bcf2810",
  service: "prestamos",
  name: "Ana Pérez",
  contact: "ana@example.com",
  details: { motive: "Quiero conocer los requisitos y las etapas." }
};

test("stores a validated consultation without exposing its contents in the response", async () => {
  const DB = createDatabase();
  const response = await worker.fetch(makeRequest(validPayload), { DB });

  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { ok: true, duplicate: false });
  assert.equal(DB.records.size, 1);
  assert.equal(DB.records.get(validPayload.requestId).status, "Nueva");
});

test("retries with the same request ID do not create duplicate consultations", async () => {
  const DB = createDatabase();
  const first = await worker.fetch(makeRequest(validPayload), { DB });
  const retry = await worker.fetch(makeRequest(validPayload), { DB });

  assert.equal(first.status, 201);
  assert.equal(retry.status, 200);
  assert.deepEqual(await retry.json(), { ok: true, duplicate: true });
  assert.equal(DB.records.size, 1);
});

test("rejects invalid service and service-specific answers on the server", async () => {
  const DB = createDatabase();
  const invalidService = await worker.fetch(makeRequest({ ...validPayload, service: "unknown" }), { DB });
  const invalidAnswers = await worker.fetch(makeRequest({
    ...validPayload,
    service: "paginas-web",
    details: { websiteType: "unknown", objective: "Crear presencia", features: "Formulario", deadline: "flexible" }
  }), { DB });

  assert.equal(invalidService.status, 400);
  assert.equal(invalidAnswers.status, 400);
  assert.equal(DB.records.size, 0);
});

test("reports the missing storage integration and rejects unsupported methods", async () => {
  const unavailable = await worker.fetch(makeRequest(validPayload), {});
  const wrongMethod = await worker.fetch(makeRequest({}, { method: "GET" }), {});

  assert.equal(unavailable.status, 503);
  assert.match((await unavailable.json()).error, /no está configurado/);
  assert.equal(wrongMethod.status, 405);
});
