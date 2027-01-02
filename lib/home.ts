/** Everything on the home page that changes now and then: the film, the beliefs, the harder things, and where NeuralGrad is going. */

/** The film. For another one, put its three files into public/videos/ with the next number in their names, delete the old three, and change `version` and the texts here. The new number makes sure that nobody sees the old film from a cache.
 *    neuralgrad-film-1080-v2.mp4, neuralgrad-film-720-v2.mp4 (for phones), neuralgrad-film-poster-v2.webp
 *  Cloudflare takes no file above 25 MiB. `version: 0` hides the whole section. */
export const film = {
  version: 2,
  line: "The idea behind NeuralGrad, in two and a half minutes.",
  /** For screen readers. */
  about: "A film of two and a half minutes with music and words on the screen, but no speech. One dot becomes thousands, and they form the face of a cat. Then the film follows the photo through a network: numbers, edges, textures, shapes, parts, the whole face, and the answer, a cat. A landscape shows how a model learns in small steps, two spirals and a formula stand for seeing, coding and working out an idea, and a sound wave for the tutor. A path shows the 18 sections, which open one after another. Marked as coming: labs, building with AI, AI for your own work, AI that runs anywhere, and a community. At the end, the dots form the NeuralGrad logo with the words: See how AI really works.",
};

/** The tiles of the Vision section, in words that a newcomer understands at once. The first is the cat (components/CatNet.tsx), the others have a picture in components/DotTile.tsx. What doesn’t exist yet is an aim: keep “we want” and “we are building”. */
export const beliefs: [name: string, text: string, picture: string][] = [
  ["See how AI recognizes a cat.", "The photo goes through many layers. The first ones find simple marks, the next ones shapes, and the last ones a cat.", "cat"],
  ["From simple math to the newest AI.", "You need no experience. We are building every step: chat, images, agents and what comes next.", "path"],
  ["Use AI in the work you love.", "Medicine, biology, chip design: we want a path for every field, starting with chemistry.", "fields"],
  ["Make AI fit on your phone.", "Big models need big computers. We want to show you how to shrink them.", "phone"],
];

/** What each stage is called on the page. */
export const stages = { live: "Live now", next: "Next", planned: "Planned" } as const;
/** Where NeuralGrad is going: how a person grows with it, in this order, in the user’s own words. Topics belong on /curriculum. To move a step on, change its `status`; the live ones have to come first. */
export const journey: { intro: string; steps: { name: string; text: string; status: keyof typeof stages }[]; end: string } = {
  intro: "We are starting with lessons. We are building a place where anyone can understand AI, shape it and use it for what matters to them.",
  steps: [
    { name: "Understand", status: "live", text: "Start from zero. See the idea, run the code and work out the math, until AI stops feeling like magic." },
    { name: "Explore", status: "next", text: "Open up real models, change them and see what happens. Nothing should stay a black box." },
    { name: "Create", status: "planned", text: "Go from learning about AI to making useful things with it, that run anywhere and that people can trust." },
    { name: "Apply", status: "planned", text: "Bring AI into the work you care about, from science and health to engineering, business and art. We begin with chemistry." },
    { name: "Together", status: "planned", text: "A community where people from every field learn from each other, share what they make and move forward together." },
  ],
  /** Only once on the page. */
  end: "The future of AI should not belong only to the people who build it.",
};

/** “Work it out” on the home page: the chain rule for one weight of the network in lib/spiral.ts before training (neuron 7, and the orange point number 41). $…$ is a formula. */
export const byHand: [name: string, line: string][] = [
  ["One neuron", "$h = \\tanh(0.299 \\cdot 0.229 - 0.722 \\cdot 0.597) \\approx -0.347$"],
  ["The guess", "All 16 neurons together give $z \\approx -1.296$, so $p = \\frac{1}{1 + e^{1.296}} \\approx 0.215$"],
  ["The error", "$p - y = 0.215 - 1 = -0.785$"],
  ["Back to the neuron", "$-0.785 \\cdot (-1.667) \\cdot (1 - 0.347^2) \\approx 1.151$"],
  ["Back to the weight", "$1.151 \\cdot 0.229 \\approx 0.264$"],
  ["One step", "$w = 0.299 - 2 \\cdot 0.264 = -0.229$"],
  ["Did it help?", "With the new weight, $p \\approx 0.245$. The point is a little more orange than before."],
];

/** Harder things that are open already. Each has to be in the lesson behind its link. */
export const deeper: { name: string; /** The subject. */ text: string; href: string }[] = [
  { name: "Your own small PyTorch", text: "Python", href: "/python/small-pytorch" },
  { name: "Attention with several heads", text: "NumPy", href: "/numpy/deep-practice" },
  { name: "A picture in a fraction of its size", text: "NumPy", href: "/numpy/linear-algebra#svd" },
  { name: "The loss of a language model", text: "Probability", href: "/probability/practice" },
];
