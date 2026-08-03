import {
  buildSessionCookie,
  createSessionToken,
  noStoreHeaders,
  safeEqualText,
} from '../lib/auth.js';

async function readPassword(request) {
  const contentType = request.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    const body = await request.json().catch(() => ({}));
    return String(body?.password ?? '');
  }

  const form = await request.formData().catch(() => null);
  return String(form?.get('password') ?? '');
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return Response.json(
        { ok: false, message: 'Método no permitido.' },
        { status: 405, headers: noStoreHeaders({ Allow: 'POST' }) },
      );
    }

    const configuredPassword = process.env.ACCESS_PASSWORD;
    const secret = process.env.AUTH_SECRET;

    if (!configuredPassword || !secret) {
      console.error('Faltan ACCESS_PASSWORD o AUTH_SECRET en Vercel.');
      return Response.json(
        { ok: false, message: 'El acceso todavía no está configurado.' },
        { status: 503, headers: noStoreHeaders() },
      );
    }

    const password = await readPassword(request);

    if (!safeEqualText(password, configuredPassword)) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return Response.json(
        { ok: false, message: 'Contraseña incorrecta.' },
        { status: 401, headers: noStoreHeaders() },
      );
    }

    const token = createSessionToken(secret);
    return Response.json(
      { ok: true, redirect: '/cotizador' },
      {
        status: 200,
        headers: noStoreHeaders({
          'Set-Cookie': buildSessionCookie(request, token),
        }),
      },
    );
  },
};
