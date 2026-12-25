import type { Metadata } from "next";
import { Bowl } from "@/components/Bowl";
import { Ceres } from "@/components/Ceres";
import { DrawLine } from "@/components/DrawLine";
import { Guess } from "@/components/Guess";
import { Lab } from "@/components/Lab";
import { Loss } from "@/components/Loss";
import { Nav } from "@/components/Nav";
import { Tex } from "@/components/Tex";
import { houses } from "@/lib/data";
import { formulas as f } from "@/lib/formulas";

export const metadata: Metadata = { title: "Linear regression", description: "Learn linear regression by drawing the line yourself, then breaking it with difficult data." };

// Small pictures of residuals, one for each warning sign.
const signs: { name: string; means: string; dots: [number, number][] }[] = [
  { name: "An arch", means: "The shape is wrong.", dots: [[8, 50], [20, 36], [32, 25], [44, 18], [56, 16], [68, 19], [80, 26], [92, 37], [104, 51]] },
  { name: "Two humps", means: "Something is missing from your data.", dots: [[8, 18], [20, 52], [32, 15], [44, 49], [56, 20], [68, 53], [80, 16], [92, 50], [104, 19]] },
  { name: "A long tail", means: "A few cases pull on the rest.", dots: [[8, 42], [20, 38], [32, 44], [44, 24], [56, 41], [68, 45], [80, 10], [92, 40], [104, 43]] },
  { name: "A fan", means: "Some predictions are less certain.", dots: [[8, 34], [20, 37], [32, 30], [44, 41], [56, 26], [68, 46], [80, 20], [92, 54], [104, 11]] },
  { name: "One lone point", means: "Go and find out why.", dots: [[8, 28], [20, 31], [32, 27], [44, 30], [56, 28], [68, 31], [80, 58], [92, 27], [104, 30]] },
];

const parts = [["guess", "Guess"], ["draw", "Draw"], ["measure", "Measure"], ["history", "History"], ["what-if", "What if"]].map(([id, name]) => ({ href: `#${id}`, name }));

export default function LinearRegression() {
  return (
    <>
      <Nav links={parts} />
      <main id="top">
        <section id="guess" className="scene dark hero">
          <div className="wrap">
            <h1>Linear regression</h1>
            <p className="lead">Fourteen houses have sold. Guess the price of the next one.</p>
            <Guess />
          </div>
        </section>

        <section id="draw" className="scene tint">
          <div className="wrap">
            <header className="head reveal">
              <h2>Now draw the line.</h2>
              <p>Two numbers describe any straight line. Drag its ends to find the pair that fits these houses best.</p>
            </header>
            <div className="reveal"><DrawLine f={{ line: f.line, residual: f.residual }} /></div>
            <details>
              <summary>See the houses as a table</summary>
              <table>
                <thead><tr><th>Size, sq ft</th><th>Price</th></tr></thead>
                <tbody>{houses.map((h) => <tr key={h.x}><td>{h.x.toLocaleString("en-US")}</td><td>${h.y}k</td></tr>)}</tbody>
              </table>
            </details>
          </div>
        </section>

        <section id="measure" className="scene">
          <div className="wrap">
            <header className="head reveal">
              <h2>Give every line a score.</h2>
              <p>The score is called the loss. Lower is better. Tap any part of the formula to see what it does.</p>
            </header>
            <div className="reveal">
              <Loss f={{ L: f.L, mean: f.mean, sum: f.sum, y: f.y, yhat: f.yhat, minus: f.minus, open: f.open, close: f.close, square: f.square }} />
            </div>

            <header className="head second reveal">
              <h2>Then find the lowest one.</h2>
              <p>The best line always passes through the average house. Pin it there, turn it, and watch the loss.</p>
            </header>
            <div className="reveal"><Bowl /></div>

            <div className="exact reveal">
              <div>
                <h3>For a straight line, there’s a shortcut</h3>
                <p>This formula lands on the bottom in one step. The bar over a letter means its average. The math part will show where it comes from.</p>
                <p>Neural networks have no such shortcut, so they walk downhill a step at a time. That is gradient descent, and it comes next.</p>
              </div>
              <Tex html={f.best} />
            </div>
          </div>
        </section>

        <section id="history" className="scene dark">
          <div className="wrap">
            <header className="head reveal">
              <h2>It once helped find a lost world.</h2>
              <p>Drag through 1801 and follow Ceres, the first asteroid ever discovered and now classed as a dwarf planet.</p>
            </header>
            <Ceres />
            <dl className="dates">
              <div><dt>1805</dt><dd>Adrien-Marie Legendre publishes the method of least squares.</dd></div>
              <div><dt>1809</dt><dd>Gauss publishes his own version and says he has used it since 1795. A bitter argument over credit follows.</dd></div>
              <div><dt>1886</dt><dd>Francis Galton finds that very tall parents tend to have children closer to average. He calls it regression.</dd></div>
            </dl>
            <p className="fine">The drawing is simplified and not to scale. Historians still debate how much of the Ceres work relied on least squares.</p>
          </div>
        </section>

        <section id="what-if" className="scene tint">
          <div className="wrap">
            <header className="head reveal">
              <h2>Real data won’t be this kind.</h2>
              <p>A computer will fit a line to anything and never warn you. Predict what happens to each dataset, then find out.</p>
            </header>
            <Lab f={f} />
            <p className="fine">All house data on this page is simulated so that each problem is easy to see.</p>
          </div>
        </section>

        <section className="scene dark close">
          <div className="wrap">
            <header className="head reveal"><h2>Before you trust a line, look at what it missed.</h2></header>
            <ul className="signs">
              {signs.map((s) => (
                <li key={s.name}>
                  <svg viewBox="0 0 112 64" aria-hidden><line x1="0" x2="112" y1="33" y2="33" />{s.dots.map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.2" />)}</svg>
                  <strong>{s.name}</strong><span>{s.means}</span>
                </li>
              ))}
            </ul>
            <p className="next">The code and math parts of this lesson come later, after the Pre-ML chapter.</p>
          </div>
        </section>
      </main>
    </>
  );
}
