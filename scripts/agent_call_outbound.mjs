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
const to = args[args.indexOf("--to") + 1] || "+34607869278";
const concello = args[args.indexOf("--concello") + 1] || "O Barco de Valdeorras";
const out = args[args.indexOf("--out") + 1] || "tmp/agent-call-outbound.json";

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
    // 1) Crear assistant con Groq como modelo/voz.
    const asstRes = await fetch("https://ai.vapi.ai/api/assistant", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        assistant: {
          name: `CHESS AI Agency - ${concello}`,
          model: { provider: "groq", model: env.GROQ_MODEL || "openai/gpt-oss-120b" },
          voice: { provider: "vapi", voiceId: env.VAPI_VOICE_ID || "Kore" },
          instructions: INSTRUCTIONS,
        },
      }),
    });
    const asst = await asstRes.json();
    result.assistant = { status: asstRes.status, ...asst };

    // 2) Crear llamada outbound al concello.
    const callRes = await fetch("https://ai.vapi.ai/api/call", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ assistantId: asst?.assistantId, customer: { number: to }, name: concello }),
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
