# NLX Brand Enterprise

Sitio comercial en español para NLX Brand. La interfaz usa rutas con hash para mantener las páginas de servicio y la navegación compatibles con Cloudflare Workers y sus recursos estáticos.

## Desarrollo local

Sirve el repositorio con un servidor HTTP local:

```sh
python3 -m http.server 8000
```

Visita `http://localhost:8000`. Los formularios de consulta requieren el Worker y una base D1; un servidor estático no guarda solicitudes. Si la API o WhatsApp no están configurados, la interfaz informa el problema y ofrece las alternativas disponibles.

Ejecuta las pruebas del Worker con Node.js:

```sh
node --test tests/worker.test.mjs
```

## Configuración antes de desplegar

1. Revisa el nombre del Worker y los recursos estáticos permitidos en `wrangler.jsonc`; confirma que el dominio y el Worker de destino sean los correctos para el entorno de NLX Brand.
2. Crea una base D1 en la cuenta de Cloudflare. Configura en el Worker un binding D1 con el nombre **`DB`** y aplica `migrations/0001_create_consultas.sql` en esa base. Sin este binding, la API responde `503` de forma explícita y no afirma que la consulta se haya guardado.
3. Configura el número oficial de WhatsApp, incluido el código de país, en `whatsappNumber` dentro de `script/config.js`. El valor es público y no debe contener secretos. Si se deja vacío, el enlace queda deshabilitado y se muestra un aviso.
4. Revisa y edita las respuestas verificadas en `knowledgeBase` dentro de `script/config.js`. El asistente solo utiliza esa guía; no hay un proveedor de IA configurado.
5. Despliega el Worker y los recursos estáticos con Wrangler según el proceso de la cuenta. Verifica una consulta de prueba en D1 y el enlace de WhatsApp en el entorno de destino antes de publicar el sitio.

No hay credenciales, número de WhatsApp, base de datos, proveedor de IA ni configuración previa de despliegue incluidos en este repositorio. La base guarda solo nombre, contacto, servicio, respuestas necesarias, estado y un identificador de solicitud para evitar duplicados. No hay autenticación ni un panel interno configurados; por eso no se expone una vista administrativa de las consultas.

## Componentes principales

- `index.html`, `style/nlxbrand.css`: shell del sitio, navegación, diseño adaptable y accesible.
- `script/app.js`: rutas, páginas de servicio, diagnóstico, asistente de base de conocimiento y formularios.
- `script/config.js`: número de WhatsApp y contenido revisable del asistente.
- `worker.mjs`: endpoint `POST /api/consultas`, validación en servidor, deduplicación y almacenamiento D1.
- `migrations/0001_create_consultas.sql`: esquema de consultas y estados de seguimiento.
- `tests/worker.test.mjs`: pruebas del contrato y de la idempotencia de la API.
