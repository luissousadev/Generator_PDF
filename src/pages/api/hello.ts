import { NextApiRequest, NextApiResponse } from "next";
import dns from "dns";
import https from "https";
import net from "net";
import demoData from "./data.json";

// Add only trusted, public hostnames here (exact names, without protocol or path).
// Additional hostnames can be set in PROXY_ALLOWED_HOSTS, separated by commas.
const ALLOWED_HOSTS: string[] = [];
const ALLOWED_PROTOCOLS = new Set(["https:"]);
const TIMEOUT_MS = 5000;
const MAX_RESPONSE_BYTES = 1024 * 1024;

class ProxyError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

function publicIPv4(ip: string): boolean {
  if (net.isIP(ip) !== 4) return false;
  const [a, b, c] = ip.split(".").map(Number);
  if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
  if (a === 100 && b >= 64 && b <= 127) return false;
  if (a === 169 && b === 254) return false;
  if (a === 172 && b >= 16 && b <= 31) return false;
  if (a === 192 && (b === 0 || b === 168)) return false;
  if (a === 192 && b === 88 && c === 99) return false;
  if (a === 198 && (b === 18 || b === 19)) return false;
  if (a === 198 && b === 51 && c === 100) return false;
  if (a === 203 && b === 0 && c === 113) return false;
  return true;
}

function allowedHosts(): Set<string> {
  const configured = (process.env.PROXY_ALLOWED_HOSTS || "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean);
  return new Set([...ALLOWED_HOSTS, ...configured]);
}

function download(url: URL, address: string, res: NextApiResponse): Promise<unknown> {
  return new Promise((resolve, reject) => {
    // Pin the connection to the address that was checked, preserving TLS hostname verification.
    const lookup: any = (_hostname: string, options: any, callback: any) => {
      if (options && options.all) callback(null, [{ address, family: 4 }]);
      else callback(null, address, 4);
    };
    const request = https.request(
      {
        protocol: "https:",
        hostname: url.hostname,
        servername: url.hostname,
        port: 443,
        path: url.pathname + url.search,
        method: "GET",
        agent: false,
        lookup,
        headers: { Accept: "application/json", "Accept-Encoding": "identity" },
      },
      (response) => {
        const status = response.statusCode || 0;
        if (status >= 300 && status < 400) {
          response.destroy();
          reject(new ProxyError(502, "Redirecionamentos não são permitidos."));
          return;
        }
        if (status < 200 || status >= 300) {
          response.destroy();
          reject(new ProxyError(502, "A origem retornou um erro."));
          return;
        }
        const contentType = String(response.headers["content-type"] || "")
          .split(";")[0]
          .trim()
          .toLowerCase();
        if (contentType !== "application/json" && !contentType.endsWith("+json")) {
          response.destroy();
          reject(new ProxyError(502, "A origem não retornou JSON."));
          return;
        }
        const encoding = response.headers["content-encoding"];
        if (encoding && encoding !== "identity") {
          response.destroy();
          reject(new ProxyError(502, "Codificação de resposta não suportada."));
          return;
        }
        if (Number(response.headers["content-length"] || 0) > MAX_RESPONSE_BYTES) {
          response.destroy();
          reject(new ProxyError(502, "A resposta excede o limite de tamanho."));
          return;
        }
        const chunks: Buffer[] = [];
        let size = 0;
        response.on("data", (chunk: Buffer) => {
          size += chunk.length;
          if (size > MAX_RESPONSE_BYTES) {
            response.destroy();
            request.destroy();
            reject(new ProxyError(502, "A resposta excede o limite de tamanho."));
            return;
          }
          chunks.push(chunk);
        });
        response.on("end", () => {
          try {
            resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
          } catch {
            reject(new ProxyError(502, "A origem retornou JSON inválido."));
          }
        });
        response.on("error", () => reject(new ProxyError(502, "Falha ao consultar a origem.")));
        response.on("aborted", () => reject(new ProxyError(502, "Resposta interrompida.")));
      }
    );
    const cleanup = () => {
      clearTimeout(timer);
      res.removeListener("close", onClose);
    };
    const onClose = () => {
      request.destroy();
      reject(new ProxyError(502, "Requisição encerrada."));
    };
    const timer = setTimeout(() => {
      request.destroy();
      reject(new ProxyError(504, "Tempo limite excedido."));
    }, TIMEOUT_MS);
    res.once("close", onClose);
    request.on("error", () => reject(new ProxyError(502, "Falha ao consultar a origem.")));
    request.on("close", cleanup);
    request.end();
  });
}

async function resolvePublicAddress(hostname: string): Promise<string> {
  let timer: NodeJS.Timeout | undefined;
  try {
    const addresses = await Promise.race([
      dns.promises.lookup(hostname, { family: 4, all: true }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new ProxyError(504, "Tempo limite excedido.")), TIMEOUT_MS);
      }),
    ]);
    if (!addresses.length || addresses.some(({ address }) => !publicIPv4(address))) {
      throw new ProxyError(403, "Destino não permitido.");
    }
    return addresses[0].address;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const { url } = req.query;
  if (url === "demo") {
    return res.status(200).json(demoData);
  }
  if (typeof url !== "string" || !url || url.length > 2048) {
    return res.status(400).json({ error: "Informe uma URL válida ou use demo." });
  }

  let target: URL;
  try {
    target = new URL(url);
  } catch {
    return res.status(400).json({ error: "URL inválida." });
  }

  if (
    !ALLOWED_PROTOCOLS.has(target.protocol) ||
    target.username ||
    target.password ||
    (target.port && target.port !== "443") ||
    net.isIP(target.hostname.replace(/^\[|\]$/g, "")) !== 0 ||
    !allowedHosts().has(target.hostname.toLowerCase())
  ) {
    return res.status(403).json({ error: "Destino não permitido." });
  }

  try {
    const address = await resolvePublicAddress(target.hostname);
    const data = await download(target, address, res);
    return res.status(200).json(data);
  } catch (error) {
    if (res.destroyed) return;
    if (error instanceof ProxyError) {
      return res.status(error.status).json({ error: error.message });
    }
    return res.status(502).json({ error: "Falha ao consultar a origem." });
  }
}
