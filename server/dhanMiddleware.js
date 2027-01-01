import fs from 'node:fs';
import path from 'node:path';

/**
 * Loads DHAN_API_KEY & DHAN_API_SECRET from .env.local or process.env
 * so secrets stay strictly server-side and never leak to browser bundles.
 */
function loadDhanCreds() {
  let apiKey = process.env.DHAN_API_KEY || '';
  let apiSecret = process.env.DHAN_API_SECRET || '';

  const envPath = path.resolve(process.cwd(), '.env.local');
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf-8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim();
      if (k === 'DHAN_API_KEY' && v) apiKey = v;
      if (k === 'DHAN_API_SECRET' && v) apiSecret = v;
    }
  }
  return { apiKey, apiSecret };
}

// In-memory active Dhan session (24h accessToken obtained after OAuth consent)
let dhanSession = {
  accessToken: '',
  dhanClientId: '',
  dhanClientName: '',
  expiryTime: '',
};

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
    });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
  });
}

async function fetchDhanV2(endpoint, accessToken) {
  const headers = {
    'access-token': accessToken,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  const r = await fetch(`https://api.dhan.co/v2${endpoint}`, { headers });
  const text = await r.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  return { ok: r.ok, status: r.status, data: json };
}

/**
 * Vite server middleware plugin exposing /api/dhan/* routes.
 */
export function dhanApiPlugin() {
  return {
    name: 'lorven-dhan-api-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/dhan')) return next();

        const { apiKey, apiSecret } = loadDhanCreds();
        const urlPath = req.url.split('?')[0];

        try {
          // 1. Check integration & session status
          if (urlPath === '/api/dhan/status' && req.method === 'GET') {
            return sendJson(res, 200, {
              configured: Boolean(apiKey && apiSecret),
              maskedApiKey: apiKey ? `${apiKey.slice(0, 4)}****` : '',
              connected: Boolean(dhanSession.accessToken),
              dhanClientId: dhanSession.dhanClientId
                ? `******${dhanSession.dhanClientId.slice(-4)}`
                : '',
              dhanClientName: dhanSession.dhanClientName,
              expiryTime: dhanSession.expiryTime,
            });
          }

          // 2. Step 1 of Dhan OAuth: Generate Consent
          if (urlPath === '/api/dhan/generate-consent' && req.method === 'POST') {
            if (!apiKey || !apiSecret) {
              return sendJson(res, 400, {
                error: 'DHAN_API_KEY and DHAN_API_SECRET are not configured in .env.local',
              });
            }
            const { clientId } = await readBody(req);
            if (!clientId || !String(clientId).trim()) {
              return sendJson(res, 400, { error: 'Dhan Client ID is required.' });
            }

            const resp = await fetch(
              `https://auth.dhan.co/app/generate-consent?client_id=${encodeURIComponent(
                String(clientId).trim()
              )}`,
              {
                method: 'POST',
                headers: {
                  app_id: apiKey,
                  app_secret: apiSecret,
                  Accept: 'application/json',
                },
              }
            );
            const data = await resp.json().catch(() => ({}));
            if (!resp.ok || !data.consentAppId) {
              return sendJson(res, resp.status || 400, {
                error: data.errorMessage || data.message || 'Failed to generate Dhan consent.',
                details: data,
              });
            }

            return sendJson(res, 200, {
              consentAppId: data.consentAppId,
              consentAppStatus: data.consentAppStatus,
              loginUrl: `https://auth.dhan.co/login/consentApp-login?consentAppId=${encodeURIComponent(
                data.consentAppId
              )}`,
            });
          }

          // 3. Step 3 of Dhan OAuth: Consume Consent (exchange tokenId -> 24h accessToken)
          if (urlPath === '/api/dhan/consume-consent' && req.method === 'POST') {
            if (!apiKey || !apiSecret) {
              return sendJson(res, 400, {
                error: 'DHAN_API_KEY and DHAN_API_SECRET are not configured in .env.local',
              });
            }
            const { tokenId } = await readBody(req);
            if (!tokenId || !String(tokenId).trim()) {
              return sendJson(res, 400, { error: 'tokenId from Dhan redirect URL is required.' });
            }

            const resp = await fetch(
              `https://auth.dhan.co/app/consumeApp-consent?tokenId=${encodeURIComponent(
                String(tokenId).trim()
              )}`,
              {
                method: 'POST',
                headers: {
                  app_id: apiKey,
                  app_secret: apiSecret,
                  Accept: 'application/json',
                },
              }
            );
            const data = await resp.json().catch(() => ({}));
            if (!resp.ok || !data.accessToken) {
              return sendJson(res, resp.status || 400, {
                error: data.errorMessage || data.message || 'Failed to consume Dhan consent.',
                details: data,
              });
            }

            dhanSession = {
              accessToken: data.accessToken,
              dhanClientId: data.dhanClientId || '',
              dhanClientName: data.dhanClientName || '',
              expiryTime: data.expiryTime || '',
            };

            return sendJson(res, 200, {
              connected: true,
              dhanClientId: dhanSession.dhanClientId
                ? `******${dhanSession.dhanClientId.slice(-4)}`
                : '',
              dhanClientName: dhanSession.dhanClientName,
              expiryTime: dhanSession.expiryTime,
            });
          }

          // 3b. Direct Connect using 24-hour DhanHQ Access Token (JWT)
          if (urlPath === '/api/dhan/connect-token' && req.method === 'POST') {
            const { accessToken, clientId } = await readBody(req);
            if (!accessToken || !String(accessToken).trim()) {
              return sendJson(res, 400, { error: 'Dhan Access Token is required.' });
            }

            const cleanToken = String(accessToken).replace(/\s+/g, '');
            let extractedClientId = String(clientId || '').trim();
            let expiryTime = '';

            // Decode JWT payload safely to extract dhanClientId & exp
            try {
              const parts = cleanToken.split('.');
              if (parts.length >= 2) {
                const payload = JSON.parse(
                  Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
                );
                if (!extractedClientId && payload.dhanClientId) {
                  extractedClientId = String(payload.dhanClientId);
                }
                if (payload.exp) {
                  expiryTime = new Date(payload.exp * 1000).toISOString();
                }
              }
            } catch {
              // ignore non-JWT format
            }

            // Validate token live against DhanHQ v2 /profile or /fundlimit
            const profileCheck = await fetchDhanV2('/profile', cleanToken);
            const fundsCheck = await fetchDhanV2('/fundlimit', cleanToken);

            if (!profileCheck.ok && !fundsCheck.ok) {
              return sendJson(res, 401, {
                error:
                  profileCheck.data?.errorMessage ||
                  fundsCheck.data?.errorMessage ||
                  'Invalid or expired Dhan Access Token.',
              });
            }

            const resolvedClientId =
              profileCheck.data?.dhanClientId ||
              fundsCheck.data?.dhanClientId ||
              extractedClientId;

            dhanSession = {
              accessToken: cleanToken,
              dhanClientId: resolvedClientId || '',
              dhanClientName: profileCheck.data?.dhanClientName || 'Dhan Trader',
              expiryTime: profileCheck.data?.tokenValidity || expiryTime,
            };

            return sendJson(res, 200, {
              connected: true,
              dhanClientId: dhanSession.dhanClientId
                ? `******${dhanSession.dhanClientId.slice(-4)}`
                : '',
              dhanClientName: dhanSession.dhanClientName,
              expiryTime: dhanSession.expiryTime,
            });
          }

          // 4. Fetch live account data (Profile, Funds, Positions, Holdings, Orders)
          if (urlPath === '/api/dhan/account-summary' && req.method === 'GET') {
            if (!dhanSession.accessToken) {
              return sendJson(res, 401, { error: 'No active Dhan session. Authorize first.' });
            }

            const [profile, funds, positions, holdings, orders] = await Promise.all([
              fetchDhanV2('/profile', dhanSession.accessToken),
              fetchDhanV2('/fundlimit', dhanSession.accessToken),
              fetchDhanV2('/positions', dhanSession.accessToken),
              fetchDhanV2('/holdings', dhanSession.accessToken),
              fetchDhanV2('/orders', dhanSession.accessToken),
            ]);

            return sendJson(res, 200, {
              profile: profile.ok ? profile.data : null,
              funds: funds.ok ? funds.data : null,
              positions: positions.ok && Array.isArray(positions.data) ? positions.data : [],
              holdings: holdings.ok && Array.isArray(holdings.data) ? holdings.data : [],
              orders: orders.ok && Array.isArray(orders.data) ? orders.data : [],
            });
          }

          // 5. Disconnect session
          if (urlPath === '/api/dhan/disconnect' && req.method === 'POST') {
            dhanSession = { accessToken: '', dhanClientId: '', dhanClientName: '', expiryTime: '' };
            return sendJson(res, 200, { connected: false });
          }

          return sendJson(res, 404, { error: 'Unknown Dhan API route' });
        } catch (err) {
          return sendJson(res, 500, {
            error: err?.message || 'Internal Dhan proxy error',
          });
        }
      });
    },
  };
}
