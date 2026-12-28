import { Dash, Dot, Fig, Pane, T, path, range, r1, type V } from "./draw";
import { Arrow } from "./marks";

/* The diagrams of the Matplotlib Deep dive: the parts of a figure, two scales, bumps and cuts. */

/** The parts of a figure, with their names. */
export const Anatomy = () => (
  <Fig label="A figure as a large frame, with one chart, the axes, inside it. Arrows point to the parts: the title above the chart, the spine, which is its frame, a tick on the y axis, the label of the x axis, and a line in the chart." note="The outer frame is the figure, the sheet of paper. The inner one is an axes, a single chart. Everything else belongs to this axes.">
    <Pane w={340} h={282}>
      <g className="fig-plain"><rect className="fig-box" x={4} y={24} width={332} height={250} rx={10} /><rect className="fig-box blue" x={78} y={84} width={176} height={132} rx={2} /></g>
      <T at={[8, 16]} to="start">fig: the figure</T>
      <T at={[166, 62]}>Title</T><T at={[166, 252]}>Hour</T>
      <path className="line" d="M88 196L124 190L152 104L186 192L244 198" />
      {[108, 150, 192].map((y, i) => <g key={y}><line className="lab-drop" style={{ strokeDasharray: "none" }} x1={72} y1={y} x2={78} y2={y} /><T at={[66, y + 4]} to="end">{[12, 8, 4][i]}</T></g>)}
      {[110, 166, 222].map((x, i) => <g key={x}><line className="lab-drop" style={{ strokeDasharray: "none" }} x1={x} y1={216} x2={x} y2={222} /><T at={[x, 234]}>{6 + i}</T></g>)}
      <T at={[264, 66]} to="start" soft>title</T><Arrow from={[260, 62]} to={[188, 59]} faint />
      <T at={[272, 112]} to="start" soft>spine</T><Arrow from={[268, 108]} to={[257, 108]} faint />
      <T at={[272, 160]} to="start" soft>line</T><Arrow from={[268, 156]} to={[178, 164]} faint />
      <T at={[272, 214]} to="start" soft>ticks</T><Arrow from={[268, 212]} to={[232, 226]} faint />
      <T at={[272, 256]} to="start" soft>label</T><Arrow from={[268, 250]} to={[188, 248]} faint />
      <T at={[88, 104]} to="start">ax</T>
    </Pane>
  </Fig>
);

/** The same two series on two pairs of scales. */
export const TwoScales = () => {
  const tea = [90, 84, 80, 74, 70], rent = [40, 41, 43, 44, 46], x = (i: number) => 52 + i * 34;
  const pane = (name: string, [a, b]: V, [c, d]: V) => {
    const y = (v: number, lo: number, hi: number) => 132 - ((v - lo) / (hi - lo)) * 108;
    return (
      <Pane w={250} h={170} name={name}>
        <g className="axis"><line style={{ strokeDasharray: "none" }} x1={42} y1={136} x2={198} y2={136} /></g>
        <path className="line" d={path(tea.map((v, i) => [x(i), y(v, a, b)]))} /><path className="line" style={{ stroke: "var(--orange)" }} d={path(rent.map((v, i) => [x(i), y(v, c, d)]))} />
        <T at={[34, 28]} to="end">{b}</T><T at={[34, 134]} to="end">{a}</T><T at={[206, 28]} to="start">{d}</T><T at={[206, 134]} to="start">{c}</T>
        <T at={[42, 158]} to="start" soft>cups (left)</T><T at={[204, 158]} to="end" soft>rent (right)</T>
      </Pane>
    );
  };
  return (
    <Fig label="Two pictures of the same numbers. The cups fall from 90 to 70, and the rent rises from 40 to 46. In the first picture, the left scale goes from 60 to 95 and the right one from 38 to 48, and the lines cross in the middle. In the second, the left scale goes from 0 to 100 and the right one from 0 to 200, and the lines never meet." note="The numbers are the same in both. Whether the lines cross depends only on the scales, and those were chosen by whoever drew the chart.">
      {pane("“Rent overtakes tea”", [60, 95], [38, 48])}{pane("“Nothing happens”", [0, 100], [0, 200])}
    </Fig>
  );
};

/** A smooth curve out of one bump for each value. */
export const Bumps = () => {
  const v = [2, 3, 3.6, 8], X = (x: number) => 14 + x * 28, bump = (x: number, m: number) => Math.exp(-0.5 * (x - m) ** 2) / Math.sqrt(2 * Math.PI) / v.length, Y = (y: number) => 146 - y * 480;
  const curve = (f: (x: number) => number) => path(range(0, 11, 90).map((x) => [r1(X(x)), r1(Y(f(x)))] as V));
  return (
    <Fig label="On a line from 0 to 11 minutes lie four values: 2, 3, 3.6 and 8. Over each stands a small bump. The three bumps on the left overlap. The thick curve is the sum of all four: a high hump at about 3, and a low one at 8." note="Each customer brings one small bump. Where many bumps overlap, their sum is high. This sum is the edge of the violin.">
      <Pane w={340} h={182}>
        {v.map((m) => <path key={m} className="line" style={{ stroke: "var(--orange)", strokeWidth: 1.2 }} d={curve((x) => bump(x, m))} />)}
        <path className="line" d={curve((x) => v.reduce((s, m) => s + bump(x, m), 0))} />
        <g className="axis"><line style={{ strokeDasharray: "none" }} x1={14} y1={150} x2={324} y2={150} /></g>
        {v.map((m) => <Dot key={m} at={[X(m), 150]} r={4} />)}
        {[0, 5, 10].map((m) => <T key={m} at={[X(m), 174]}>{m}</T>)}
      </Pane>
    </Fig>
  );
};

/** A valley from the side, and the same valley from above. */
export const Cuts = () => {
  const X = (x: number) => 170 + x * 40, Y = (z: number) => 128 - z * 11, levels = [1, 4, 9];
  return (
    <Fig label="In the first picture, a valley from the side: the curve z = x². Three level lines cut it at the heights 1, 4 and 9. In the second picture, the same valley from above: three circles around one point, with the numbers 1, 4 and 9. Between 4 and 9 the circles are as far apart as between 1 and 4, although the height grows by 5 instead of 3." note="Cut the valley at a few heights, and look at the cuts from above. That is all that a contour chart does.">
      <Pane w={340} h={152} name="From the side">
        <path className="line" d={path(range(-3.25, 3.25, 60).map((x) => [X(x), Y(x * x)] as V))} />
        {levels.map((z) => <g key={z}><Dash from={[X(-Math.sqrt(z)), Y(z)]} to={[X(Math.sqrt(z)), Y(z)]} /><Dot at={[X(-Math.sqrt(z)), Y(z)]} tone="orange" r={4} /><Dot at={[X(Math.sqrt(z)), Y(z)]} tone="orange" r={4} /><T at={[X(Math.sqrt(z)) + 14, Y(z) + 5]} to="start">{z}</T></g>)}
      </Pane>
      <Pane w={340} h={262} name="From above">
        {levels.map((z) => <g key={z}><circle className="line" style={{ stroke: "var(--orange)", fill: "none" }} cx={170} cy={130} r={Math.sqrt(z) * 40} /><T at={[170 + Math.sqrt(z) * 40 - 5, 135]} to="end">{z}</T></g>)}
        <Dot at={[170, 130]} r={3} />
      </Pane>
    </Fig>
  );
};
