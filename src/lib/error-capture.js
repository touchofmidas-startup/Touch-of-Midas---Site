// Middleware de captura de erros do Base44 desativado.
// Mantemos middlewares neutros temporariamente para preservar
// compatibilidade com qualquer importação existente.

import { createMiddleware } from "@tanstack/react-start";

export const errorCaptureFunctionMiddleware = createMiddleware({ type: "function" }).server(
  async ({ next }) => next(),
);

export const errorCaptureRequestMiddleware = createMiddleware({ type: "request" }).server(
  async ({ next }) => next(),
);
