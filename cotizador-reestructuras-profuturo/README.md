# Cotizador de reestructuras Profuturo

Proyecto listo para subir a GitHub y desplegar en Vercel. Incluye:

- Interfaz responsiva para computadora y celular.
- Datos del asesor y del cliente.
- Tasa nueva y plazo automáticos según la tasa actual.
- Oferta para conservar el descuento y recibir el máximo remanente.
- Oferta para reducir el descuento.
- Regla configurable: mínimo del portal o simulación sin remanente.
- Propuesta personalizada por monto a recibir o descuento deseado.
- Tabla de amortización sobre saldos insolutos, separando interés e IVA.
- Mensaje de WhatsApp directo al número del cliente.
- Cotización imprimible/guardable como PDF con marca de agua.
- Contrato protegido detrás de la sesión.
- Guardado automático en `localStorage`.
- Acceso con contraseña validada en el servidor; la contraseña no aparece en GitHub.

## Estructura

```text
/
├── index.html
├── logo-rect.png
├── favicon.png
├── package.json
├── vercel.json
├── api/
│   ├── _app.html
│   ├── _contract.pdf
│   ├── app.js
│   ├── contract.js
│   ├── login.js
│   ├── logout.js
│   ├── not-found.js
│   └── session.js
├── lib/
│   └── auth.js
```

## 1. Subir a GitHub

1. Crea un repositorio nuevo.
2. Sube el contenido de esta carpeta a la raíz del repositorio.
3. No agregues una contraseña a ningún archivo.

## 2. Conectar con Vercel

1. En Vercel selecciona **Add New → Project**.
2. Importa el repositorio de GitHub.
3. Deja el Framework Preset como **Other** si Vercel no lo detecta automáticamente.
4. No necesitas comando de compilación ni carpeta de salida.

## 3. Crear variables privadas

En Vercel abre:

```text
Project → Settings → Environment Variables
```

Crea estas variables para **Production**, **Preview** y, si usas `vercel dev`, **Development**:

```text
ACCESS_PASSWORD
AUTH_SECRET
```

- `ACCESS_PASSWORD`: contraseña que usarán los asesores.
- `AUTH_SECRET`: cadena aleatoria distinta de la contraseña, usada para firmar la cookie de sesión.

Puedes generar `AUTH_SECRET` con:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Después de crear o modificar las variables, realiza un nuevo despliegue.

## 4. Uso

- Abre la URL del proyecto.
- Ingresa la contraseña.
- La sesión dura 8 horas.
- Los datos del formulario se guardan en el navegador utilizado.
- **Nuevo cliente** borra la cotización pero conserva los datos del asesor.
- **Borrar todo** elimina también los datos del asesor.
- **Guardar cotización en PDF** abre el diálogo de impresión; selecciona “Guardar como PDF”.

## Nota de seguridad

La contraseña no se envía al navegador como parte del código. Se compara dentro de una Vercel Function contra `ACCESS_PASSWORD`, y la sesión se mantiene con una cookie `HttpOnly` firmada mediante `AUTH_SECRET`.

`localStorage` no cifra la información. Utiliza el cotizador únicamente en equipos autorizados y evita capturar identificadores o documentos sensibles que no sean necesarios para la cotización.
