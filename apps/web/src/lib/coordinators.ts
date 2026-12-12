// The two people who greet visitors on the register and sign-in pages. Each visitor is shown one of them at random.
// (Illustrated portraits for now. To use photos or AI-made images later, swap them in src/components/auth/Avatar.tsx.)
export type Coordinator = {
  name: string;
  their: "her" | "his";
  title: string; // shown under the name
  role: string; // used in the first sentence: "Hi, I'm Asmi, from the Curavia team."
};

export const TEAM: Coordinator[] = [
  { name: "Siddharth", their: "his", title: "Curavia team", role: "from the Curavia team" },
  { name: "Asmi", their: "her", title: "Curavia team", role: "from the Curavia team" },
];

export const coordinatorByName = (n?: string | null) => TEAM.find((t) => t.name.toLowerCase() === (n ?? "").toLowerCase());
export const randomCoordinator = () => TEAM[Math.floor(Math.random() * TEAM.length)];
