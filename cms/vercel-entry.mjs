// Vercel entry for the private "cms" service (see /vercel.json). It has no public route:
// only the website reaches it, through its CMS_SERVICE_URL binding, after the website's own
// origin, size and session checks. start.mjs remains the entry on your own server.
import {handle} from './server.mjs';
export default {
  fetch(request) {
    if (!process.env.CMS_DATABASE_URL) return Response.json({message: 'The CMS database is not configured on this host.'}, {status: 503});
    return handle(request);
  },
};
