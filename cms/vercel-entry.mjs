// Vercel entry for the private "cms" service (see /vercel.json). It has no public route:
// only the website reaches it, through its CMS_SERVICE_URL binding, after the website's own
// origin, size and session checks. start.mjs remains the entry on your own server.
import {handle} from './server.mjs';
// Names only, never values. This host has no lasting disk, so files must go to the private bucket.
export function missingSettings(env = process.env) {
  const missing = [];
  if (!env.CMS_DATABASE_URL) missing.push('CMS_DATABASE_URL');
  if (!env.CMS_OBJECT_STORE_URL && !env.SUPABASE_URL) missing.push('SUPABASE_URL');
  if (!env.CMS_OBJECT_STORE_KEY && !env.SUPABASE_SERVICE_ROLE_KEY) missing.push('SUPABASE_SERVICE_ROLE_KEY');
  return missing;
}
export default {
  fetch(request) {
    const missing = missingSettings();
    if (missing.length) return Response.json({message: `The CMS is not fully set up on this host. Missing setting${missing.length > 1 ? 's' : ''}: ${missing.join(', ')}. Add ${missing.length > 1 ? 'them' : 'it'} in the hosting settings, then redeploy.`}, {status: 503});
    return handle(request);
  },
};
