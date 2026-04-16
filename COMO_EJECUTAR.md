# Cómo Ejecutar la Aplicación Web - Serie de Taylor para sin(x)

## Opción 1: Abrir directamente el archivo 

1. Ve a la carpeta del proyecto (donde está este archivo)

2. Haz **doble clic** en `index.html`

3. Se abrirá en tu navegador predeterminado

4. Listo, ya puedes usar la aplicación

---

## Opción 2: Con Servidor Python

Si la Opción 1 no funciona, usa un servidor local:

### En PowerShell:

```powershell
cd [ruta-de-la-carpeta-del-proyecto]
python -m http.server 8000
```

### Luego abre en el navegador:
```
http://localhost:8000
```

---

## Opción 3: Con Servidor Node.js

Si tienes Node.js instalado:

```bash
cd [ruta-de-la-carpeta-del-proyecto]
npx http-server
```