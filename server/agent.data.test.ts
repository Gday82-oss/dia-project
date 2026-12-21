import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { agentImages } from "../client/src/components/AgentAvatar3D";
import { agents, agentThemes } from "../client/src/features/agents/agent.data";

const publicDir = path.resolve(import.meta.dirname, "../client/public");

describe("données des agents", () => {
  it.each(agents)("$code $name a son propre thème", agent => {
    expect(agentThemes[agent.code]).toMatchObject({
      code: agent.code,
      name: agent.name,
    });
  });

  it.each(agents)("$code $name a son portrait dans le dépôt", agent => {
    const slug = agent.name
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
    const image = agentImages[agent.code];

    expect(image).toContain(slug);
    expect(existsSync(path.join(publicDir, image))).toBe(true);
  });
});
