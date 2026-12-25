export type Chapter = {
  year: string; /** The act of the story it belongs to. */ part: string; name: string; text: string[]; /** What this chapter added to machine learning. */ idea: string; /** The question that leads to the next chapter. */ then: string;
  /** A photo in public/history, or one of the dot drawings in components/Develop.tsx. */
  img?: string; art?: "winter" | "network" | "talk"; alt: string; credit?: string; source?: string; licence?: string;
};
const file = (f: string) => `https://commons.wikimedia.org/wiki/File:${f}`;

// Photos are from Wikimedia Commons, cropped to 4:5. Keep the credit with each one: some licences require it.
export const mlStory: Chapter[] = [
  { year: "About 820", part: "The question", name: "The man behind the word", text: [
      "In Baghdad, a scholar named al-Khwarizmi writes a book about a clever way to calculate, with just ten digits from India. He doesn’t only give answers. He writes down the steps, so that anyone can follow them.",
      "Centuries later the book is translated into Latin, and his name becomes Algoritmi. That is where we get the word “algorithm”.",
    ],
    idea: "Write the steps clearly enough, and anyone can get the right answer.",
    then: "If a person can follow the steps without thinking, could a machine?",
    img: "al-khwarizmi", alt: "Statue of al-Khwarizmi holding a book, in Madrid", credit: "Zarateman, CC0", source: file("Madrid_-_Ciudad_Universitaria,_Monumento_a_Muhammad_al-Juarismi_(cropped).jpg") },
  { year: "1843", part: "The question", name: "A program without a computer", text: [
      "In London, Charles Babbage has designed a calculating machine that would run on steam. Ada Lovelace translates an article about it and adds notes of her own, which grow longer than the article. In them she works out, step by step, how the machine could calculate a difficult series of numbers. Many call it the first computer program.",
      "The machine is never finished. But her notes contain a warning that people still quote: it can only do what we know how to order it to do.",
    ],
    idea: "A machine can follow any steps we can write. But can it do anything more?",
    then: "For a hundred years, nobody has a good reply to her.",
    img: "lovelace", alt: "Ada Lovelace, photographed around 1843", credit: "Antoine Claudet, public domain", source: file("Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png") },
  { year: "1950", part: "The question", name: "Turing answers her", text: [
      "Real computers now exist, and Alan Turing asks whether a machine could think. He goes through the arguments against it one by one. One of them he names after Lady Lovelace.",
      "His reply is that we shouldn’t try to program an adult mind. Build something simpler, like the mind of a child, and then teach it.",
    ],
    idea: "Don’t write the finished rules. Build something that can learn them.",
    then: "A lovely idea. But who would actually teach a machine?",
    img: "turing", alt: "Portrait of Alan Turing in 1951", credit: "Elliott & Fry, public domain", source: file("Alan_turing_header.jpg") },
  { year: "1952 to 1959", part: "The first tries", name: "The student beats the teacher", text: [
      "Arthur Samuel, an engineer at IBM, likes the question and picks a small world to test it in: the game of checkers. He writes a program for this computer, the IBM 701. Then he lets it improve by playing, even against copies of itself.",
      "In 1959 he reports that a program can learn to play better than the person who wrote it. His paper makes a new name popular: machine learning.",
    ],
    idea: "A program can get better through experience, even better than its author.",
    then: "So a machine can learn a game. Could it learn to see?",
    img: "ibm-701", alt: "Operator’s console of an IBM 701 computer, covered in switches. No freely licensed photo of Arthur Samuel was found.", credit: "Dan", licence: "CC BY 2.0", source: file("IBM_701console.jpg") },
  { year: "1958", part: "The first tries", name: "A machine that looks", text: [
      "Frank Rosenblatt borrows an idea from the brain. His perceptron looks at simple shapes through a grid of light sensors and makes a guess. Each time it is wrong, it adjusts itself. In the machine he builds, small motors turn the dials.",
      "The newspapers go wild. One says it may soon walk, talk and know that it exists.",
    ],
    idea: "Guess, check, adjust: the same loop you used on the mangoes.",
    then: "Nobody could live up to that.",
    img: "perceptron", alt: "A man working on the Mark I Perceptron between two bright lamps", credit: "U.S. Navy, public domain", source: file("330-PSA-80-60_(USN_710739)_(20897323365).jpg") },
  { year: "The 1970s", part: "The long wait", name: "The long winter", text: [
      "In 1969 Marvin Minsky and Seymour Papert publish a book that proves how little a simple perceptron can do. It can’t even learn “one or the other, but not both”. More layers would help, but there is no well-known way to train them.",
      "The big promises don’t come true, and much of the money goes away. People later call times like this an AI winter.",
    ],
    idea: "One layer can only draw one straight border. Some problems need more.",
    then: "A few people keep working on it anyway.",
    art: "winter", alt: "Drawing made of dots: snow falling on a quiet hill" },
  { year: "1986", part: "The long wait", name: "Passing the blame back", text: [
      "Several layers are stronger than one. But when the answer is wrong, which layer should change? David Rumelhart, Geoffrey Hinton and Ronald Williams show how well a neat method works: send the mistake backward, layer by layer, so that each part learns its share. Others had found it earlier, but this time people notice. It is called backpropagation.",
      "Three years later, Yann LeCun and his colleagues use it to read handwritten digits from real envelopes. It is the very problem our three rules failed at.",
    ],
    idea: "When many parts share a mistake, each one can still learn its share of it.",
    then: "It works. But computers are slow, and examples are few.",
    art: "network", alt: "Drawing made of dots: a network of neurons, with an orange signal traveling back through it" },
  { year: "1997", part: "The long wait", name: "Rules win the headlines", text: [
      "IBM’s Deep Blue plays Garry Kasparov, the world chess champion. He beat it the year before. This time it wins the match. It checks around 200 million positions a second, guided by rules that experts tuned.",
      "Very little of it was learned. For now, the traditional way looks like the winner.",
    ],
    idea: "If the rules are clear and the computer is fast, rules can still win.",
    then: "But chess has clear rules. What about the messy world outside the board?",
    img: "deep-blue", alt: "One of the tall black cabinets of IBM’s Deep Blue", credit: "James the photographer", licence: "CC BY 2.0", source: file("Deep_Blue.jpg") },
  { year: "2012", part: "The return", name: "The old idea returns", text: [
      "A team led by Fei-Fei Li has spent years collecting millions of photos from the internet and having people label them. Each year, programs compete to name what is in them.",
      "Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton enter a deep neural network. It has learned from over a million of those photos, on chips made for video games. It gets about 15% wrong. The next best team gets 26% wrong.",
    ],
    idea: "The method was decades old. What had been missing was data and speed.",
    then: "If it can learn from a million photos, what about language?",
    img: "hinton", alt: "Geoffrey Hinton in 2026, resting his head on his hand", credit: "Cmichel67", licence: "CC BY-SA 4.0", source: file("Geoffrey_Hinton_in_2026.jpg") },
  { year: "2022", part: "The return", name: "It talks back", text: [
      "ChatGPT opens to the public, and a million people try it within days. At its heart is a network that learned to guess the next piece of text, over and over, from an enormous amount of writing. After that, people rated its answers to teach it to be more helpful.",
      "Make a guess, measure the mistake, adjust. It is still the idea Samuel tried on checkers.",
    ],
    idea: "The same loop, with far more examples, can learn to hold a conversation.",
    then: "Was Ada Lovelace right? People still argue about it. Now you can join in.",
    art: "talk", alt: "Drawing made of dots: two speech bubbles" },
];
