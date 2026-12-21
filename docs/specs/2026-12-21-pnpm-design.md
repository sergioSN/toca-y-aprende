# Toca y aprende con pnpm

## Problema

La guía de desarrollo presupone npm para ejecutar pruebas nativas de Node.

## Alcance y diseño

Mantener la navegación guiada, los recursos relativos y el uso local de Chromium.
Fijar `pnpm@10.34.10` en `package.json` y versionar un único bloqueo por manifiesto.
Registrar una instalación vacía y mantener node --test como ejecutor. El cambio se limita a las herramientas de desarrollo y compilación.

## Casos límite y alternativas

Una instalación con bloqueo congelado debe rechazar dependencias sin registrar.
Descartamos mantener dos bloqueos porque podrían resolver versiones distintas.
Un manifiesto vacío también debe declarar el gestor aunque el instalador no exija un bloqueo.

## Decisiones pendientes

Ninguna de producto. El responsable del repositorio decide la publicación por separado.

## Aceptación

- A1 · Verificar la versión fijada y ejecutar `pnpm install --frozen-lockfile` en `.` sin modificar el bloqueo.
- A2 · Comparar con la base mediante pnpm test, comprobaciones de sintaxis y node tests/browser.mjs URL bajo una subruta.
- H1 · Comprobar el inicio y la vuelta a la pantalla principal sin conexión ni datos personales.
