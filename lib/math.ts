import type { Lesson } from "./course";

/** Section 2, Math. Only the practice set of Basic math is written so far. */
export const math: Lesson[] = [
  { name: "Practice set", short: "Practice set", href: "/math/basic-practice", about: "Twenty-four problems that show whether you can skip Basic math.", topics: [
    { id: "moderate", name: "Moderate", keep: "Do what the notation says, in order: inside first, then the sum, the root or the power.", then: "These took one idea each. What if you need two at once?" },
    { id: "hard", name: "Hard", keep: "A derivative of zero marks the lowest point. A matrix product goes row times column.", then: "Where does a machine use all this?" },
    { id: "really-hard", name: "Really hard", keep: "Training is only this: measure the slope, and take a small step down." },
  ] },
];
