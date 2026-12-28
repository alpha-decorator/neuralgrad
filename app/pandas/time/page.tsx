import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Rolling, TwoClocks } from "@/components/diagrams/pandas";
import { pdx } from "@/lib/pandas-deep-code";
import { shown } from "@/lib/pandas-deep-shown";

export const metadata: Metadata = { title: "Pandas: Dates and times", description: "Date formats, time zones, resample, rolling windows and shift in Pandas, with formulas, examples and code you run on the page." };

export default function Page() {
  return (
    <Doc book="pandasDeep" at={2} lead="237.80 rupees are still missing. To find them, you want to compare your numbers with the bank week by week. So each order needs its day. That sounds simple, until you see when people seem to drink their tea.">
      <Topic of={2} id="spans">
        <p>The app writes down two times for each line: when the order was placed, and when the line was written. The difference says how long people take to pay.</p>
        <Code {...pdx.pxWait} />
        <h3>Points and spans</h3>
        <p>A date with a time is a point, a <strong>Timestamp</strong>. The distance between two points is a span, a <strong>Timedelta</strong>. You can subtract points, and you can add a span to a point:</p>
        <Shown {...shown.span} />
        <p>From 23:50 to 00:20 are 30 minutes, although the date changes in between. With text, or with hours and minutes alone, this would be a small program of its own.</p>
        <p>To calculate with a span, turn it into an ordinary number. <code>total_seconds()</code> gives all its seconds, and divided by 60, these are minutes. For a column, write <code>.dt</code> before it, as in the program above. <code>.dt.days</code> gives only the full days of each span.</p>
        <h3>3 September or 9 March?</h3>
        <p>In some countries, the day comes first, and in others the month. Pandas can’t know it, and assumes that the month comes first. It doesn’t warn you either:</p>
        <Shown {...shown.format} />
        <p>In a column, Pandas takes the form from the first cell. If 25/09/2026 comes later, it stops with an error, because there is no month 25. But if all the days are 12 or less, nobody notices that every date is wrong.</p>
        <p>Say how the text is written, with <code>format</code>. <code>%d</code> is the day, <code>%m</code> the month and <code>%Y</code> the year with four digits. It is safe, and it is also much faster for large files.</p>
        <h3>Dates that don’t exist</h3>
        <p>September has 30 days. <code>errors=&quot;coerce&quot;</code> turns the 31st, and anything else that isn’t a date, into <code>NaT</code>, “not a time”. It is the gap for dates:</p>
        <Shown {...shown.bad} />
        <p>The last line names the type of the column. <code>datetime64</code> stands for dates with times, and <code>us</code> for microseconds, the smallest step in which they are stored.</p>
        <h3>Exercise</h3>
        <Code {...pdx.pxParse} />
      </Topic>

      <Topic of={2} id="zones">
        <p>At which hours do people order? If you count, you find 93 orders after ten in the evening, and none at noon. For offices that drink tea at work, that is odd. Unless the clock is wrong.</p>
        <Code {...pdx.pxZone} />
        <p><code>.dt.hour</code> takes the hour out of each time, as a number from 0 to 23. In the same way, <code>.dt.year</code>, <code>.dt.month</code>, <code>.dt.day</code> and <code>.dt.minute</code> take out the other parts.</p>
        <h3>UTC</h3>
        <p>The app runs on a computer far away, and it is used in many countries. So it writes all its times in <strong>UTC</strong>, one clock for the whole world. The clocks in India are 5 hours and 30 minutes ahead of it, which is written as +05:30.</p>
        <TwoClocks />
        <p>The Station opens at four in the morning, for the first trains. In UTC, that is half past ten in the evening, of the day before. So its early orders were counted for the wrong day. On Mondays, even for the wrong week.</p>
        <h3>localize and convert</h3>
        <p>These two are often mixed up. A time without a zone is called naive. <code>tz_localize</code> writes a zone beside it, and doesn’t touch the clock time. <code>tz_convert</code> moves the hands to another clock, and the moment stays the same:</p>
        <Shown {...shown.zone} />
        <p><code>pd.to_datetime(…, utc=True)</code> reads and localizes in one step. If you need plain days at the end, take the zone away again with <code>tz_localize(None)</code>, after converting.</p>
        <Note is="Good practice">
          <p>On your own computer, you can use names: <code>tz_convert(&quot;Asia/Kolkata&quot;)</code>. This page doesn’t have the list of names, so we write the distance. Names are better for countries that change their clocks in summer, because they know when it happens.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxTown} />
      </Topic>

      <Topic of={2} id="resample">
        <p>With the right clock, each order gets its true day. This is saved in <code>settled.csv</code>, together with the week, the fee and the net amount. Now you can ask what each day brought.</p>
        <Code {...pdx.pxDaily} />
        <h3>Like groupby, but without holes</h3>
        <p><code>resample</code> forms groups by time. What is the difference from <code>groupby(&quot;day&quot;)</code>? groupby knows only the days that are in the table. resample goes through the calendar:</p>
        <Shown {...shown.quiet} />
        <p>Nothing was sold on 2 and 3 September. With groupby, these days are missing, and a mean over the days would be too high: (50 + 30) / 2 = 40. In truth it is (50 + 0 + 0 + 30) / 4 = 20.</p>
        <h3>The rule</h3>
        <table className="facts">
          <thead><tr><th>Rule</th><th>Period</th></tr></thead>
          <tbody>
            <tr><th><code>&quot;h&quot;</code></th><td>One hour</td></tr>
            <tr><th><code>&quot;D&quot;</code></th><td>One day</td></tr>
            <tr><th><code>&quot;W-SUN&quot;</code></th><td>One week that ends on Sunday, named after this Sunday</td></tr>
            <tr><th><code>&quot;ME&quot;</code></th><td>One month, named after its last day</td></tr>
            <tr><th><code>&quot;7D&quot;</code></th><td>Seven days, counted from the first day in the table</td></tr>
          </tbody>
        </table>
        <p>A week can be named after its first day or its last. <code>W-SUN</code> uses the last, so the first week is called 2026-09-06. The bank uses the Monday, 2026-08-31, and so does the column <code>week</code> in your file. It is the same week, with two names.</p>
        <Note is="Common mistake">
          <p>A sum of nothing is 0, and that is right for money. A mean of nothing is a gap. And if a day is missing because the app was broken, then 0 is wrong too. resample can’t know the difference. You have to.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxQuiet} />
      </Topic>

      <Topic of={2} id="rolling">
        <p>10,980 rupees on Monday, 6,170 on Tuesday, 8,635 on Wednesday. Is the business growing? You can’t see it in single days, because every day has its own luck, and weekends are usually quiet. The mean of the last seven days contains each weekday exactly once.</p>
        <Code {...pdx.pxRolling} />
        <h3>A window that moves along</h3>
        <Eq of={String.raw`m_t = \frac{x_t + x_{t-1} + \dots + x_{t-n+1}}{n}`} where={[["$m_t$", "The moving average on day t."], ["$x_t$", "The value on day t. x with t − 1 is the value of the day before."], ["$n$", "The length of the window, here 7."]]} />
        <p>By hand, with a window of 3 and the values 10, 20, 60, 40, 20: (10 + 20 + 60) / 3 = 30, then (20 + 60 + 40) / 3 = 40, then (60 + 40 + 20) / 3 = 40.</p>
        <Rolling />
        <h3>min_periods and center</h3>
        <Shown {...shown.window} />
        <p>In the second line, <code>min_periods=1</code> lets the window begin with what is there: 10, then (10 + 20) / 2 = 15. In the third, <code>center=True</code> puts the result into the middle of the window. That looks good in a chart of the past, but each value then also contains the day after it.</p>
        <Note is="In machine learning">
          <p>Moving averages are common features for a forecast. Then the window must end <em>before</em> the day that you want to predict. Combine it with <code>shift(1)</code>, which comes next.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxMoving} />
      </Topic>

      <Topic of={2} id="shift">
        <p>The second week brought 49,905 rupees. Whether that is good depends on the week before. For this, both numbers have to stand in the same row.</p>
        <Code {...pdx.pxShift} />
        <h3>Three ways to look back</h3>
        <Shown {...shown.change} />
        <dl className="points">
          <div><dt><code>shift(1)</code></dt><dd>Moves everything down by one row, so the past stands beside the present.</dd></div>
          <div><dt><code>diff()</code></dt><dd>The value minus the one before: 250 − 200 = 50.</dd></div>
          <div><dt><code>pct_change()</code></dt><dd>The same as a share of the value before: 50 / 200 = 0.25, so 25 percent.</dd></div>
        </dl>
        <Eq of={String.raw`g_t = \frac{x_t - x_{t-1}}{x_{t-1}}`} where={[["$g_t$", "The growth at time t."], ["$x_t$", "The value now."], ["$x_{t-1}$", "The value one period before."]]} />
        <p>For the case: (49,905 − 55,015) / 55,015 ≈ −0.093. The second week was about 9 percent weaker than the first.</p>
        <Note is="Common mistake">
          <p>shift counts rows, and not days. If a week is missing, “the row before” is two weeks ago. Sort first, and use resample to fill the holes, and then the rows and the calendar agree.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxGrowth} />
      </Topic>

      <Topic of={2} id="check">
        <p>In the last lesson, 237.80 rupees were missing. You had used the days of the UTC clock. An order of 16 September at five in the morning was counted for the 15th, and so it was charged 3 percent instead of 2. Work out the fees again, with the right days. Will the bank’s number come out?</p>
        <Code {...pdx.pxRemains} />
        <h3>A step in the right direction</h3>
        <p>The difference is larger than before. That is no reason to take the step back. You know why the days are right now, and the old number was only closer by accident: two errors had partly hidden each other.</p>
        <p>244.85 rupees are about a tenth of a percent of the total. Many people would stop here and call it rounding. But you can work out how much rounding can do. A fee that is rounded to 2 decimals is wrong by at most 0.005 rupees. For 561 orders, that is at most 561 · 0.005 ≈ 2.81 rupees. The 244.85 must come from somewhere else.</p>
        <Note is="Good practice">
          <p>Never choose a step because it makes the difference smaller. Choose it because it is correct. Otherwise, you only learn to make differences disappear.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxVisits} />
      </Topic>
    </Doc>
  );
}
