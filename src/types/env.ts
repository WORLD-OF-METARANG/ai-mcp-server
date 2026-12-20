export interface CodeGraphRPC {
  getBlastRadius(
    repo: string,
    symbolOrFile: string,
    maxHops?: number,
    caller?: { sub?: string; subject?: string; tier: "public" | "contributor" | "internal_agent" | "internal" }
  ): Promise<unknown>;
  traceCallChain(
    symbolOrRepo: string,
    symbolOrDepth?: string | number,
    directionOrCaller?: unknown,
    maxHops?: number,
    caller?: unknown
  ): Promise<unknown>;
  findSymbolReferences(
    symbol: string,
    limitOrCaller?: unknown,
    caller?: unknown
  ): Promise<unknown>;
  searchSymbols(
    query: string,
    repo?: string,
    limitOrCaller?: unknown,
    caller?: unknown
  ): Promise<unknown>;
  getRepoTopologyImpact?(
    repo: string,
    maxHops?: number,
    caller?: unknown
  ): Promise<unknown>;
  exportTaskHubArchitectureGraph?(): Promise<unknown>;
  exportArchitectureGraph?(format?: "json"): Promise<unknown>;
}

export interface BaleRouterRPC {
  notifyRepo(
    repoName: string,
    text: string,
    meta?: Record<string, unknown>
  ): Promise<{ ok: boolean; repo: string; chat_id: string }>;
}

export interface Env {
  ORGANIZATION?: string;
  SERVICE_VERSION?: string;
  TIME_TUNNEL_ISSUER?: string;
  METARANG_WEB_URL?: string;
  METARANG_API_URL?: string;
  FAQHUB_URL?: string;
  MAP_URL?: string;
  MODEL3D_URL?: string;
  PUBLIC_CACHE_TTL_SECONDS?: string;
  PUBLIC_RATE_LIMIT_PER_MIN?: string;
  DEV_RATE_LIMIT_PER_MIN?: string;
  MCP_DEV_TOKEN?: string;
  GITHUB_READ_TOKEN?: string;
  ENABLE_KV_CACHE?: string;
  MCP_EDGE_CACHE?: KVNamespace;
  CODE_GRAPH?: Fetcher & CodeGraphRPC;
  BALE_ROUTER?: Fetcher & BaleRouterRPC;
}

export interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcResponse {
  jsonrpc: "2.0";
  id: string | number | null;
  result?: unknown;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}
