import type { Metadata } from "next";
import { Lesson } from "@/components/Lesson";
import { Shoppers } from "@/components/Shoppers";
import { Sorter } from "@/components/Sorter";

export const metadata: Metadata = { title: "Clustering", description: "Group shoppers nobody has labeled and discover clustering." };

export default function Page() {
  return (
    <Lesson takeaway="Clustering finds groups without being told the answer. You decide what they mean.">
      <section className="scene tint hero"><div className="wrap">
        <h1>Clustering</h1>
        <p className="lead">54 shoppers, and nobody has said who is who. Let the computer look for groups.</p>
        <Shoppers />
        <p className="fine">These shoppers are simulated.</p>
      </div></section>
      <section className="scene"><div className="wrap">
        <header className="head reveal"><h2>There was no right answer to copy.</h2><p>The mangoes came with labels. The shoppers didn’t. Ask for five groups and you’ll get five, even if three make more sense.</p></header>
      </div></section>
      <section className="scene tint"><div className="wrap">
        <header className="head reveal"><h2>Now tell all three apart.</h2><p>Predict a number, choose a category, or discover groups?</p></header>
        <Sorter bins={["Regression", "Classification", "Clustering"]} items={[
          { text: "How many people will visit the museum on Friday?", bin: 0, why: "“How many” is asking for a number: regression." },
          { text: "Is this bank payment normal or fraud?", bin: 1, why: "Two kinds, and past payments show which was which: classification." },
          { text: "What types of listeners use our music app?", bin: 2, why: "Nobody has defined the types yet. Finding them is the job: clustering." },
          { text: "Which of these five birds is singing?", bin: 1, why: "The five kinds are already known: classification." },
          { text: "Sort 10,000 news stories into topics nobody has listed.", bin: 2, why: "No list of topics and no labels: clustering." },
        ]} />
      </div></section>
    </Lesson>
  );
}
