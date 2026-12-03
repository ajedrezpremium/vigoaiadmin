// Agente IA telefonico: llamada saliente con conversacion breve (guion de 3 min).
//
//   node --experimental-strip-types scripts/agent_call_outbound.mjs --to +34607869278 --concello "O Barco de Valdeorras"
//
// Flujo:
//   1. Crear assistant con modelo Groq (openai/gpt-oss-120b) + voice.
//   2. Crear llamada outbound al numero del concello.
//   3. (En fase siguiente) transcripcion/resultado -> CRM/CSV.
//
// Proveedor: AGENT_PHONE_PROVIDER (vapi | twilio | realtime). Requiere claves del provider.

import { readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const arg = (name, fallback) => { const i = args.indexOf(`--${name}`); return i >= 0 && args[i + 1] ? args[i + 1] : fallback; };

function loadEnv(file = ".env.local") {
  const out = {};
  try {
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      out[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch { /* sin .env.local */ }
  return out;
}
const env = loadEnv();
const to = arg("to", "+34607869278");
const concello = arg("concello", "O Barco de Valdeorras");
const out = arg("out", "tmp/agent-call-outbound.json");
const assistantIdArg = arg("assistant-id", env.VAPI_ASSISTANT_ID || "");
const PROVIDER = env.AGENT_PHONE_PROVIDER || "vapi";

const INSTRUCTIONS = [
  `Eres el agente de CHESS AI AGENCY en una conversacion breve con el Concello de ${concello}.`,
  `Objetivo: demostracion de una IA para la administracion local. No vendas, guia.`,
  `Guion: 1) Apertura... 2) Si preguntan de que va... 3) Preguntas clave... 4) Cierre...`,
  `Prohibiciones: no decir que su web es antigua o que su asistente no resuelve; no nombrar su proveedor actual; no mencionar Vigo; no usar cifras de poblacion como argumento; no dar plazos cerrados antes de la demo.`,
].join("\n");

async function main() {
  const result = { to, concello, provider: PROVIDER, fecha: new Date().toISOString(), llamada: null, assistant: null };

  if (PROVIDER === "vapi") {
    const key = env.VAPI_API_KEY;
    if (!key) {
      result.error = "Falta VAPI_API_KEY para el provider vapi (agente AI phone).";
      return result;
    }
    let assistantId = assistantIdArg;
    if (assistantId) {
      result.assistant = { reused: true, assistantId };
    } else {
      const asstRes = await fetch("https://api.vapi.ai/assistant", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `CHESS AI Agency - ${concello}`,
          model: { provider: "groq", model: env.GROQ_MODEL || "openai/gpt-oss-120b", messages: [{ role: "system", content: INSTRUCTIONS }] },
          voice: { provider: "playht", voiceId: env.VAPI_VOICE_ID || "jennifer" },
          firstMessage: `Buenos días. Soy el agente de CHESS AI AGENCY. El lunes enviamos un correo a propósito de una demostración de inteligencia artificial para la administración local. ¿Con quién podría hablar del área de administración electrónica o de atención a la ciudadanía?`,
        }),
      });
      const asst = await asstRes.json();
      result.assistant = { status: asstRes.status, ...asst };
      assistantId = asst?.id || asst?.assistantId;
    }

    const callBody = { assistantId, customer: { number: to }, name: `Campaña ${concello}` };
    if (env.VAPI_PHONE_NUMBER_ID) callBody.phoneNumberId = env.VAPI_PHONE_NUMBER_ID;
    const callRes = await fetch("https://api.vapi.ai/call", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(callBody),
    });
    const call = await callRes.json();
    result.llamada = { status: callRes.status, ...call };
  }

  writeFileSync(out, JSON.stringify(result, null, 2), "utf8");
  return result;
}

const res = await main();
console.log(JSON.stringify(res, null, 2));
console.log(`\nPOC AI PHONE: provider=${PROVIDER} to=${to} concello=${concello}`);
