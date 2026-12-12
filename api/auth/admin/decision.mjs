import { handleAuthRequest } from '../../../server/authHandler.mjs';

export default async function handler(req, res) {
  await handleAuthRequest(req, res, 'admin/decision');
}
