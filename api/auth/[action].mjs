import { handleAuthRequest } from '../../server/authHandler.mjs';

export default async function handler(req, res) {
  const rawAction = req.query?.action;
  const action = Array.isArray(rawAction) ? rawAction.join('/') : String(rawAction || '');
  await handleAuthRequest(req, res, action);
}
