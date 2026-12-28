import { Dash, Dot, Fig, Pane, Ruled, T, Vec, graph, plane, plus, type V } from "./draw";
import { Arrow } from "./marks";

/* The diagrams of the NumPy Deep dive: piles of pictures, memory, windows and what averaging does. */

/** A grid of small squares with a text in each. `on` marks the ones that matter. */
const Cells = ({ at: [x, y], rows, size = 34, on = () => false }: { at: V; rows: (string | number)[][]; size?: number; on?: (r: number, c: number) => boolean }) => (
  <g className="fig-plain">{rows.flatMap((row, r) => row.map((v, c) => <g key={`${r},${c}`}>
    <rect className={on(r, c) ? "fig-box blue" : "fig-box"} x={x + c * size} y={y + r * size} width={size - 3} height={size - 3} rx={6} />
    {v !== "" && <T at={[x + c * size + (size - 3) / 2, y + r * size + size / 2 + 3]}>{v}</T>}
  </g>))}</g>
);

/** The three axes of a pile of pictures. */
export const PileOfPictures = () => (
  <Fig label="Four pictures lie one behind the other, each a little higher and farther to the right. An arrow along the pile is axis 0, the pictures, 40 of them. An arrow down the front picture is axis 1, the rows, 24. An arrow along its lower edge is axis 2, the columns, 32." note="Axis 0 goes through the pile, axis 1 down a picture, and axis 2 along a row. Their sizes are the shape: (40, 24, 32).">
    <Pane w={340} h={236}>
      <g className="fig-plain">{[3, 2, 1, 0].map((i) => <rect key={i} className={i ? "fig-box" : "fig-box blue"} x={78 + i * 24} y={86 - i * 22} width={148} height={104} rx={8} />)}</g>
      <Arrow from={[238, 176]} to={[312, 108]} tone="orange" /><T at={[262, 194]} to="start">axis 0: 40</T><T at={[262, 214]} to="start" soft>pictures</T>
      <Arrow from={[66, 90]} to={[66, 188]} /><T at={[56, 134]} to="end">axis 1</T><T at={[56, 154]} to="end" soft>24 rows</T>
      <Arrow from={[80, 202]} to={[224, 202]} tone="green" /><T at={[152, 226]}>axis 2: 32 columns</T>
    </Pane>
  </Fig>
);

/** Shapes aligned on the right. */
export const Aligned = () => {
  const cases: { name: string; b: (string | number)[]; ok: boolean[]; say: string }[] = [
    { name: "One value per picture", b: [40, 1, 1], ok: [true, true, true], say: "fits: (40, 24, 32)" },
    { name: "A flat row of 40", b: ["", "", 40], ok: [true, true, false], say: "error: 32 meets 40" },
  ];
  return (
    <Fig label="Two pairs of shapes, written below each other and aligned on the right. In the first, 40, 24, 32 stands above 40, 1, 1. All three columns fit. In the second, 40, 24, 32 stands above a single 40, which is below the 32. This column doesn’t fit." note="Compare column by column, from the right. Equal sizes fit, and a 1 fits everything. A missing size counts as 1. The flat row of 40 ends up below the columns, although you meant the pictures.">
      {cases.map((k) => (
        <Pane key={k.name} w={250} h={150} name={k.name}>
          <T at={[62, 34]} to="end" soft>film</T><T at={[62, 78]} to="end" soft>glow</T>
          <Cells at={[74, 12]} size={44} rows={[[40, 24, 32]]} /><Cells at={[74, 56]} size={44} rows={[k.b]} on={(_, c) => k.b[c] !== "" && k.ok[c]} />
          <T at={[139, 124]}>{k.say}</T>
        </Pane>
      ))}
    </Fig>
  );
};

/** A column minus a flat row. */
export const ColumnMinusRow = () => {
  const p = [10, 20, 30];
  return (
    <Fig label="On the left, the predictions 10, 20, 30 stand in a column. On top, the answers 10, 20, 30 stand in a row. Between them lies a grid of all nine differences: 0, −10, −20, then 10, 0, −10, then 20, 10, 0. The three zeros on the diagonal are marked." note="Only the diagonal compares a prediction with its own answer, and there every error is 0. The other six numbers should not exist, and they spoil the mean.">
      <Pane w={320} h={228}>
        <T at={[198, 18]} soft>answers, stretched downward</T>
        <Cells at={[128, 30]} size={48} rows={[p]} />
        <T at={[66, 70]} soft>predictions</T>
        <Cells at={[66, 82]} size={48} rows={p.map((v) => [v])} />
        <Cells at={[128, 82]} size={48} rows={p.map((a) => p.map((b) => (a - b < 0 ? `−${b - a}` : a - b)))} on={(r, c) => r === c} />
      </Pane>
    </Fig>
  );
};

/** A grid and the row of bytes below it. */
export const Strides = () => (
  <Fig label="On top, a grid of 2 rows and 3 columns with the numbers 0 to 5. Below it, the same six numbers in one row, as they lie in memory. A short arrow leads from the 0 to the 1: 2 bytes to the next column. A long arrow leads from the 0 to the 3: 6 bytes to the next row." note="Memory has no rows. The grid is only a way of reading it: jump 2 bytes for the next column, and 6 bytes for the next row.">
    <Pane w={330} h={262}>
      <Cells at={[112, 6]} size={38} rows={[[0, 1, 2], [3, 4, 5]]} on={(r, c) => c === 0 && r < 2} />
      <T at={[165, 108]} soft>in memory, 2 bytes each</T>
      <Cells at={[24, 162]} size={48} rows={[[0, 1, 2, 3, 4, 5]]} on={(_, c) => c === 0 || c === 3} />
      <path className="lab-drop" style={{ fill: "none" }} d="M46 158 C80 118 156 118 188 156" /><Arrow from={[180, 146]} to={[189, 158]} tone="ink" /><T at={[118, 146]}>6 bytes</T>
      <path className="lab-drop" style={{ fill: "none" }} d="M46 212 C58 232 82 232 93 214" /><Arrow from={[88, 222]} to={[94, 211]} tone="ink" /><T at={[70, 248]}>2 bytes</T>
    </Pane>
  </Fig>
);

/** Every place of a window. */
export const Windows = () => {
  const row = [1, 1, 9, 1, 2, 2];
  return (
    <Fig label="A row of six numbers: 1, 1, 9, 1, 2, 2. Below it are four windows of three numbers each: 1 1 9, then 1 9 1, then 9 1 2, then 1 2 2. Each begins one place farther to the right. Beside each stands its median: 1, 1, 2, 2." note="A window of 3 fits at four places. The 9 appears in three of them, but it is never the median, so it disappears.">
      <Pane w={340} h={246}>
        <Cells at={[14, 26]} size={40} rows={[row]} on={(_, c) => c === 2} /><T at={[300, 16]} soft>median</T>
        {[0, 1, 2, 3].map((i) => <g key={i}><Cells at={[14 + i * 40, 84 + i * 40]} size={40} rows={[row.slice(i, i + 3)]} on={(_, c) => i + c === 2} /><T at={[300, 107 + i * 40]}>{[1, 1, 2, 2][i]}</T></g>)}
      </Pane>
    </Fig>
  );
};

/** Pairs of positions, or a block. */
export const PairsOrBlock = () => {
  const grid = [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => r * 4 + c));
  return (
    <Fig label="Two grids with 3 rows and 4 columns. In the first, two cells are marked: row 0, column 1, and row 2, column 3. In the second, four cells are marked: the rows 0 and 2, each in the columns 1 and 3." note="Both use the rows 0 and 2 and the columns 1 and 3. Two lists are read in pairs, and give 2 values. With `np.ix_`, every row meets every column, and you get 4.">
      <Pane w={190} h={130} name="Two lists: pairs"><Cells at={[18, 8]} size={39} rows={grid} on={(r, c) => (r === 0 && c === 1) || (r === 2 && c === 3)} /></Pane>
      <Pane w={190} h={130} name="`np.ix_`: a block"><Cells at={[18, 8]} size={39} rows={grid} on={(r, c) => r !== 1 && c % 2 === 1} /></Pane>
    </Fig>
  );
};

/** The noise of an average. */
export const RootOfN = () => {
  const s = plane([0, 68], [0, 13], 4.1, 13, 34);
  return (
    <Fig label="A curve that falls quickly at first and then slowly. For 1 picture, the noise is 12. For 4 pictures it is 6, for 16 it is 3, and for 64 it is 1.5." note="The horizontal direction is the number of pictures, and the vertical one the noise that is left. The first few pictures help most. After that, every halving costs four times as many.">
      <Pane w={s.w} h={s.h}>
        <g className="axis"><line style={{ strokeDasharray: "none" }} x1={s.p([0, 0])[0]} y1={s.p([0, 0])[1]} x2={s.p([68, 0])[0]} y2={s.p([68, 0])[1]} /></g>
        <path className="line" d={graph(s, (n) => 12 / Math.sqrt(n), 1, 68, 120)} />
        {([[1, 12], [4, 6], [16, 3], [64, 1.5]] as V[]).map(([n, v]) => { const [x, y] = s.p([n, v]); return <g key={n}><Dot at={[x, y]} tone="orange" /><T at={[x + 9, y - 9]} to="start">{v}</T><T at={[x, s.p([0, 0])[1] + 21]} soft>{n}</T></g>; })}
      </Pane>
    </Fig>
  );
};

/** The highest point of 5000 empty pictures, counted in bins of 3 from 24 to 63. The counts are those of ndLuck. */
const LUCK = [2, 35, 496, 1262, 1431, 958, 470, 213, 92, 21, 15, 4, 1];
export const Luck = () => {
  const x = (v: number) => 14 + (v - 24) * 4, base = 158;
  return (
    <Fig label="A histogram of the highest point in 5000 empty pictures. Most of them lie between 30 and 48, with the peak at about 38. Above 54 there are hardly any. A dashed line stands at 60. The 16 points that you found lie to the right of it, between 69 and 101." note="The bars are 5000 empty pictures, and the orange dots are your 16. The worst accidents of the noise end where your points begin.">
      <Pane w={340} h={190}>
        <g className="fig-plain">{LUCK.map((n, i) => <rect key={i} className="fig-box blue" x={x(24 + i * 3) + 1} y={base - (n / 1431) * 120} width={10} height={(n / 1431) * 120} />)}</g>
        <g className="axis"><line style={{ strokeDasharray: "none" }} x1={8} y1={base} x2={332} y2={base} /></g>
        <Dash from={[x(60), 26]} to={[x(60), base]} /><T at={[x(60), 18]}>60</T>
        {[101.2, 87, 98.5, 89, 80, 86.5, 70, 77.5, 88, 88, 87.5, 70, 87.5, 69.5, 83.5, 90.5].map((v, i) => <Dot key={i} at={[x(v), base - 9 - (i % 4) * 9]} tone="orange" r={3.4} />)}
        {[30, 45, 75, 90].map((v) => <T key={v} at={[x(v), base + 21]} soft>{v}</T>)}
      </Pane>
    </Fig>
  );
};

/** The line of least squares, and the error of each point. The numbers are those of ndFit. */
export const Closest = () => {
  const s = plane([-0.3, 3.6], [0, 3.5], 76, 84, 14), y = (t: number) => 0.6 * t + 1.1;
  return (
    <Fig label="Four points on a plane: 1 at time 0, 2 at time 1, 2 at time 2 and 3 at time 3. A rising line passes between them. An upright piece joins each point with the line. These are the errors: 0.1, −0.3, 0.3 and −0.1." note="The dots are measurements, and the line is 0.6 · t + 1.1. The orange pieces are the errors, always measured straight up or down. The line lies too high at two points, and too low at the other two.">
      <Pane w={s.w} h={s.h + 22}>
        <g className="axis"><line style={{ strokeDasharray: "none" }} x1={s.p([-0.3, 0])[0]} y1={s.p([0, 0])[1]} x2={s.p([3.6, 0])[0]} y2={s.p([0, 0])[1]} /></g>
        <path className="line" d={graph(s, y, -0.2, 3.5)} />
        {([[0, 1, "0.1"], [1, 2, "−0.3"], [2, 2, "0.3"], [3, 3, "−0.1"]] as [number, number, string][]).map(([t, v, e]) => { const a = s.p([t, v]), b = s.p([t, y(t)]), up = v > y(t); return <g key={t}>
          <line style={{ stroke: "var(--orange)", strokeWidth: 3 }} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} /><Dot at={a} r={4} />
          <T at={[a[0], a[1] + (up ? -13 : 23)]}>{e}</T><T at={[a[0], s.p([0, 0])[1] + 20]} soft>{t ? t : "t = 0"}</T></g>; })}
      </Pane>
    </Fig>
  );
};

/** The four points of ndCloud and the two eigenvectors, each as long as the standard deviation in its direction. */
export const Cloud = () => {
  const s = plane([-2.9, 2.9], [-2.5, 2.5], 50), long = Math.sqrt(3), short = Math.sqrt(1 / 3);
  return (
    <Fig label="Four points around the center of a plane: (2, 1), (1, 2), (−2, −1) and (−1, −2). A long arrow points from the center to the upper right, between the first two points. A short arrow points to the upper left. The variance is 6 along the long one, and 0.67 along the short one." note="Each arrow is an eigenvector. We drew it as long as the standard deviation in its direction, √6 ≈ 2.4 and √0.67 ≈ 0.8. The cloud is long in one direction and narrow in the other.">
      <Pane w={s.w} h={s.h}>
        <Ruled s={s} />
        {([[2, 1], [1, 2], [-2, -1], [-1, -2]] as V[]).map((v) => <Dot key={`${v}`} at={s.p(v)} />)}
        <Vec s={s} to={[long, long]} /><Vec s={s} to={[-short, short]} tone="green" />
        <T at={plus(s.p([long, long]), [8, -8])} to="start">6</T><T at={plus(s.p([-short, short]), [-8, -8])} to="end">0.67</T>
      </Pane>
    </Fig>
  );
};

/** A matrix as a sum of layers. */
export const Layers = () => (
  <Fig label="A large square, the picture, equals a sum of layers. Each layer is a strength, times a tall narrow column, times a flat wide row. The strengths s1, s2, s3 become smaller." note="One column times one row already fills a whole picture. The first layer has the largest strength and gives the broad pattern. Each further one adds finer details.">
    <Pane w={340} h={150}>
      <g className="fig-plain">
        <rect className="fig-box blue" x={6} y={34} width={84} height={66} rx={6} />
        {[0, 1].map((i) => <g key={i}><rect className="fig-box" x={136 + i * 104} y={34} width={12} height={66} rx={4} /><rect className="fig-box" x={154 + i * 104} y={34} width={56} height={12} rx={4} /></g>)}
      </g>
      <T at={[104, 73]}>=</T><T at={[123, 73]}>s₁</T><T at={[212, 73]}>+</T><T at={[228, 73]}>s₂</T><T at={[325, 73]}>+ …</T>
      <T at={[48, 124]} soft>picture</T><T at={[172, 124]} soft>layer 1</T><T at={[276, 124]} soft>layer 2</T>
    </Pane>
  </Fig>
);

/** Windows that travel with the thing. */
export const Follow = () => {
  const at: V[] = [[30, 32], [56, 48], [82, 64]];
  return (
    <Fig label="Three pictures in a row. A small mark stands farther to the right and lower in each. A square window around it moves along. Below, the three windows lie on top of each other, and in each the mark is in the middle." note="In the pictures, the mark moves. In the windows, it stands still, so the mean of the windows makes it stronger, and the noise weaker.">
      <Pane w={340} h={214}>
        <g className="fig-plain">{at.map((p, i) => <g key={i}><rect className="fig-box" x={4 + i * 114} y={6} width={104} height={92} rx={8} /><rect className="fig-box blue" x={4 + i * 114 + p[0] - 16} y={6 + p[1] - 16} width={32} height={32} rx={4} /></g>)}</g>
        {at.map((p, i) => <g key={i}><Dot at={[4 + i * 114 + p[0], 6 + p[1]]} tone="orange" r={4} /><Arrow from={[56 + i * 114, 106]} to={[152 + i * 18, 140]} tone="ink" faint /></g>)}
        <g className="fig-plain">{[2, 1, 0].map((i) => <rect key={i} className={i ? "fig-box" : "fig-box blue"} x={148 + i * 7} y={158 - i * 7} width={44} height={44} rx={5} />)}</g>
        <Dot at={[170, 180]} tone="orange" r={5} /><T at={[216, 186]} to="start" soft>their mean</T>
      </Pane>
    </Fig>
  );
};
