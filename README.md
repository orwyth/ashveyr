# Ashveyr

Reescritura privada en TypeScript, sin paso de build (`tsx` como loader directo).
No es una rama de Aethero: es un proyecto nuevo, de uso personal.

Plan completo (nombre, decisiones, estructura, hoja de ruta por fases):
https://claude.ai/artifact/DZmq1THwDH1wtyzmSUBxBL

## Estado

Esqueleto de la fase 1 ("Núcleo"): bus de eventos tipado, loader de plugins,
una DB v1 mínima (JSON en disco, sin sharding) y un plugin de ejemplo (`ping`).
Falta conectar `baileys-ipc-rewrite` de verdad (ver `src/ipc/index.ts`) — eso
se prueba desde Termux, donde se puede escanear/vincular el dispositivo.

## Uso

```sh
npm install
npm start          # corre src/index.ts directo con tsx, sin compilar
npm run typecheck   # tsc --noEmit, como chequeo de tipos
```

## Estructura

```text
src/
├── core/     # bus de eventos, loader de plugins, tipos (Plugin, PluginContext)
├── plugins/  # un archivo *.plugin.ts por plugin
├── db/       # motor de almacenamiento (v1: JSON simple; v2 en la fase 3 del plan)
└── ipc/      # integración con baileys-ipc-rewrite
```
