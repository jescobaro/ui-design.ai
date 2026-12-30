# Añadir un diseño

[English](adding-a-design.md) · **Español** · [Volver al README](../README.es.md)

Los agentes de código pueden seguir estos mismos pasos con las skills `add-design` y `design-qa` de `.agents/skills/`.

## 1. Crear la carpeta

```bash
npm run new -- nordic-ledger "Nordic Ledger"
```

Esto crea `designs/nordic-ledger/` a partir de `templates/design/` y genera su `tokens.css`. Para una edición de una familia existente, crea la carpeta igual y luego copia en ella el `components.css` y el `demo.html` del diseño base.

Las carpetas que empiezan por `_` o `.` se ignoran, lo que viene bien para borradores.

## 2. Escribir `DESIGN.md`

1. Completa el front matter: nombre, descripción, paleta, colores para ambos modos, tipografía, radios, etc. Consulta las [claves del front matter](reference.es.md#front-matter-de-designmd).
2. Escribe las diez secciones numeradas. `designs/aurora-polar/DESIGN.md` es una referencia completa.
3. Mantén cada par de texto y fondo en WCAG AA (4.5:1) en ambos modos.
4. Añade `i18n.es.description` e `i18n.es.demo` para que la galería muestre el texto en español.

## 3. Mantener el CSS sincronizado

- Pon cada componente en `components.css` con un comentario de cabecera (título y línea de uso en HTML), usando solo tokens.
- Después de cambiar el front matter o `components.css`, ejecuta:

  ```bash
  npm run sync -- nordic-ledger
  ```

  Regenera `tokens.css` desde el front matter y copia el CSS en las secciones 7 y 10 de `DESIGN.md`. No edites esas secciones a mano.

## 4. Construir la demo

`demo.html` es una pantalla de producto real más un kit de UI, nunca con lorem ipsum. Debe:

- enlazar `tokens.css` y luego `components.css`;
- respetar `?theme=light|dark` y alternar `class="dark"` en `<html>`;
- mostrar el kit de UI cuando el hash de la URL sea `#kit`;
- funcionar a 390px de ancho sin desbordamiento horizontal;
- conservar el script de idioma de la plantilla y su botón ES/EN.

### El texto en español de la demo

El marcado y el JavaScript se escriben en inglés. El script de idioma los traduce en el navegador:

| Parte | Qué va en ella |
|---|---|
| `ES` | Texto exacto en inglés → español, una entrada por fragmento de texto |
| `ES_PATTERNS` | Expresiones regulares ancladas para textos construidos con variables, como `/^Pay (.+)$/` → `'Pagar $1'` |
| `translate="no"` | Marcas, personas y códigos que no deben cambiar |

No hagas que el JavaScript dependa del texto visible; lee atributos de datos o valores de las opciones. `npm run qa` lista el texto que le falta al diccionario; abre tú mismo los diálogos y avisos con `?lang=es`, porque solo aparecen tras un clic.

## 5. Validarlo

```bash
npm run check
npm run qa -- nordic-ledger
npm run shot -- nordic-ledger --width 390 --height 900
```

`check` valida archivos, contraste y sincronía. `qa` abre la demo en un Chrome o Edge sin interfaz, en ambos idiomas y temas, y reporta desbordamientos, traducciones faltantes, errores y fallos del contrato. `shot` guarda una captura para revisarla; `npm run contrast` mide el texto sobre vidrio o extras que `check` no ve.

Recarga la galería para ver el diseño nuevo. Para usar una captura como miniatura en lugar de la demo en vivo, añade `preview.png`, `preview.webp` o `preview.jpg` junto a `DESIGN.md`.
