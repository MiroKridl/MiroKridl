// AUTH_AND_VALIDATE — n8n Code node (JavaScript)
// Reads the Authorization header, compares against PROD_ALERT_TOKEN,
// and returns a deterministic { ok: boolean, statusCode, body, incident_in } envelope.

const item = items[0].json;

const hdrs = item.headers || {};
const authRaw = (hdrs.authorization || hdrs.Authorization || "").trim();
const token = authRaw.startsWith("Bearer ")
  ? authRaw.slice(7).trim()
  : authRaw;

const expected = (process.env.PROD_ALERT_TOKEN || "").trim();

const isValid = Boolean(expected) && Boolean(token) && token === expected;

if (isValid) {
  return [
    {
      json: {
        ok: true,
        statusCode: 200,
        body: {},
        incident_in: item.body || null,
      },
    },
  ];
}

return [
  {
    json: {
      ok: false,
      statusCode: 401,
      body: {
        ok: false,
        error: "UNAUTHORIZED",
        message: "Invalid or missing token.",
      },
      incident_in: null,
    },
  },
];
