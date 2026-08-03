import { buildExpiredCookie, noStoreHeaders } from '../lib/auth.js';

export default {
  fetch(request) {
    return new Response(null, {
      status: 303,
      headers: noStoreHeaders({
        Location: '/',
        'Set-Cookie': buildExpiredCookie(request),
      }),
    });
  },
};
