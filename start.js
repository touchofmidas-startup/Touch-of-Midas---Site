import { createStart } from "@tanstack/react-start";

// O site é público e não adiciona middleware de autenticação.
export const startInstance = createStart(() => ({}));
