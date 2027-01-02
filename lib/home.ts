/** Everything on the home page that changes now and then: the film, the beliefs, the harder things, and where NeuralGrad is going. */

/** The film. Put the files into public/film/ and write their addresses here, such as "/film/neuralgrad.mp4". Until `video` is set, visitors don’t see the section at all, and `npm run dev` shows an empty frame in its place.
 *  Cloudflare takes no file above 25 MiB. A larger film needs another host, and that host needs `media-src 'self' https://…` in public/_headers. */
export const film: { video: string; poster: string; /** Subtitles in English, a .vtt file. */ captions: string } = { video: "", poster: "", captions: "" };

/** The tiles of the Vision section, in words that a newcomer understands at once. The first is the cat (components/CatNet.tsx), the others have a picture in components/DotTile.tsx. What doesn’t exist yet is an aim: keep “we want” and “we are building”. */
export const beliefs: [name: string, text: string, picture: string][] = [
  ["See how AI recognizes a cat.", "The photo goes through many layers. The first ones find simple marks, the next ones shapes, and the last ones a cat.", "cat"],
  ["From simple math to the newest AI.", "You need no experience. We are building every step: chat, images, agents and what comes next.", "path"],
  ["Use AI in the work you love.", "Medicine, biology, chip design: we want a path for every field, starting with chemistry.", "fields"],
  ["Make AI fit on your phone.", "Big models need big computers. We want to show you how to shrink them.", "phone"],
];

/** What each stage is called on the page. */
export const stages = { live: "Live now", next: "Next", planned: "Planned" } as const;
/** Where NeuralGrad is going: one journey, in this order. To move a stage on, change its `status`; the live ones have to come first. `{lessons}` becomes the number of open lessons. */
export const journey: { intro: string; stops: { name: string; text: string; status: keyof typeof stages }[] } = {
  // “You will open”, because the labs are not live yet.
  intro: "From your first lesson to using AI in your own field. Along the way, you will open real models, change them and see what happens, with a tutor you can talk to.",
  stops: [
    { name: "Foundations for everyone", text: "{lessons} lessons on the ideas, the math and the code behind AI, starting from zero.", status: "live" },
    { name: "The core of AI", text: "How machines learn, from a single neuron to the Transformer. Deep Learning comes first, then machine learning and reinforcement learning.", status: "next" },
    { name: "Every major kind of model", text: "Models that see, listen, speak, create images and work with language, each one opened up so you can look inside.", status: "planned" },
    { name: "From learning to building", text: "Assistants, search and agents that solve real problems, and how to test them, secure them and use them responsibly.", status: "planned" },
    { name: "AI that runs anywhere", text: "Make models smaller and faster, until they run on the phone in your pocket.", status: "planned" },
    { name: "AI for every field", text: "Paths made for the people who will use it, starting with chemistry, then growing into medicine, biology, chip design and more.", status: "planned" },
    { name: "A community that builds together", text: "A place to learn from each other, share what you make and take on real projects.", status: "planned" },
  ],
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
