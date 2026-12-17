# ballentines-stories

Catálogo de historias sin conexión para [Ballentine's Tavern](https://github.com/Danix29/ballentines-tavern): libro-juegos en castellano que también se pueden jugar con el Director IA.

## Usarlo en la app

En **Historias → Biblioteca → Fuentes**, pega esta dirección:

```
https://raw.githubusercontent.com/Danix29/ballentines-stories/main/catalog.json
```

Después podrás descargar historias sueltas o un pack entero: **Travesías y Fronteras**, **Sombras y Misterio** o **Mundos Lejanos**.

## Historias

| Título | Mundo | Etiquetas |
|---|---|---|
| [El corazón de ceniza](stories/el-corazon-de-ceniza.json) | fantasia-oscura | fantasía oscura, corte, sacrificio |
| [El farol que marca](stories/el-farol-que-marca.json) | imperio-ceniza | oriente, honor, conspiración |
| [El inquilino del número trece](stories/el-inquilino-del-numero-trece.json) | misterio-victoriano | investigación, londres, engaño |
| [El reflejo prestado](stories/el-reflejo-prestado.json) | feria-espejos | terror, feria, identidad |
| [El último vagón](stories/el-ultimo-vagon.json) | frontera-hierro | western, sobrenatural, tren |
| [La barrica número siete](stories/la-barrica-numero-siete.json) | taberna-medieval | taberna, intriga, humor negro |
| [La cápsula nueve](stories/la-capsula-nueve.json) | sci-fi | espacio, misterio, tripulación |
| [La carta del faro ciego](stories/la-carta-del-faro.json) | archipielago-bruma | mar, piratas, fantasmas |
| [La estrella que falta](stories/la-estrella-que-falta.json) | dunas-obsidiana | desierto, astronomía, ruinas |
| [La última semilla](stories/la-ultima-semilla.json) | apocaliptico | supervivencia, yermo, decisión |
| [Recuerdos de segunda mano](stories/recuerdos-de-segunda-mano.json) | cyberpunk | neón, memoria, atraco |
| [Turno de noche](stories/turno-de-noche.json) | abismo-abisal | horror, submarino, supervivencia |

Algunas contienen muerte, pérdida y terror, con tono adulto.

## Añadir una historia

1. Crea `stories/mi-historia.json` (nombre en minúsculas, números y guiones). El esquema está en el botón **Copiar prompt conversor** de la app, dentro de *Importar historia*.
2. Requisitos: `id` único, `settingId` de la app, entre 14 y 18 nodos, al menos 3 tiradas, 2 o 3 finales, créditos completos (`sourceUrl` y `attributionNote`) y una licencia que permita compartirla.
3. Desde una copia de `ballentines-tavern`, valida y regenera el catálogo (con ambos repositorios en la misma carpeta):

```
node scripts/stories-cli.mjs validate ../ballentines-stories/stories --min-nodes 14
node scripts/stories-cli.mjs build-catalog ../ballentines-stories/stories ../ballentines-stories/catalog.json --base-url https://raw.githubusercontent.com/Danix29/ballentines-stories/main/stories/
node ../ballentines-stories/scripts/add-packs.mjs
```

4. Si quieres incluirla en un pack temático, añade su `id` en `packs.json` antes del último comando.

## Licencia

Las historias se publican bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Atribución: Equipo de Ballentine's Tavern.
