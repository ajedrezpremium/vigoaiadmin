// POC: agente IA telefónico (conversación breve, guion de 3 minutos).
//
//   node --experimental-strip-types scripts/agent_poc.mjs --concello "O Barco de Valdeorras" --out tmp/agent-poc.json
//
// Objetivo: reproducir con Groq (LLM + TTS-ready) el guion de LLAMADAS_2026-12_03.md
// para una conversación breve, y emitir el transcript + resultado del agente.
// Sin --commit no escribe nada fuera del fichero de salida indicado.

import { readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const concello = args[args.indexOf("--concello") + 1] || "O Barco de Valdeorras";
const out = args[args.indexOf("--out") + 1] || "tmp/agent-poc.json";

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
const GROQ_KEY = env.GROQ_API_KEY;
const GROQ_MODEL = env.GROQ_MODEL || "openai/gpt-oss-120b";

const AGENT_NAME = "Agente CHESS AI AGENCY";

function systemPrompt(concelloName) {
  return [
    `Eres ${AGENT_NAME}, agente de llamada de CHESS AI AGENCY en una conversación breve con el Concello de ${concelloName}.`,
    `El objetivo es la demostración de una IA para la administración local. No vendas, guía.`,
    `Guion:`,
    `1) Apertura: "Buenos días. Soy [nombre], de CHESS AI AGENCY. El lunes enviamos un correo a propósito de una demostración de inteligencia artificial para la administración local. ¿Con quién podría hablar del área de administración electrónica o de atención a la ciudadanía?"`,
    `2) Si preguntan de qué va: "No venimos a sustituir nada. Trabajamos con la información pública del concello para que un asistente responda con fuentes oficiales y derive a una persona cuando no pueda resolver. La demostración se hace con vuestros propios contenidos, sin tocar sistemas ni datos personales."`,
    `3) Preguntas clave: (a) ¿Cuántas consultas por 010/registro ya están respondidas en la web?; (b) ¿Quién lleva administración electrónica y qué proveedor mantiene el asistente/buscador actual?; (c) Si hacemos una prueba con 3 tipos de consulta, ¿quién la autorizaría?`,
    `4) Cierre: "Le propongo 30 minutos, en persona o por videollamada, para enseñarles la demostración con información pública de ${concelloName} y que ellos decidan si merece la pena seguir. ¿Qué día de la semana que viene le encaja?"`,
    `5) Si piden precio: "La primera fase depende del alcance y del número de fuentes. Prefiero que vean la demostración antes de poner una cifra."`,
    `Prohibiciones: no decir que su web es antigua o que su asistente no resuelve; no nombrar su proveedor actual; no mencionar Vigo; no usar cifras de población como argumento; no dar plazos cerrados antes de la demo.`,
  ].join("\n");
}

async function ask(messages, temperature = 0.3, attempt = 0) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${GROQ_KEY}` },
    body: JSON.stringify({
      model: GROQ_MODEL,
      temperature,
      messages: [{ role: "system", content: messages.system }, ...messages.history],
    }),
  });
  if (res.status === 429 && attempt < 4) {
    const wait = 5 * (attempt + 1);
    process.stdout.write(`\nGroq rate limit, reintentando en ${wait}s...\n`);
    await new Promise((r) => setTimeout(r, wait * 1000));
    return ask(messages, temperature, attempt + 1);
  }
  if (!res.ok) throw new Error(`Groq error ${res.status}: ${await res.text()}`);
  const j = await res.json();
  return j.choices[0].message.content;
}

const conversation = [
  { role: "system", content: systemPrompt(concello) },
  { role: "assistant", content: "Buenos días. Soy el agente de CHESS AI AGENCY. El lunes enviamos un correo a propósito de una demostración de inteligencia artificial para la administración local. ¿Con quién podría hablar del área de administración electrónica o de atención a la ciudadanía?" },
];

const transcript = { concello, fecha: new Date().toISOString(), agente: AGENT_NAME, modelo: GROQ_MODEL, turnos: [...conversation] };

async function step(role, content, tag) {
  conversation.push({ role, content });
  transcript.turnos.push({ rol: role, contenido: content, paso: tag });
  const next = await ask({ system: systemPrompt(concello), history: conversation });
  if (next) conversation.push({ role: "assistant", content: next });
  transcript.turnos.push({ rol: "assistant(siguiente)", contenido: next, paso: tag + "-next" });
  return next;
}

const outPath = out;
const result = { concello, fecha: new Date().toISOString(), modelo: GROQ_MODEL, turnos: transcript.turnos };

console.log("=== POC AGENTE IA · CONVERSACIÓN BREVE ===");
console.log(`Concello: ${concello} · Modelo: ${GROQ_MODEL}`);

// Paso 1 — Apertura (agente)
let a = await step("assistant", conversation[1].content, "apertura");
result.apertura = a;

// Paso 2 — El concello (turno de usuario simulado por el contexto real / script) -> agente responde
// Para el POC usamos respuestas de ejemplo orientadas al guion.
const respuestas = [
  { tag: "post-apertura", rol: "user", contenido: "Buenos días. Sí, me interesa, pero quiero saber más antes de nada. Es para la administración local, ¿no?" },
];
for (const r of respuestas) {
  await step(r.rol, r.contenido, r.tag);
}

// Si el usuario mostró interés, avanzamos a las preguntas clave.
if (String(result.turnos.map((t) => t.contenido).join(" ")).toLowerCase().includes("interes")) {
  await step("assistant", "Perfecto, vamos con las tres preguntas clave.", "q1");
  await step("user", "Sí. Bueno, la primera: ¿cuántas consultas por el 010 o por registro ya están respondidas en la web?", "q1-user");
  await step("assistant", "Gracias. Y la segunda: ¿quién lleva hoy la administración electrónica y qué proveedor mantiene el asistente o buscador actual?", "q2");
  await step("user", "La segunda la responderé en la demo con los datos reales.", "q2-user");
  await step("assistant", "Y la tercera: si hacemos una prueba con tres tipos de consulta, ¿quién la autorizaría?", "q3");
  await step("user", "La persona que autorice será la alcaldía según el delegado.", "q3-user");
  await step("assistant", "Entendido. Le propongo 30 minutos, en persona o por videollamada, para enseñarles la demostración con información pública de este concello y que decidan si merece la pena seguir. ¿Qué día de la semana que viene le encaja?", "cierre");
}

writeFileSync(out, JSON.stringify(result, null, 2), "utf8");
console.log(`\nTranscript guardado en ${out}`);
console.log(`Turnos: ${result.turnos.length}`);
