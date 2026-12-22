# Generador CV - Manos a la Obra

App web instalable (PWA) de la **Pastoral Universitaria de Mendoza** para armar un Currículum Vitae en 6 pasos, pensada para celulares y uso sin conexión, y exportarlo a PDF para compartir por WhatsApp.

## Comandos

```bash
npm install
npm run dev      # servidor local
npm run build    # chequeo TypeScript + build de producción en dist/
npm run preview  # previsualizar dist/
```

## Notas

- Todo se guarda localmente en `localStorage` del navegador (sin servidor ni base de datos).
- En dispositivos compartidos (por ejemplo, jornadas con voluntarios), usá **"Borrar todo y empezar un CV nuevo"** en el Paso 6 al terminar cada carga para no dejar DNI, teléfonos ni fotos en el equipo.
