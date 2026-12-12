import { handleAuthRequest } from '../../server/authHandler.mjs';

export default async function handler(req, res) {
  const rawAction = req.query?.action;
  const queryAction = Array.isArray(rawAction) ? rawAction.join('/') : String(rawAction || '');
  const pathAction = new URL(req.url || '/', 'http://localhost')
    .pathname.replace(/^\/api\/auth\/?/, '');
  const action = pathAction || queryAction;
  await handleAuthRequest(req, res, action);
}
