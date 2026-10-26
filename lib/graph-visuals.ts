import { topics } from "./graph";
// Presentation coordinates only: source records and curriculum ordering stay intact.
export const centers: Record<string, [number, number]> = {
  number_algebra: [345, 340],
  geometry: [865, 310],
  statistics: [335, 740],
  practice: [890, 750],
};
export const positions = Object.fromEntries(
  Object.entries(centers).flatMap(([domain, [cx, cy]]) => {
    const members = topics.filter((t) => t.domain === domain);
    return members.map((t, i) => {
      const angle = i * 2.3999632297;
      const radius =
        55 +
        Math.sqrt(i / Math.max(1, members.length - 1)) *
          (domain === "number_algebra" ? 235 : 180);
      return [
        t.id,
        {
          x: Math.round((cx + Math.cos(angle) * radius) * 100) / 100,
          y: Math.round((cy + Math.sin(angle) * radius * 0.72) * 100) / 100,
        },
      ];
    });
  }),
) as Record<string, { x: number; y: number }>;
export const visualTopics = topics.map((t) => ({ ...t, ...positions[t.id] }));
export const visualById = Object.fromEntries(
  visualTopics.map((t) => [t.id, t]),
);
