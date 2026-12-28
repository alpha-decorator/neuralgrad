import { Dash, Dot, Fig, Pane, T, type V } from "./draw";
import { Arrow } from "./marks";

/* The diagrams of the Pandas Deep dive: what a join, a clock, a window and a new shape do to a table. */

/** A small table: a row of headings, and cells below. `on` marks the ones that matter. */
const Grid = ({ at: [x, y], w, head, rows, on = () => false }: { at: V; w: number[]; head: string[]; rows: (string | number)[][]; on?: (r: number, c: number) => boolean }) => {
  const left = w.map((_, i) => x + w.slice(0, i).reduce((a, b) => a + b, 0)), H = 28;
  return (
    <g className="fig-plain">
      {head.map((h, c) => <T key={c} at={[left[c] + w[c] / 2 - 1, y + 12]} soft>{h}</T>)}
      {rows.flatMap((row, r) => row.map((v, c) => <g key={`${r},${c}`}>
        <rect className={on(r, c) ? "fig-box blue" : "fig-box"} x={left[c]} y={y + 22 + r * H} width={w[c] - 3} height={H - 3} rx={5} />
        <T at={[left[c] + w[c] / 2 - 1, y + 22 + r * H + 17]}>{v}</T>
      </g>))}
    </g>
  );
};

/** One order finds two rows of the same customer. */
export const FanOut = () => (
  <Fig label="On the left, three orders: 1 of customer C1, 2 and 3 of customer C2. On the right, a list of customers in which C1 stands once and C2 twice, with the areas Hill and Port. A line leads from order 1 to its only partner. From each of the orders 2 and 3, two lines lead to the two rows of C2. That makes five lines, so five rows." note="Each line becomes a row of the result. C2 is listed twice, so each of its orders appears twice, with its full amount.">
    <Pane w={340} h={156}>
      <Grid at={[8, 14]} w={[48, 50]} head={["order", "cust."]} rows={[[1, "C1"], [2, "C2"], [3, "C2"]]} on={(r) => r > 0} />
      <Grid at={[232, 14]} w={[46, 54]} head={["cust.", "area"]} rows={[["C1", "Lake"], ["C2", "Hill"], ["C2", "Port"]]} on={(r) => r > 0} />
      {([[0, 0], [1, 1], [1, 2], [2, 1], [2, 2]] as V[]).map(([a, b]) => <Arrow key={`${a}${b}`} from={[110, 48 + a * 28]} to={[226, 48 + b * 28]} tone={a ? "orange" : "ink"} faint={!a} />)}
      <T at={[168, 146]} soft>5 lines, so 5 rows</T>
    </Pane>
  </Fig>
);

/** The last price before each sale. */
export const AsOf = () => {
  const x = (d: number) => 20 + d * 30, step: [number, number, number][] = [[1, 5, 15], [5, 8, 18], [8, 10, 20]], y = (p: number) => 152 - (p - 12) * 11;
  return (
    <Fig label="A time line from day 1 to day 10. The price is a staircase: 15 from day 1, 18 from day 5, and 20 from day 8. Three sales are marked on the line, on days 2, 5 and 9. From each, a dashed line leads up to the stair above it: 15, 18 and 20." note="A price holds until the next one begins. A sale on day 5 already gets the new price, because the day itself counts.">
      <Pane w={330} h={206}>
        <g className="axis"><line style={{ strokeDasharray: "none" }} x1={36} y1={168} x2={322} y2={168} /></g>
        {step.map(([a, b, p]) => <g key={a}><path className="line" d={`M${x(a)} ${y(p)}L${x(b)} ${y(p)}`} /><Dot at={[x(a), y(p)]} tone="blue" r={4} /><T at={[(x(a) + x(b)) / 2 + (b - a > 2 ? 6 : 2), y(p) - 10]}>{p}</T></g>)}
        {([[2, 15], [5, 18], [9, 20]] as V[]).map(([d, p]) => <g key={d}><Dash from={[x(d), 164]} to={[x(d), y(p) + 6]} /><Dot at={[x(d), 168]} tone="orange" /><T at={[x(d), 192]}>day {d}</T></g>)}
      </Pane>
    </Fig>
  );
};

/** One moment, two dates. */
export const TwoClocks = () => {
  const x = (h: number) => 74 + (h - 18) * 17.4, days = (from: number, cut: number, a: string, b: string, y: number) => (
    <g className="fig-plain">
      <rect className="fig-box" x={x(from)} y={y} width={x(cut) - x(from) - 2} height={34} rx={6} /><rect className="fig-box blue" x={x(cut)} y={y} width={x(33) - x(cut)} height={34} rx={6} />
      <T at={[(x(from) + x(cut)) / 2, y + 22]}>{a}</T><T at={[(x(cut) + x(33)) / 2, y + 22]}>{b}</T>
    </g>
  );
  return (
    <Fig label="Two bars below each other show the same stretch of time. On the UTC bar, 30 August changes to 31 August late. On the bar of the town, the change comes five and a half hours earlier. A vertical line marks one order. On the UTC bar it lies in 30 August, at 23:28, and on the bar of the town in 31 August, at 04:58." note="The same moment, read on two clocks. In between, the date changes. So the order counts for Sunday on one clock, and for Monday on the other.">
      <Pane w={340} h={176}>
        <T at={[62, 62]} to="end">UTC</T>{days(18, 24, "30 Aug", "31 August", 40)}
        <T at={[62, 118]} to="end">town</T>
        {<g className="fig-plain"><rect className="fig-box" x={x(18)} y={96} width={x(18.5) - x(18) - 1} height={34} rx={3} /><rect className="fig-box blue" x={x(18.5)} y={96} width={x(33) - x(18.5)} height={34} rx={6} /><T at={[(x(24) + x(33)) / 2, 118]}>31 August</T></g>}
        <Dash from={[x(23.47), 30]} to={[x(23.47), 140]} /><Dot at={[x(23.47), 85]} tone="orange" />
        <T at={[x(23.47), 20]}>23:28</T><T at={[x(23.47), 160]}>04:58</T>
      </Pane>
    </Fig>
  );
};

/** A window of three rows moves down. */
export const Rolling = () => {
  const v = [10, 20, 60, 40, 20], out = ["", "", 30, 40, 40], size = 46, at = (i: number) => 60 + i * size;
  return (
    <Fig label="Five values stand in a row: 10, 20, 60, 40, 20. Brackets below them show the three full windows. The first covers 10, 20, 60, the second 20, 60, 40, the third 60, 40, 20. In the lowest row stand the results below the last value of each window: two gaps, then 30, 40 and 40." note="The result stands at the end of its window, so each day knows only the past. The first two days have no full window yet.">
      <Pane w={330} h={196}>
        <T at={[50, 30]} to="end" soft>cups</T><T at={[50, 172]} to="end" soft>mean</T>
        <g className="fig-plain">
          {v.map((n, i) => <g key={i}><rect className="fig-box" x={at(i)} y={8} width={size - 4} height={34} rx={6} /><T at={[at(i) + size / 2 - 2, 30]}>{n}</T></g>)}
          {[0, 1, 2].map((i) => <rect key={i} className="fig-box blue" x={at(i)} y={58 + i * 28} width={3 * size - 4} height={18} rx={9} />)}
          {out.map((n, i) => <g key={i}><rect className={n ? "fig-box blue" : "fig-box"} x={at(i)} y={150} width={size - 4} height={34} rx={6} />{n && <T at={[at(i) + size / 2 - 2, 172]}>{n}</T>}</g>)}
        </g>
      </Pane>
    </Fig>
  );
};

/** The same four values, wide and long. */
export const WideLong = () => (
  <Fig label="On the left a wide table: weeks 1 and 2 as rows, Park and Harbor as columns, and in the cells 10, 30, 20 and 40. On the right the same four values in a long table with the columns week, stand and cups: 1 Park 10, 2 Park 20, 1 Harbor 30, 2 Harbor 40. The column of the Harbor is marked in the first table, and its two rows in the second." note="Four values, twice. In the first table, the name of the stand is a heading. In the second, it is an ordinary value in a column, so you can filter and group by it.">
    <Pane w={210} h={150} name="Wide"><Grid at={[14, 14]} w={[52, 60, 68]} head={["week", "Park", "Harbor"]} rows={[[1, 10, 30], [2, 20, 40]]} on={(_, c) => c === 2} /></Pane>
    <Pane w={210} h={150} name="Long"><Grid at={[14, 14]} w={[52, 72, 56]} head={["week", "stand", "cups"]} rows={[[1, "Park", 10], [2, "Park", 20], [1, "Harbor", 30], [2, "Harbor", 40]]} on={(r) => r > 1} /></Pane>
  </Fig>
);

/** agg, transform and filter on the same three rows. */
export const ThreeWays = () => (
  <Fig label="A table of three rows: Park 10, Park 30, Harbor 5. agg with sum gives two rows: Park 40, Harbor 5. transform with sum gives three values: 40, 40, 5. filter, with the condition that the sum is above 20, gives two of the original rows: Park 10 and Park 30." note="agg gives one row for each group, transform one for each row, and filter keeps the original rows of some groups.">
    <Pane w={132} h={130} name="The table"><Grid at={[8, 6]} w={[66, 50]} head={["stand", "cups"]} rows={[["Park", 10], ["Park", 30], ["Harbor", 5]]} on={(r) => r < 2} /></Pane>
    <Pane w={132} h={130} name="agg"><Grid at={[8, 6]} w={[66, 50]} head={["stand", "sum"]} rows={[["Park", 40], ["Harbor", 5]]} on={(r) => r < 1} /></Pane>
    <Pane w={132} h={130} name="transform"><Grid at={[36, 6]} w={[60]} head={["sum"]} rows={[[40], [40], [5]]} on={(r) => r < 2} /></Pane>
    <Pane w={132} h={130} name="filter"><Grid at={[8, 6]} w={[66, 50]} head={["stand", "cups"]} rows={[["Park", 10], ["Park", 30]]} on={() => true} /></Pane>
  </Fig>
);
