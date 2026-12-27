// Copia .agents/agents e .agents/skills para .claude/, onde o Claude Code procura.
// Rode de novo depois de editar .agents/.
import { cpSync, rmSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";

for (const pasta of ["agents", "skills"]) {
  const origem = fileURLToPath(new URL(pasta, import.meta.url));
  const destino = fileURLToPath(new URL(`../.claude/${pasta}`, import.meta.url));
  rmSync(destino, { recursive: true, force: true });
  cpSync(origem, destino, { recursive: true });
}
