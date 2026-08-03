import { isAuthenticated, noStoreHeaders } from '../lib/auth.js';

export default {
  fetch(request) {
    return Response.json(
      { authenticated: isAuthenticated(request) },
      { status: 200, headers: noStoreHeaders() },
    );
  },
};
