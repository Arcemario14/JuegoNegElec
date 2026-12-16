# Umbral · Laberinto 3D
Prototipo para ordenador y navegador móvil con WebGL 2. En celular se recomienda abrir la versión web en horizontal. Extrae el ZIP completo y abre JUGAR.html con Chrome o Edge actualizado. Si el navegador bloquea la apertura local, abre una terminal en la carpeta extraída, ejecuta "python -m http.server 8000" y visita http://localhost:8000/JUGAR.html. En Windows puedes sustituir python por py. Mantén la terminal abierta mientras juegas.

El punto blanco eres tú. Recoge los sellos celestes y busca la salida verde. Pulsa E junto al aro. Cada diez niveles hay un guardián obligatorio. Tras las cuatro victorias se abre la cámara 41. Para desbloquear la cuarta elección necesitas 200 victorias sobre enemigos. El modo infinito aparece tras el desenlace.

El navegador conserva una partida al entrar en cada nivel. Nueva aventura reemplaza la partida anterior. Usa siempre el mismo navegador y dirección. El guardado desde archivos locales depende del navegador.

Para desarrollo, entra en fuente y ejecuta npm ci, npm test, npm run dev. npm run build genera dist/index.html. Versiones exactas en package-lock.json. El documento GAME_DESIGN.md contiene la solicitud original y las funciones previstas. Consulta PROGRESS.md para ver lo implementado.
