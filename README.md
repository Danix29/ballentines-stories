<div align="center">

<img src="docs/hero-banner.png" alt="ballentines-stories — catálogo abierto de libro-juegos" width="100%" />

<br /><br />

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-D98C42?style=for-the-badge&labelColor=09080B)](LICENSE)
[![Ballentine's Tavern](https://img.shields.io/badge/Demo_app-Ballentine's_Tavern-F7E2C6?style=for-the-badge&labelColor=09080B)](https://danix29.github.io/ballentines-tavern/)
[![Historias](https://img.shields.io/badge/Historias-12-D98C42?style=for-the-badge&labelColor=09080B)](#historias)

<p>
  <img src="https://img.shields.io/badge/Packs_temáticos-3-8B5CF6?style=flat-square" alt="3 packs" />
  <img src="https://img.shields.io/badge/Formato-JSON_schema_v1-161616?style=flat-square&logo=json&logoColor=white" alt="JSON" />
  <img src="https://img.shields.io/badge/Idioma-Castellano-D98C42?style=flat-square" alt="Castellano" />
</p>

</div>

---

Catálogo de historias sin conexión para **[Ballentine's Tavern](https://github.com/Danix29/ballentines-tavern)**: libro-juegos interactivos en castellano listos para importar.

## 📲 Usarlo en la app

En **Historias → Biblioteca → Fuentes**, pega esta dirección:

```text
https://raw.githubusercontent.com/Danix29/ballentines-stories/main/catalog.json
```

Después podrás descargar historias sueltas o cualquiera de los **3 packs temáticos**:

| Pack | Temática |
|---|---|
| **Travesías y Fronteras** | Aventura, rutas, mar, frontera y supervivencia |
| **Sombras y Misterio** | Investigación, terror psicológico, intriga y engaño |
| **Mundos Lejanos** | Ciencia ficción, cyberpunk, fantasía y horrores abisales |

---

## 📚 Historias

| Título | Mundo | Etiquetas |
|---|---|---|
| [El corazón de ceniza](stories/el-corazon-de-ceniza.json) | `fantasia-oscura` | fantasía oscura, corte, sacrificio |
| [El farol que marca](stories/el-farol-que-marca.json) | `imperio-ceniza` | oriente, honor, conspiración |
| [El inquilino del número trece](stories/el-inquilino-del-numero-trece.json) | `misterio-victoriano` | investigación, londres, engaño |
| [El reflejo prestado](stories/el-reflejo-prestado.json) | `feria-espejos` | terror, feria, identidad |
| [El último vagón](stories/el-ultimo-vagon.json) | `frontera-hierro` | western, sobrenatural, tren |
| [La barrica número siete](stories/la-barrica-numero-siete.json) | `taberna-medieval` | taberna, intriga, humor negro |
| [La cápsula nueve](stories/la-capsula-nueve.json) | `sci-fi` | espacio, misterio, tripulación |
| [La carta del faro ciego](stories/la-carta-del-faro.json) | `archipielago-bruma` | mar, piratas, fantasmas |
| [La estrella que falta](stories/la-estrella-que-falta.json) | `dunas-obsidiana` | desierto, astronomía, ruinas |
| [La última semilla](stories/la-ultima-semilla.json) | `apocaliptico` | supervivencia, yermo, decisión |
| [Recuerdos de segunda mano](stories/recuerdos-de-segunda-mano.json) | `cyberpunk` | neón, memoria, atraco |
| [Turno de noche](stories/turno-de-noche.json) | `abismo-abisal` | horror, submarino, supervivencia |

> [!NOTE]
> Algunas historias contienen muerte, pérdida y terror con tono adulto.

---

## ✍️ Añadir una historia

1. Crea `stories/mi-historia.json` (minúsculas, números y guiones). El esquema completo está en el botón **Copiar prompt conversor** de la app.
2. Requisitos: `id` único, `settingId` válido, entre **14 y 18 nodos**, al menos **3 tiradas**, **2 o 3 finales** y créditos completos (`sourceUrl` y licencia).
3. Con ambos repositorios en la misma carpeta, valida y regenera el catálogo desde `ballentines-tavern`:

```bash
node scripts/stories-cli.mjs validate ../ballentines-stories/stories --min-nodes 14
node scripts/stories-cli.mjs build-catalog ../ballentines-stories/stories ../ballentines-stories/catalog.json --base-url https://raw.githubusercontent.com/Danix29/ballentines-stories/main/stories
node ../ballentines-stories/scripts/add-packs.mjs
```

4. Si quieres incluirla en un pack temático, añade su `id` en `packs.json` antes del último comando.
5. El catálogo va firmado con **ML-DSA-44** e incluye el SHA-256 de cada historia. Tras cualquier cambio, quien mantiene el repositorio lo firma como último paso; sin eso, la app rechaza el catálogo:

```bash
node scripts/sign-catalog.mjs ../ballentines-stories <clave-privada.seed>
node scripts/sign-catalog.mjs ../ballentines-stories --check
```

<details>
<summary>🧾 <b>Ejemplo mínimo de cabecera JSON</b></summary>
<br />

```json
{
  "schemaVersion": 1,
  "id": "mi-historia",
  "title": "Título de la historia",
  "summary": "Sinopsis breve.",
  "settingId": "taberna-medieval",
  "tags": ["intriga", "taberna"],
  "estimatedMinutes": 25,
  "language": "es",
  "credits": {
    "author": "Tu nombre",
    "license": "CC BY 4.0",
    "sourceName": "ballentines-stories (historia original)",
    "sourceUrl": "https://github.com/Danix29/ballentines-stories"
  }
}
```

</details>

---

## 📄 Licencia

Las historias se publican bajo **[CC BY 4.0](LICENSE)** ([resumen oficial](https://creativecommons.org/licenses/by/4.0/deed.es)). Atribución: *Equipo de Ballentine's Tavern*.
