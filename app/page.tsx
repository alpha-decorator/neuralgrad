import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { ByHand } from "@/components/ByHand";
import { Code } from "@/components/Code";
import { CatNet } from "@/components/CatNet";
import { Contours } from "@/components/Contours";
import { DotTile } from "@/components/DotTile";
import { Film } from "@/components/Film";
import { HomeMenu } from "@/components/HomeMenu";
import { Nav } from "@/components/Nav";
import { Paint } from "@/components/Paint";
import { SpiralNet } from "@/components/SpiralNet";
import { Start } from "@/components/Start";
import { Valley } from "@/components/Valley";
import { anchor, areas, curriculum, lessonsOf, opens, sections } from "@/lib/course";
import { beliefs, byHand, deeper, film, journey, stages } from "@/lib/home";
import { np } from "@/lib/numpy-code";
import { rich } from "@/lib/say";

const title = "NeuralGrad | See how AI really works", description = "NeuralGrad turns AI into lessons you can touch. See the idea, run the code, and work out the math.";
export const metadata: Metadata = { title: { absolute: title }, description, openGraph: { type: "website", url: "/", siteName: "NeuralGrad", title, description }, twitter: { card: "summary", title, description } };

/** The sections stood on this page until January 2027. Their old addresses, such as /#foundations, lead to the same place on /curriculum. */
const moved = [...sections.map((s) => s.id), ...curriculum.map((g) => anchor(g.name)), ...areas.flatMap((a) => [anchor(a.name), ...a.pages.map((p) => p.id)])];
const forward = `(function(){var m=${JSON.stringify(moved)};function go(){var h=location.hash.slice(1);if(h==="curriculum")location.replace("/curriculum");else if(location.pathname==="/"&&m.indexOf(h)>=0)location.replace("/curriculum#"+h)}go();addEventListener("hashchange",go)})()`;

const lessons = sections.filter(opens).reduce((n, s) => n + lessonsOf(s).length, 0);

export default function Home() {
  const links = [{ href: "/curriculum", name: "Curriculum" }];
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: forward }} />
      <Nav links={links} menu={<HomeMenu links={links} />} action={<Start className="btn nav-start" />} />
      <main id="top" className="home front airy">
        <Contours cover />
        <Paint />

        {(film.video || process.env.NODE_ENV === "development") && <section className="scene front-film" aria-label="Film"><div className="wrap"><Film /></div></section>}

        <section id="vision" className="scene front-vision" aria-labelledby="vision-name"><div className="wrap">
          <h2 id="vision-name">AI will shape every field. Everyone should be able to understand it.</h2>
          <p>For most people, it is still a black box. We are building NeuralGrad to open it.</p>
          <ul role="list" className="tiles">{beliefs.map(([name, text, picture]) => <li key={name}><div><h3>{name}</h3><p>{text}</p></div>{picture === "cat" ? <CatNet /> : <DotTile kind={picture} />}</li>)}</ul>
          <p className="vision-end">The future of AI should not belong only to the people who build it.</p>
        </div></section>

        <section className="scene front-ways" aria-labelledby="ways"><div className="wrap">
          <h2 id="ways">One idea, three ways in.</h2>
          <div className="way way-see">
            <div><h3>See it</h3><p>A neural network learns to tell two spirals apart. Live, in your browser. Add your own points and see how it changes its mind.</p></div>
            <SpiralNet />
          </div>
          <div className="way way-code">
            <div><h3>Code it</h3><p>The same network. The same numbers. Yours to change.</p></div>
            <Code {...np.homeNet} late />
          </div>
          <div className="way way-work">
            <div><h3>Work it out</h3><p>Line 22, for a single weight.</p></div>
            <ByHand task="One weight of neuron 7, before the training. The point (0.229, 0.597) is orange, so y = 1. Only this point counts here." lines={byHand.map(([name, line]) => ({ name: rich(name), line: rich(line) }))} done="This is backpropagation. The program does it for every weight and every point at once." />
          </div>
          <p className="way-from">A look ahead at Deep Learning, which comes next. Open now: <Link href="/linear-algebra/products" prefetch={false}>matrix products</Link>, <Link href="/calculus/chain-rule" prefetch={false}>the chain rule</Link>, <Link href="/calculus/gradient-descent" prefetch={false}>gradient descent</Link> and <Link href="/numpy/arrays" prefetch={false}>NumPy</Link>.</p>
          <div className="deeper"><h3>Go deeper today.</h3><ul role="list">{deeper.map((d) => <li key={d.href}><Link href={d.href} prefetch={false}><b>{d.name}</b><span>{d.text}</span><Arrow /></Link></li>)}</ul></div>
        </div></section>

        <section className="scene front-going" aria-labelledby="going"><div className="wrap">
          <div className="going-head"><h2 id="going">Where NeuralGrad is going.</h2><p>{journey.intro}</p></div>
          <div>
            <ol role="list" className="going">{journey.stops.map((s, i) => {
              // A name that several stages share is shown once, above the first of them. Screen readers hear it for each.
              const shown = s.status !== journey.stops[i - 1]?.status;
              return <li key={s.name} className={`going-${s.status}${shown ? " going-first" : ""}`}>{shown && <span aria-hidden>{stages[s.status]}</span>}<h3><span className="sr">{stages[s.status]}: </span>{s.name}</h3><p>{s.text.replace("{lessons}", String(lessons))}</p></li>;
            })}</ol>
            <Link className="btn quiet big" href="/curriculum">See the curriculum<Arrow /></Link>
          </div>
        </div></section>

        <section className="scene front-end" aria-labelledby="end"><div className="wrap"><h2 id="end">Start with your first idea.</h2><Start className="btn big" arrow /></div><Valley /></section>
      </main>
    </>
  );
}
