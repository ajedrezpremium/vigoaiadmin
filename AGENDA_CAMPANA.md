# Agenda de campaña — 23/11/2026 a 15/01/2027

> **Hoy, lunes 23/11: el lote de 10 correos ya salió (10/10 `delivered`). No se envía nada más esta semana.**
> **Pausa aprobada del martes 24 al viernes 27/11.** Se reanuda el **lunes 30/11** con Galicia >20.000.
> Los **21 concellos pequeños de Pontevedra** que quedaban en los lotes del 24, 25 y 26/11 quedan **aparcados hasta enero**.

**Cómo se usa:** busca la fila de hoy y haz solo eso. Los envíos van a las 08:30; las llamadas, de 09:30 a 11:30 y de 13:00 a 14:00. Si un día se cae, se desplaza la secuencia entera: nunca se adelanta el lote siguiente.

**Vista compartida:** esta agenda está sincronizada con el CRM de CHESS AI AGENCY en la pestaña **Agenda** (`https://agency.ajedrezpremium.com/crm.html`). La fuente de verdad es `campaign/agenda.json`; cualquier cambio de fecha se hace ahí y se sube con `node scripts/crm-agenda-sync.mjs --commit`. Si se edita una fecha, se actualizan los dos sitios a la vez.

**Mantenimiento:** `node scripts/crm-agenda-sync.mjs --list` para ver lo pendiente, `--done <id>` para marcar hecho y `--move <id>=AAAA-MM-DD` para reprogramar (ambas sincronizan solas).

**Leyenda:** `[ ]` pendiente · `[x]` hecho · `[~]` desplazado · `—` descanso

---

## 1. La decisión en una tabla

| Qué | Antes | Ahora |
|---|---|---|
| Puente de noviembre | Envíos 24, 25 y 26/11 | **Pausa total 24–27/11** |
| 21 concellos pequeños de Pontevedra | 24, 25 y 26/11 | **Aparcados hasta enero de 2027** |
| Ourense, Santiago y Lugo | 27/11 | **30/11** |
| 10 municipios de A Coruña >20k | Fuera de campaña | **30/11 y 1/12** |
| Extensión 10–20k de Ourense | 2/12 | **2/12 (se mantiene)** |
| España >50.000 | Sin fecha | **Fase 1 (top 30): 9, 10 y 11/12** |

**Por qué se aparcan los pequeños:** en la semana del puente la atención municipal está en otra cosa y el cupo de 10 correos/día se necesita para las ciudades y para A Coruña. En enero se retoman sin haber quemado el contacto.

---

## 2. Semana del 23 al 29 de noviembre — pausa

| Día | Envíos | Llamadas | Notas | Hecho |
|---|---|---|---|---|
| **lun 23** | 10: lote C/D | **10 del lote 18/11** | Enviados 10/10 `delivered`. Las llamadas del lote 18/11 vencen hoy: si no se hicieron, se recuperan el 1/12. | [~] |
| mar 24 | — | — | **Pausa.** Lote aparcado. | — |
| mié 25 | — | — | **Pausa.** Lote aparcado. | — |
| jue 26 | — | — | **Pausa.** Lote aparcado. | — |
| vie 27 | — | — | **Pausa.** No se envía a las ciudades: pasan al 30/11. | — |
| sáb 28 | — | — | Descanso. | — |
| dom 29 | — | — | Descanso. | — |

**Durante la pausa sí se puede trabajar sin enviar:** revisar rebotes del 23/11, verificar los contactos de A Coruña y preparar la lista de España >50k. Nada de correos ni llamadas.

**Llamadas pendientes que la pausa desplaza** (hoja única: `LLAMADAS_PONTEVEDRA_PENDIENTES.md`):

| Lote | Correo | Llamada prevista | Nueva llamada | Concellos |
|---|---|---|---|---|
| 18/11 | 18/11 | 23/11 | **1/12** | Moaña, Nigrán, Sanxenxo, Tui, Poio, Mos, Gondomar, Tomiño, Cambados, Baiona |
| 19/11 | 19/11 | 24/11 | **2/12** | Bueu, O Grove, Vilanova, Salvaterra, A Guarda, Caldas, Salceda, Silleda, Soutomaior, O Rosal |
| 23/11 | 23/11 | 26/11 | **30/11** | Vilaboa, Valga, Cerdedo-Cotobade, Ponte Caldelas, Meaño, Ribadumia, Vila de Cruces, A Cañiza, A Illa de Arousa, Meis |

---

## 3. Semana del 30 de noviembre al 6 de diciembre — Galicia >20.000

| Día | Envíos | Llamadas | Notas | Hecho |
|---|---|---|---|---|
| **lun 30** | **10: 3 ciudades + 7 de A Coruña** | **10: lote del 23/11** | Ourense, Santiago, Lugo, A Coruña, Ferrol, Narón, Oleiros, Arteixo, Ames y Carballo. Enviar a las 08:30; llamar después. | [ ] |
| **mar 01** | **3: Culleredo, Ribeira y Cambre** | **10: lote del 18/11** | Si las llamadas del 18/11 no se hicieron el 23/11. | [ ] |
| **mié 02** | **4: extensión 10–20k** | **10: lote del 19/11** | O Carballiño, Verín, O Barco y Barbadás. Incluye Caldas. | [ ] |
| **jue 03** | — | **10: lote del 30/11** | Ciudades + A Coruña. Anexo A. | [ ] |
| **vie 04** | — | **3: Culleredo, Ribeira y Cambre** | Anexo B. | [ ] |
| sáb 05 | — | — | Descanso. | — |
| dom 06 | — | — | Descanso. | — |

**Regla de la semana:** el cupo de 10 correos/día se gasta primero en las ciudades y en A Coruña. La extensión de Ourense solo ocupa el hueco del miércoles (4/10). Los días 30/11, 1/12 y 2/12 son dobles (envío + llamadas): se envía antes de empezar a marcar.

---

## 4. Semana del 7 al 13 de diciembre — arranca España >50.000

| Día | Envíos | Llamadas | Notas | Hecho |
|---|---|---|---|---|
| lun 07 | — | — | **Puente.** Solo revisión de rebotes y preparación de los lotes de España. | — |
| mar 08 | — | — | **Fiesta nacional (Inmaculada).** No se envía ni se llama. | — |
| **mié 09** | **10: España fase 1, lote ES-1** | — | Top 30 sin Vigo ni A Coruña. Lote `2026-12-09.json`. **Hecho:** 3 ES-1 + 3 followup EXT = 6/10, todos `delivered`. | [x] |
| **jue 10** | **10: España fase 1, lote ES-2** | **4: extensión de Ourense** | La extensión se llama por la tarde. Anexo C. | [ ] |
| **vie 11** | **10: España fase 1, lote ES-3** | — | Cierra el top 30. | [ ] |
| sáb 12 | — | — | Descanso. | — |
| dom 13 | — | — | Descanso. | — |

**Por qué el 9 y no el 7:** el 8/12 es festivo nacional y el 7/12 funciona como puente en muchas administraciones. Empezar el miércoles evita que el primer correo caiga en una semana de cierre.

> **Aviso (24/11):** de los 30 del top, **solo 8 publican buzón de correo**; **15 van por formulario oficial** y **7 a teléfono primero** (Madrid, Santa Cruz, Terrassa, Almería, Barcelona, Valladolid y Gijón: solo ofrecen quejas o no tienen formulario). Los lotes de correo `2026-12-09/10/11.json` están creados y simulados (3 + 3 + 2). Los formularios se envían a mano con `PLANTILLA_FORMULARIO_ESPANA.md`; las 15 URLs están comprobadas (HTTP 200) y los 30 teléfonos verificados. Ver `CAMPANA_ESPANA_50K.md` §4 y §6.

---

## 5. Semana del 14 al 20 de diciembre — llamadas y segundos correos

| Día | Envíos | Llamadas | Notas | Hecho |
|---|---|---|---|---|
| **lun 14** | 10: 2º correo a las ciudades + A Coruña | **10: ES-1** | Correo a las 08:30; llamadas después. | [ ] |
| **mar 15** | 3: 2º correo a Culleredo, Ribeira y Cambre | **10: ES-2** | — | [ ] |
| **mié 16** | 10: 2º correo ES-1 | **10: ES-3** | El día 3 del lote ES-3 cae el 14/12; se desplaza al 16 para no juntar 20 llamadas. | [ ] |
| **jue 17** | 10: 2º correo ES-2 | — | Día solo de envío. | [ ] |
| **vie 18** | 10: 2º correo ES-3 | — | Día solo de envío. | [ ] |
| sáb 19 | — | — | Descanso. | — |
| dom 20 | — | — | Descanso. | — |

**Ojo:** el 14 y el 15 son días dobles (envío + 10 llamadas). El envío se hace antes de empezar a marcar; nunca se pospone al día siguiente.

---

## 6. Semana del 21 al 27 de diciembre — cierres de cortesía

| Día | Envíos | Llamadas | Notas | Hecho |
|---|---|---|---|---|
| **lun 21** | 10: cierre de cortesía a las ciudades + A Coruña | — | Último contacto del bloque G20. | [ ] |
| **mar 22** | 3 + 4: cierre G20-B y extensión | — | Culleredo, Ribeira, Cambre + O Carballiño, Verín, O Barco y Barbadás. | [ ] |
| **mié 23** | 10: cierre ES-1 | — | — | [ ] |
| jue 24 | — | — | Nochebuena. No se envía. | — |
| vie 25 | — | — | Navidad. No se envía. | — |
| sáb 26 | — | — | Descanso. | — |
| dom 27 | — | — | Descanso. | — |

---

## 7. Del 28 de diciembre al 15 de enero — cierre y enero

| Día | Envíos | Llamadas | Notas | Hecho |
|---|---|---|---|---|
| **lun 28** | 10: cierre ES-2 | — | El día 14 cae en Navidad; se desplaza al 28. | [ ] |
| **mar 29** | 10: cierre ES-3 | — | Último envío del año. | [ ] |
| mié 30 – vie 01 | — | — | Cierre de año. No se envía. | — |
| **lun 04** | — | — | Balance: respuestas, demos y rebotes. | [ ] |
| **lun 11** | 10: vuelta a los pequeños de Pontevedra | — | Solo si no hay demos pendientes de las ciudades. | [ ] |
| mar 12 | 10: pequeños de Pontevedra | — | — | [ ] |
| mié 13 | 1: último pequeño | — | Cierra los 21 aparcados. | [ ] |
| **jue 14** | — | 10: llamadas de los pequeños | — | [ ] |
| **vie 15** | — | 11: llamadas restantes | — | [ ] |

**Fase 2 de España >50.000:** no se lanza hasta tener balance de la fase 1. Si hay respuesta suficiente, el **lunes 11/01** se abre el tramo 31–60; si no, se prioriza el seguimiento de los 30 primeros.

---

## 8. Reglas que no cambian

1. **Máximo 10 correos al día** desde `leads@ajedrezpremium.com`, contando reenvíos y segundos correos.
2. **Un destinatario por concello** en el primer contacto. Nada de copias a informática.
3. **Responder solo desde** `chessagencyai@gmail.com`, con firma CHESS AI AGENCY.
4. **Sin precio ni piloto** en el primer contacto. Vigo es la excepción y va por su propio circuito.
5. **Vigo no se menciona** en la campaña municipal ni en la de España.
6. **Un rebote se corrige antes de llamar.** Si rebota el buzón, no tiene sentido gastar la llamada.
7. **La llamada manda:** si hay que elegir entre enviar y llamar, se llama.
8. **En diciembre no se envía** los festivos 8, 24 y 25; tampoco el 1 de enero.

---

## 9. Anexo A — Llamadas del jueves 03/12 (lote del 30/11)

| Concello | Teléfono | Buzón | Persona a buscar |
|---|---|---|---|
| Ourense | 988 38 81 95 · 988 38 81 00 | alcaldia@ourense.gal | Secretaría / Gabinete de Alcaldía |
| Santiago de Compostela | 981 542 300 | informacion@santiagodecompostela.gal | Servizo de Información → Administración Electrónica |
| Lugo | 982 297 133 · 982 297 100 | alcaldia@lugo.gal | Alcaldía / Gabinete |
| A Coruña | 981 184 200 | alcaldia@coruna.gal | Alcaldía / Gabinete |
| Ferrol | 981 944 000 | web@ferrol.es | Alcaldía / Gabinete |
| Narón | 981 337 700 | naron@naron.gal | Alcaldía |
| Oleiros | 981 610 000 | alcaldia@oleiros.org | Alcaldía |
| Arteixo | 981 659 000 | correo@arteixo.org | Alcaldía |
| Ames | 981 080 300 | atencioncidada@concellodeames.gal | Alcaldía / Atención Ciudadana |
| Carballo | 981 704 100 | infocarballo@carballo.gal | Alcaldía |

**Avisos:** Ourense usa `ourense.gal` (nunca `ourense.es`: TLS roto). Santiago solo publica `informacion@`; el correo habrá entrado por registro. En Lugo se evita el 010. En A Coruña y Ferrol el buzón es el que publica la FEGAMP: confirmar en la llamada que llegó a Alcaldía.

---

## 10. Anexo B — Llamadas del viernes 04/12 (lote del 1/12)

| Concello | Teléfono | Buzón | Alcalde/alcaldesa |
|---|---|---|---|
| Culleredo | 981 677 777 | info@culleredo.es | José Ramón Rioboo Castro |
| Ribeira | 981 835 417 | atencionciudadana@ribeira.gal | María Sampedro Fernández |
| Cambre | 981 613 187 | cambre@cambre.org | Diana Piñeiro Fernández |

**Aviso:** la web de Cambre tiene un problema de certificado TLS; los datos vienen de la FEGAMP. Ribeira devuelve 403 en la página de contacto desde fuera, pero el buzón de atención ciudadana está publicado en la web oficial.

---

## 11. Anexo C — Llamadas del jueves 10/12 (extensión 10–20k)

| Concello | Teléfono | Buzón | Alcalde/alcaldesa |
|---|---|---|---|
| O Carballiño | 988 530 007 | concello@carballino.gal | Francisco José Fumega Piñeiro (en funciones: José Castro Gil) |
| Verín | 988 410 000 | notificacions@verin.gal | Gerardo Seoane Fidalgo |
| O Barco de Valdeorras | 988 320 202 | alcaldebarco@concellodobarco.org | Aurentino Alonso Araujo |
| Barbadás | 988 360 000 | concello@barbadas.es | Xosé Carlos Valcárcel Doval |

---

## 12. Anexo D — Llamadas pendientes de Pontevedra (pausa)

Teléfonos y buzones: `CONTACTOS_PONTEVEDRA.csv`. Guion: `GUION_LLAMADA_CONCELLOS.md` y `LLAMADAS_PONTEVEDRA_PENDIENTES.md`.

### Lunes 30/11 — lote del 23/11 (correo del 23/11)

| Concello | Teléfono |
|---|---|
| Vilaboa | 986 708 215 |
| Valga | 986 559 456 |
| Cerdedo-Cotobade | 986 753 006 / 986 760 001 |
| Ponte Caldelas | 986 750 013 |
| Meaño | 986 747 102 |
| Ribadumia | 986 718 491 / 986 718 499 |
| Vila de Cruces | 986 582 095 / 986 582 017 |
| A Cañiza | 986 651 000 |
| A Illa de Arousa | 986 527 080 |
| Meis | 986 712 001 |

### Martes 01/12 — lote del 18/11 (correo del 18/11)

| Concello | Teléfono |
|---|---|
| Moaña | 986 310 100 |
| Nigrán | 986 365 000 |
| Sanxenxo | 986 720 075 |
| Tui | 986 603 625 |
| Poio | 986 770 001 |
| Mos | 986 331 200 |
| Gondomar | 986 360 125 |
| Tomiño | 986 622 001 |
| Cambados | 986 520 902 |
| Baiona | 986 385 050 |

### Miércoles 02/12 — lote del 19/11 (correo del 19/11)

| Concello | Teléfono |
|---|---|
| Bueu | 986 390 029 |
| O Grove | 986 730 975 |
| Vilanova de Arousa | 986 554 082 |
| Salvaterra de Miño | 986 658 126 |
| A Guarda | 986 610 000 |
| Caldas de Reis | 986 540 002 |
| Salceda de Caselas | 986 349 003 |
| Silleda | 986 580 000 |
| Soutomaior | 986 705 106 / 986 705 114 |
| O Rosal | 986 625 000 |

---

## 13. Dónde está cada cosa

- **Contactos y estado:** `CONTACTOS_PONTEVEDRA.csv` (61 concellos + Vigo), `CONTACTOS_GALICIA_20K.csv` (10 de A Coruña) y `CONTACTOS_CAMPANA_2.csv` (3 ciudades + 4 de extensión).
- **Guion de llamada:** `GUION_LLAMADA_CONCELLOS.md`.
- **Hojas de llamadas:** `LLAMADAS_PONTEVEDRA_PENDIENTES.md`, `LLAMADAS_2026-12-03.md`, `LLAMADAS_2026-12-04.md` y `LLAMADAS_2026-12-10.md`.
- **Lotes de envío:** `campaign/batches/`.
- **Campaña 2:** `CAMPANA_2_OURENSE_SANTIAGO_LUGO.md`.
- **Campaña de España:** `CAMPANA_ESPANA_50K.md`, `CONTACTOS_ESPANA_50K.csv` y `LLAMADAS_ESPANA_50K.md`.
- **Registro de envíos:** `CAMPANA_EJECUCION.md` §15.
- **CRM de CHESS AI AGENCY:** `scripts/crm-sync.mjs` (compartir campaña) y `scripts/crm-report.mjs` + `SEGUIMIENTO_GLOBAL_CRM.md` (seguimiento global).

---

**CHESS AI AGENCY** · 23/11/2026
