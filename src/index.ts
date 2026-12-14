import { handleEdgeRequest } from "./core/server.js";
import type { Env } from "./types/env.js";

export { handleEdgeRequest } from "./core/server.js";
export type { Env } from "./types/env.js";

export default {
  async fetch(request: Request, env: Env, _ctx?: ExecutionContext): Promise<Response> {
    return handleEdgeRequest(request, env);
  },
};
