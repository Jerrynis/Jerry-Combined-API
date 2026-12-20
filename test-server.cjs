// Local integration server for UI verification (not part of the deployed Worker).
const http = require('http');
const worker = require('./.test-build/index.js').default;

const cacheStore = new Map();
globalThis.caches = {
  default: {
    async match(req) {
      const entry = cacheStore.get(req.url);
      return entry ? new Response(entry.body, { status: entry.status, headers: entry.headers }) : undefined;
    },
    async put(req, res) {
      // Like the real Cache API, store bytes so every match returns a fresh, readable Response.
      const body = Buffer.from(await res.arrayBuffer());
      cacheStore.set(req.url, { status: res.status, headers: [...res.headers.entries()], body });
    },
    async delete(req) { return cacheStore.delete(req.url); },
  },
};
const ctx = {
  waitUntil(promise) { Promise.resolve(promise).catch(() => {}); },
  passThroughOnException() {},
};

const port = Number(process.env.PORT || 8787);
const server = http.createServer(async (req, res) => {
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (v !== undefined) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
    }
    const hasBody = !['GET', 'HEAD'].includes((req.method || 'GET').toUpperCase());
    const request = new Request(`http://127.0.0.1:${port}${req.url}`, {
      method: req.method,
      headers,
      body: hasBody ? Buffer.concat(chunks) : undefined,
    });
    const response = await worker.fetch(request, {}, ctx);
    const outHeaders = {};
    response.headers.forEach((v, k) => { outHeaders[k] = v; });
    const body = Buffer.from(await response.arrayBuffer());
    res.writeHead(response.status, outHeaders);
    res.end(body);
    console.log(`${req.method} ${req.url} -> ${response.status} (${body.length})`);
  } catch (err) {
    console.error('SERVER ERROR', err);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(String(err && err.stack || err));
  }
});
server.listen(port, '127.0.0.1', () => console.log(`Jerry test server listening on http://127.0.0.1:${port}`));
