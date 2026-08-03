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

    const contractPath = path.join(process.cwd(), 'api', '_contract.pdf');
    const pdf = fs.readFileSync(contractPath);

    return new Response(pdf, {
      status: 200,
      headers: noStoreHeaders({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline; filename="contrato-profuturo.pdf"',
      }),
    });
  },
};
