import {
  siBambulab,
  siC,
  siCplusplus,
  siDocker,
  siGit,
  siGo,
  siJavascript,
  siKicad,
  siMake,
  siMongodb,
  siMysql,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siOpenjdk,
  siOpenscad,
  siPostgresql,
  siPrisma,
  siPython,
  siRaspberrypi,
  siReact,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  siWebassembly,
  siWebgl,
  siZapier,
} from "simple-icons";

type Icon = { path: string; title: string };

/** Skill label -> brand logo (Simple Icons). Skills not listed render as text only. */
const ICONS: Record<string, Icon> = {
  C: siC,
  "C++": siCplusplus,
  Go: siGo,
  Python: siPython,
  Java: siOpenjdk,
  JavaScript: siJavascript,
  WebGL: siWebgl,
  Git: siGit,
  n8n: siN8n,
  Make: siMake,
  Zapier: siZapier,
  KiCad: siKicad,
  OpenSCAD: siOpenscad,
  "Bambu Studio": siBambulab,
  "Node.js": siNodedotjs,
  WebSockets: siSocketdotio,
  WebAssembly: siWebassembly,
  MySQL: siMysql,
  MongoDB: siMongodb,
  "Raspberry Pi Pico (RP2040)": siRaspberrypi,
  "Raspberry Pi Zero W": siRaspberrypi,
  "Raspberry Pi Zero 2 W": siRaspberrypi,
  RP2040: siRaspberrypi,
  NumPy: siNumpy,
  "Next.js": siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  "Tailwind CSS": siTailwindcss,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  Docker: siDocker,
};

export function SkillChip({ name, small = false }: { name: string; small?: boolean }) {
  const icon = ICONS[name];
  return (
    <span
      title={name}
      className={`skill-chip inline-flex items-center rounded-full border border-hairline bg-background/30 tracking-wide text-muted transition-colors hover:border-accent/60 hover:text-foreground ${
        small ? "gap-1.5 px-2.5 py-1 text-[0.7rem]" : "gap-2 px-3 py-1.5 text-sm"
      }`}
    >
      {icon ? (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`${small ? "size-3.5" : "size-4"} shrink-0 fill-current text-foreground`}
        >
          <path d={icon.path} />
        </svg>
      ) : null}
      {name}
    </span>
  );
}
