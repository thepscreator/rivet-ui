import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createRegistry, type Catalog } from "./registry.js";

// Substituted at build time so the function never reads a project or fetches a catalog.
declare const RIVET_CATALOG: Catalog;
declare const RIVET_MCP_VERSION: string;
const catalog = RIVET_CATALOG;
const { createServer } = createRegistry(catalog, RIVET_MCP_VERSION);
const origins = new Set([
  catalog.homepage,
  "https://rivetui.pratham.si",
  "https://chatgpt.com",
  "https://claude.ai",
  "https://vscode.dev",
  "https://inspector.modelcontextprotocol.io",
]);
const allow = "POST, OPTIONS";
const maxBytes = 64 * 1024;
export default {
  async fetch(req: Request): Promise<Response> {
    const origin = req.headers.get("origin");
    if (
      origin !== null &&
      !origins.has(origin) &&
      !/^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/.test(origin)
    )
      return new Response("Untrusted origin", { status: 403 });
    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": allow,
      "Access-Control-Allow-Headers":
        "Accept, Content-Type, MCP-Protocol-Version, MCP-Session-Id, Last-Event-ID, MCP-Method, MCP-Name",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    };
    if (req.method === "OPTIONS")
      return new Response(null, { status: 204, headers });
    if (
      req.method === "GET" &&
      req.headers.get("accept")?.includes("text/html")
    )
      return Response.redirect(catalog.homepage + "/#mcp-server", 302);
    if (req.method !== "POST")
      return new Response(null, {
        status: 405,
        headers: { ...headers, Allow: allow },
      });
    if (Number(req.headers.get("content-length")) > maxBytes)
      return new Response(null, { status: 413, headers });
    const body = await req.arrayBuffer();
    if (body.byteLength > maxBytes)
      return new Response(null, { status: 413, headers });
    const server = createServer();
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });
    try {
      await server.connect(transport);
      const result = await transport.handleRequest(
        new Request(req.url, {
          method: "POST",
          headers: req.headers,
          body,
          signal: req.signal,
        }),
      );
      for (const [key, value] of Object.entries(headers))
        result.headers.set(key, value);
      return result;
    } finally {
      await server.close();
    }
  },
};
