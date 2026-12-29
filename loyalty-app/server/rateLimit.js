export function createRateLimiter({ windowMs = 60000, max = 60 } = {}) {
  const hits = new Map();

  const cleanup = () => {
    const cutoff = Date.now() - windowMs;
    for (const [key, entries] of hits.entries()) {
      const fresh = entries.filter((ts) => ts > cutoff);
      if (fresh.length === 0) hits.delete(key);
      else hits.set(key, fresh);
    }
  };
  const iv = setInterval(cleanup, Math.max(30000, windowMs));
  if (iv.unref) iv.unref();

  return function limitMiddleware(req, res, next) {
    const ip = String(req.ip || req.socket?.remoteAddress || 'unknown');
    const key = `${ip}:${req.path}`;
    const now = Date.now();
    const cutoff = now - windowMs;
    const prev = (hits.get(key) || []).filter((ts) => ts > cutoff);
    if (prev.length >= max) {
      res.status(429).json({ error: 'Too many requests. Please wait a minute and retry.' });
      return;
    }
    prev.push(now);
    hits.set(key, prev);
    next();
  };
}
