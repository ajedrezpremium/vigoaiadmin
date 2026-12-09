# Checklist formularios · España >50k (09–11/12/2026)

**Regla:** formulario oficial de contacto/información/alcaldía. **Nunca** quejas/reclamaciones/incidencias. Un formulario por municipio. Anotar `canal=formulario`, `toque=1`, `data_contacto`, URL usada en `CONTACTOS_ESPANA_50K.csv`.

**Mensaje:** usar plantilla estándar o corta de `PLANTILLA_FORMULARIO_ESPANA.md`. Firma: Roberto Páramos · CHESS AI AGENCY · 607 869 278 · chessagencyai@gmail.com. Enlace: https://ia-administracion-local.vercel.app/campana

---

## Mar 09/12 — ES-1 (5 formularios) + 3 correos ya preparados

Correos (Resend, confirmar antes): Zaragoza, Málaga, Palma — `campaign/batches/2026-12-09.json` (`--kind first --commit`).

| Hecho | Municipio | URL formulario | Tipo | Nota |
|---|---|---|---|---|
| [x] | Valencia | https://www.valencia.es/cas/atencion-ciudadana/consultas-y-solicitudes-de-informacion | Consultas y solicitudes de información | ✅ enviado 09/12 |
| [ ] | Sevilla | https://www.sevilla.org/ayuntamiento/el-ayuntamiento/el-alcalde/contacte-con-el-alcalde | Contacte con el alcalde | ⏳ rellenado: falta DNI/NIE, dirección, CP y reCAPTCHA |
| [ ] | Murcia | https://web.murcia.es/informacion/solicitud-de-informacion-en-linea | Solicitud de información | ⏳ rellenado: falta captcha de imagen (URL original /contacta redirige a directorio) |
| [ ] | Las Palmas de GC | https://www.laspalmasgc.es/es/otras-secciones/contacto/buzon-alcaldia/ | Buzón de alcaldía | ⏳ rellenado: falta reCAPTCHA |
| [x] | Alicante | https://www.alicante.es/es/formularios/formulario-avisos-incidencias-y-solicitud-informacion | Solicitud de información | ✅ enviado 09/12 |

**Teléfono primero ES-1 (congelado):** Madrid, Barcelona.

---

## Mié 10/12 — ES-2 (4 formularios) + 3 correos ya preparados

Correos (Resend, confirmar antes): Córdoba, L'Hospitalet, Vitoria — `campaign/batches/2026-12-10.json` (`--kind first --commit`).

| Hecho | Municipio | URL formulario | Tipo | Nota |
|---|---|---|---|---|
| [ ] | Bilbao | https://www.bilbao.eus/cs/Satellite?c=Page&cid=3009011008&language=es&pageid=3009011008&pagename=Bilbaonet%2FPage%2FBIO_formulario | Tu Ayuntamiento te escucha | |
| [ ] | Elche | https://www.elche.es/oficina-municipal-de-atencion-ciudadana-omac/buzon-de-la-ciudadania/ | Buzón de la ciudadanía | |
| [ ] | Granada | https://sede.granada.org/sta/CarpetaPublic/doEvent?APP_CODE=STA&PAGE_CODE=CONTACTO | Contacto (sede) | |
| [ ] | Badalona | https://seu.badalona.cat/sta/CarpetaPublic/doEvent?APP_CODE=STA&PAGE_CODE=CONTACTO | Contacto (sede) | |

**Teléfono primero ES-2 (congelado):** Valladolid, Gijón, Terrassa.

---

## Jue 11/12 — ES-3 (6 formularios) + 2 correos ya preparados

Correos (Resend, confirmar antes): Oviedo, Pamplona — `campaign/batches/2026-12-11.json` (`--kind first --commit`).

| Hecho | Municipio | URL formulario | Tipo | Nota |
|---|---|---|---|---|
| [ ] | Sabadell | https://web.sabadell.cat/contacte | Contacto | |
| [ ] | Cartagena | https://www.cartagena.es/contacto.asp | Contacto | |
| [ ] | Móstoles | https://www.mostoles.es/es/ayuntamiento/alcaldia/contacta-alcalde | Contacta con el alcalde | |
| [ ] | Jerez de la Frontera | https://www.jerez.es/contactar-con-la-alcaldesa | Contactar con la alcaldesa | |
| [ ] | Alcalá de Henares | https://www.ayto-alcaladehenares.es/contacto/ | Contacto | |
| [ ] | Leganés | https://www.leganes.org/w/areas-municipales-consultas-web-formularios | Consultas web · formularios | |

**Teléfono primero ES-3 (congelado):** Santa Cruz de Tenerife, Almería.

---

## Tras cada envío manual

- Actualizar `CONTACTOS_ESPANA_50K.csv`: `data_contacto`, `toque=1`, `canal=formulario`, `seguinte_paso="Esperar respuesta / toque 2 día 3 (congelado)"`.
- Registrar en `CAMPANA_EJECUCION.md` sección España.
- No adjuntar nada; no mencionar Vigo, piloto, precio ni nombre de producto.
