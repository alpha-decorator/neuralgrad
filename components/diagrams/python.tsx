import type { ReactNode } from "react";
import { Dash, Dot, Fig, Pane, Ruled, T, graph, plane, range, path, type V } from "./draw";
import { Arrow } from "./marks";

/* The diagrams of the Python Deep dive: what stands where in memory, and in which order things run. */

/** A box with a name on top and lines below it. `shade` marks the box that matters. */
const Card = ({ at: [x, y], w, title, lines = [], shade }: { at: V; w: number; title: string; lines?: string[]; shade?: boolean }) => {
  const h = 34 + lines.length * 21 + (lines.length ? 6 : 0);
  return <g className="fig-plain">
    <rect className={shade ? "fig-box blue" : "fig-box"} x={x} y={y} width={w} height={h} rx={11} />
    <T at={[x + 13, y + 22]} to="start">{title}</T>
    {lines.map((l, i) => <T key={l} at={[x + 13, y + 45 + i * 21]} to="start" soft>{l}</T>)}
  </g>;
};
const Small = ({ at, children, to = "middle" }: { at: V; children: ReactNode; to?: "start" | "middle" | "end" }) => <T at={at} to={to} soft>{children}</T>;

/** One plan, two stands built from it. */
export const PlanAndObjects = () => (
  <Fig label="On top, the class Stand with its methods __init__, sell and takings. Two arrows lead down to two objects. The first has the name Station, the price 15 and 0 cups. The second has the name Park, the price 20 and 5 cups." note="The class stands there once, with its methods. Each object has only its own values. Station and Park share the methods, but not the numbers.">
    <Pane w={340} h={262}>
      <Card at={[95, 4]} w={150} title="class Stand" lines={["__init__", "sell", "takings"]} shade />
      <Arrow from={[135, 108]} to={[84, 156]} tone="ink" /><Arrow from={[205, 108]} to={[256, 156]} tone="ink" />
      <Card at={[4, 158]} w={156} title="station" lines={["name = \"Station\"", "price = 15", "cups = 0"]} />
      <Card at={[180, 158]} w={156} title="park" lines={["name = \"Park\"", "price = 20", "cups = 5"]} />
    </Pane>
  </Fig>
);
/** Three names, two objects. */
export const NamesAndObjects = () => (
  <Fig label="Three names on the left and two objects on the right. The names park and garden both point to the same object, with the name Park and 26 cups. The name other points to a second object, with the name Park and 0 cups." note="Names stand on the left, and objects on the right. `garden.cups = 26` follows the arrow of garden, and changes the object that park points to as well.">
    <Pane w={340} h={196}>
      {["park", "garden", "other"].map((n, i) => <T key={n} at={[66, [35, 75, 155][i]]} to="end">{n}</T>)}
      <Arrow from={[78, 30]} to={[168, 42]} /><Arrow from={[78, 70]} to={[168, 58]} /><Arrow from={[78, 150]} to={[168, 150]} tone="ink" />
      <Card at={[174, 8]} w={160} title="a Stand" lines={["name = \"Park\"", "cups = 26"]} shade />
      <Card at={[174, 108]} w={160} title="a Stand" lines={["name = \"Park\"", "cups = 0"]} />
    </Pane>
  </Fig>
);
/** The search for a method, from the object up to the parent. */
export const Lookup = () => (
  <Fig label="The search for station.sell. First the object station, which has only the values name, cups and beans. Then its class CoffeeStand, which has a method sell: found. The parent Stand, which also has a method sell, is not reached. A second search, for station.takings, goes on to the parent Stand and finds it there." note="Python walks upward, and takes the first match. `sell` is found in the class CoffeeStand, so the one of Stand is hidden. `takings` is found only in the parent.">
    {[["station.sell(4)", 1], ["station.takings()", 0]].map(([call, stop]) => (
      <Pane key={call} w={250} h={282} name={`\`${call}\``}>
        <Card at={[4, 4]} w={170} title="class Stand" lines={["sell", "takings"]} shade={stop === 0} />
        <Card at={[4, 122]} w={170} title="class CoffeeStand" lines={["sell"]} shade={stop === 1} />
        <Card at={[4, 219]} w={170} title="station" lines={["cups, beans"]} />
        <Arrow from={[89, 217]} to={[89, 186]} tone="ink" />{stop === 0 && <Arrow from={[89, 120]} to={[89, 90]} tone="ink" />}
        <Small at={[184, 254]} to="start">1: no</Small><Small at={[184, 158]} to="start">{stop === 1 ? "2: yes" : "2: no"}</Small>{stop === 0 && <Small at={[184, 50]} to="start">3: yes</Small>}
      </Pane>
    ))}
  </Fig>
);
/** The business asks its stands. */
export const Delegation = () => (
  <Fig label="The object shop of the class Business stands above two stands. It asks each of them for its takings. The Station answers 60 and the Park answers 60. The shop returns 120." note="The business knows its stands, but not their prices. It asks each one with `takings()`, and adds the answers.">
    <Pane w={340} h={218}>
      <Card at={[85, 4]} w={170} title="shop, a Business" lines={["takings() → 120"]} shade />
      <Arrow from={[120, 67]} to={[70, 146]} tone="ink" /><Arrow from={[98, 146]} to={[148, 67]} />
      <Arrow from={[192, 67]} to={[242, 146]} tone="ink" /><Arrow from={[270, 146]} to={[220, 67]} />
      <Small at={[72, 104]} to="end">takings()?</Small><T at={[134, 122]}>60</T><T at={[206, 122]}>60</T><Small at={[268, 104]} to="start">takings()?</Small>
      <Card at={[4, 150]} w={156} title="Station" lines={["4 cups, price 15"]} />
      <Card at={[180, 150]} w={156} title="Park" lines={["3 cups, price 20"]} />
    </Pane>
  </Fig>
);
/** Who is running: the program or the generator? */
export const Paused = () => (
  <Fig label="Two columns, the program on the left and the generator on the right, with time running downward. The program calls next. The generator prints begin and yields 2, and then it pauses. The program prints 2 and calls next again. The generator goes on after the yield, makes start 1 and yields 1. Then it pauses again." note="Time runs downward, and only one side is working at any moment. While the program prints, the generator waits at its `yield`, and `start` keeps its value.">
    <Pane w={340} h={270}>
      <T at={[72, 18]}>Program</T><T at={[262, 18]}>Generator</T>
      <Dash from={[72, 70]} to={[72, 142]} />
      {([[["next(steps)"], ["print(\"begin\")", "yield 2"], ["2", "start = 2"]], [["print(2)", "next(steps)"], ["start = start - 1", "yield 1"], ["1", "start = 1"]]] as string[][][]).map(([call, work, [value, state]], i) => { const y = 32 + i * 116; return <g key={i} className="fig-plain">
        <rect className="fig-box" x={8} y={y} width={128} height={12 + call.length * 20} rx={9} />{call.map((l, k) => <T key={l} at={[72, y + 20 + k * 20]} soft>{l}</T>)}
        <rect className="fig-box blue" x={192} y={y + 8} width={140} height={52} rx={9} />{work.map((l, k) => <T key={l} at={[262, y + 28 + k * 20]} soft>{l}</T>)}
        <Arrow from={[138, y + 10 + call.length * 6]} to={[190, y + 22]} tone="ink" /><Arrow from={[190, y + 54]} to={[78, y + 88]} /><T at={[122, y + 96]}>{value}</T>
        <Small at={[262, y + 86]}>paused, {state}</Small>
      </g>; })}
    </Pane>
  </Fig>
);
/** A decorator puts one function inside another. */
export const Wrapped = () => (
  <Fig label="A large box, the wrapper, contains a small box, the original bill. The call bill(2) enters the wrapper, goes on into the original function and comes out as 30. The wrapper prints the result, and hands 30 back to the caller." note="After `@loud`, the name bill belongs to the outer box. Every call has to go through the wrapper to reach the original function.">
    <Pane w={340} h={176}>
      <rect className="fig-box" x={74} y={8} width={192} height={160} rx={14} /><T at={[170, 32]}>wrapper</T>
      <Card at={[112, 58]} w={116} title="original bill" lines={["2 * 15"]} shade />
      <Arrow from={[52, 78]} to={[108, 78]} tone="ink" /><Arrow from={[232, 78]} to={[290, 78]} />
      <T at={[26, 83]}>bill(2)</T><T at={[308, 83]}>30</T><Small at={[170, 148]}>print the result</Small>
    </Pane>
  </Fig>
);
/** The model with a bend, as boxes and as a curve. */
export function Bend() {
  const s = plane([0, 4], [0, 80], 66, 2, 34), f = (x: number) => 50 + 10 * x - 20 * Math.max(0, x - 2);
  const box = (x: number, y: number, t: string, blue = false) => <g key={`${x}${y}`} className="fig-plain"><rect className={blue ? "fig-box blue" : "fig-box"} x={x} y={y} width={62} height={32} rx={9} /><T at={[x + 31, y + 21]}>{t}</T></g>;
  return (
    <Fig label="First picture, the way of the input 3 through the model: the first layer gives 3 and 1, ReLU leaves both, and the second layer gives 60. Second picture, the output of the model for inputs from 0 to 4: the curve rises from 50 to 70 at the input 2, and then falls back to 50." note="In the first picture, the number 3 goes through the model from the left to the right. The second picture shows the output for every input. The bend is where the second value inside starts to be positive.">
      <Pane w={340} h={150} name="The way of the input 3">
        <T at={[14, 74]}>3</T><Arrow from={[24, 66]} to={[52, 42]} tone="ink" /><Arrow from={[24, 74]} to={[52, 98]} tone="ink" />
        {box(54, 22, "3")}{box(54, 88, "1")}<Small at={[85, 146]}>first</Small>
        <Arrow from={[118, 38]} to={[144, 38]} tone="ink" /><Arrow from={[118, 104]} to={[144, 104]} tone="ink" />
        {box(146, 22, "3", true)}{box(146, 88, "1", true)}<Small at={[177, 146]}>ReLU</Small>
        <Arrow from={[210, 40]} to={[238, 64]} tone="ink" /><Arrow from={[210, 102]} to={[238, 78]} tone="ink" />
        {box(240, 55, "60")}<Small at={[271, 146]}>second</Small><Arrow from={[304, 71]} to={[334, 71]} />
      </Pane>
      <Pane w={s.w} h={s.h} name="The output for every input">
        <Ruled s={s} step={1000} /><path className="line" d={path([[0, f(0)], [2, f(2)], [4, f(4)]].map(([a, b]) => s.p([a, b])))} />
        {[1, 2, 3].map((x) => <g key={x}><Dot at={s.p([x, f(x)])} tone="blue" /><T at={[s.p([x, 0])[0], s.p([x, 0])[1] + 18]} soft>{x}</T><T at={[s.p([x, f(x)])[0], s.p([x, f(x)])[1] - 11]}>{f(x)}</T></g>)}
      </Pane>
    </Fig>
  );
}
/** The loss over the weight, with its slope at two places. */
export function Slopes() {
  const s = plane([1, 5], [0, 10.5], 72, 15, 26), f = (w: number) => 2.5 * (w - 3) ** 2, touch = (w: number, d: number) => path([-d, d].map((h) => s.p([w + h, f(w) + 5 * (w - 3) * h])));
  return (
    <Fig label="The loss for weights from 1 to 5, a curve like a valley with its lowest point at the weight 3. At the weight 2, the loss is 2.5 and a line touching the curve falls with the slope −5. At the weight 4, the loss is also 2.5 and the line rises with the slope 5." note="The valley is the loss for every possible weight. At 2 the curve falls, so a larger weight is better. At 4 it rises, so a smaller one is better. Both ways lead to 3.">
      <Pane w={s.w} h={s.h + 12}>
        <Ruled s={s} bare />
        <path className="line" d={graph(s, f, 1, 5)} />
        {[2, 4].map((w) => <g key={w}><path className="lab-tangent" d={touch(w, 0.45)} /><Dot at={s.p([w, f(w)])} /><T at={[s.p([w, 0])[0] + (w < 3 ? -46 : 46), s.p([w, f(w)])[1] + 24]} >{w < 3 ? "slope −5" : "slope 5"}</T></g>)}
        {range(1, 5, 4).map((w) => <T key={w} at={[s.p([w, 0])[0], s.p([w, 0])[1] + 20]} soft>{w}</T>)}
        <Small at={[s.p([3, 0])[0], 22]}>loss</Small><Dot at={s.p([3, 0])} tone="green" />
      </Pane>
    </Fig>
  );
}
/** The five steps of training, in a ring. */
export function Cycle() {
  const steps: [string, string, V][] = [["clear", "zero_grad()", [170, 34]], ["predict", "model(x)", [276, 104]], ["measure", "loss", [262, 208]], ["gradients", "one per weight", [78, 208]], ["step", "move weights", [64, 104]]];
  return (
    <Fig label="Five boxes in a ring, connected by arrows in one direction. Clear the old gradients. Predict with the model. Measure the loss. Find the gradients. Take a step, which moves the weights. Then it begins again with the next batch." note="One turn of the ring is one batch. When all the batches have been used, one epoch is over.">
      <Pane w={340} h={244}>
        {steps.map(([a, b, [x, y]], i) => { const [, , [u, v]] = steps[(i + 1) % 5], half = 62, dx = u - x, dy = v - y, cut = (sx: number) => Math.min(Math.abs((half + 4) / (dx || 1e-6)), Math.abs(28 / (dy || 1e-6))) * sx; return <g key={a} className="fig-plain">
          <rect className={i === 4 ? "fig-box blue" : "fig-box"} x={x - half} y={y - 24} width={half * 2} height={48} rx={11} /><T at={[x, y - 4]}>{a}</T><Small at={[x, y + 15]}>{b}</Small>
          <Arrow from={[x + dx * cut(1), y + dy * cut(1)]} to={[u - dx * cut(1), v - dy * cut(1)]} tone="ink" />
        </g>; })}
        <T at={[170, 128]}>next batch</T>
      </Pane>
    </Fig>
  );
}
