# Agente IA telefónico — conversación breve (guion de 3 minutos)

**Estado:** estudio / documentado. Sin implementación todavía.

## Objeto

Ejecutar, de forma automatizada, la **conversación breve de toque de llamada** descrita en `LLAMADAS_2026-12_03.md` (guion de 3 minutos) y derivar el resultado al CRM.

## Guion resumido (fuente del prompt del agente)

1. Apertura: «Buenos días. Soy [nombre], de CHESS AI AGENCY. El lunes enviamos un correo a propósito de una demostración de inteligencia artificial para la administración local. ¿Con quién podría hablar del área de administración electrónica o de atención a la ciudadanía?»
2. Si preguntan de qué va: «No venimos a sustituir nada. Trabajamos con la información pública del concello para que un asistente responda con fuentes oficiales y derive a una persona cuando no pueda resolver. La demostración se hace con vuestros propios contenidos, sin tocar sistemas ni datos personales.»
3. Tres preguntas: (1) ¿Cuántas consultas por 010/registro ya están respondidas en la web?; (2) ¿Quién lleva administración electrónica y qué proveedor mantiene el asistente/buscador actual?; (3) Si hacemos una prueba con 3 tipos de consulta, ¿quién la autorizaría?
4. Cierre: «Le propongo 30 minutos, en persona o por videollamada, para enseñarles la demostración con información pública de [concello] y que ellos decidan si merece la pena seguir. ¿Qué día de la semana que viene le encaja?»
5. Si piden precio: «La primera fase depende del alcance y del número de fuentes. Prefiero que vean la demostración antes de poner una cifra.»
6. Prohibiciones: no decir que su web es antigua / que su asistente no resuelve; no nombrar su proveedor actual; no mencionar Vigo; no usar cifras de población como argumento; no dar plazos cerrados antes de la demo.

## Arquitectura prevista

- **LLM (conversación):** Groq (`GROQ_MODEL=openai/gpt-oss-120b`) o OpenRouter (ya usado para el chat). Ya configurado.
- **Voz (TTS + STT):** Groq (speech-to-speech / whisper-tts, whisper para STT) — ya con `GROQ_API_KEY`.
- **Telefonía:** proveedor con capacidad de voz IA (Twilio, Vonage, Vapi, o OpenAI Realtime). Coste real por minuto (no incluido en el demo).
- **Orquestación:** función que recibe `{concello, contexto, guion}` → ejecuta bucle voz→LLM→TTS/STT → cierre → hang up/log.

## Canales

- **Voz telefónica:** llamada saliente → agente ejecuta guion → finaliza.
- **WhatsApp / Telegram:** vía mensajes (Twilio WhatsApp, Telegram Bot API) o voz si el proveedor lo permite.

## Coste: ¿sin coste?

- **POC sin coste aparente:** sí, viable con lo ya disponible — Groq (STT/TTS/LLM) con su free tier + OpenRouter (free models) para la capa IA; la única partida real de gasto es el **proveedor de telefonía** (minuto por llamada). Para un POC de conversación breve, el coste de minutos puede quedar en 0 con límites de uso.
- **Límites a vigilar:** cuota de Groq/OpenRouter, y el proveedor telefónico.

## Próximos pasos

1. Montar POC con 1 concello del lote (p. ej. O Barco de Valdeorras, último enviado hoy).
2. Validar el guion con la conversación real vs. objetivo de conversión.
3. Conectar el resultado (transcripción, duración, decisión) al CRM/CSV.

**CHESS AI AGENCY** · 03/12/2026
