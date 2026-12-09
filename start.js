import { createStart } from "@tanstack/react-start";

// O site é público: não injeta autenticação nem clientes do Base44 nas requisições.
export const startInstance = createStart(() => ({}));
