import fs from 'node:fs';
import path from 'node:path';
import { isAuthenticated, noStoreHeaders } from '../lib/auth.js';

export default {
  fetch(request) {
    if (!isAuthenticated(request)) {
      return new Response(null, {
        status: 303,
        headers: noStoreHeaders({ Location: '/?sesion=expirada' }),
      });
    }

    const templatePath = path.join(process.cwd(), 'api', '_app.html');
    const html = fs.readFileSync(templatePath, 'utf8');

    return new Response(html, {
      status: 200,
      headers: noStoreHeaders({
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Security-Policy': [
          "default-src 'self'",
          "img-src 'self' data:",
          "style-src 'self' 'unsafe-inline'",
          "script-src 'self' 'unsafe-inline'",
          "connect-src 'self'",
          "frame-ancestors 'none'",
          "base-uri 'self'",
          "form-action 'self' https://wa.me https://api.whatsapp.com",
        ].join('; '),
      }),
    });
  },
};
