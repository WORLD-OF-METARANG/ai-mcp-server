import type { Request, Response, NextFunction } from "express";

/**
 * Placeholder for Sub-Issue #2:
 * Time Tunnel SSO (accounts.irpsc.com) OAuth 2.1 / Bearer Token verification middleware.
 */
export function timeTunnelAuthMiddleware(
  _req: Request,
  _res: Response,
  next: NextFunction
): void {
  // TODO [MCP-2]: Implement OAuth 2.1 token introspection / JWT verification against accounts.irpsc.com
  next();
}
