"use client";
import { useState } from "react";
import { Plot } from "../Plot";
import { count, Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

/** 1,000 notes as dots. The share of fakes decides what a beep means. */
export function Beeps() {
  const [f, setF] = useState(20), [guess, setGuess] = useState<number | null>(null), hit = Math.round(f * 0.9), wrong = Math.round((1000 - f) * 0.05), share = hit / (hit + wrong), [won, reset] = useWon(guess !== null && share >= 0.5, true);
  return (
    <Play task={guess === null ? "The machine beeps. How likely is it that the note is fake? Type your guess in percent." : `You guessed ${num(guess, 0)}%. Look at the picture: it is ${num((18 / 67) * 100, 0)}%. Now change how frequent fake notes are, until a beep is right at least half of the time.`} won={won} again={() => { setF(20); setGuess(null); reset(); }}
      tip={guess === null ? "2 of 100 notes are fake. The machine finds 90% of them, and beeps wrongly at 5% of the real ones." : "Orange dots are fake notes, blue dots are real ones for which the machine beeps. The machine itself stays the same."}
      win={<><strong>Now a beep is right at least half of the time.</strong> The border lies between 5 and 6 fake notes in 100. You haven’t improved the machine at all. What a beep means depends on how frequent fake notes are.</>}
      live={guess === null ? [["Fake notes", "20 of 1,000"], ["Real notes", "980 of 1,000"]] : [["Beeps, fake", hit], ["Beeps, real", wrong], ["A beep is right in", `${num(share * 100, 0)}%`]]}>
      {guess === null && <Guess name="Fake, if it beeps" unit="%" onSet={setGuess} />}
      <Plot label={guess === null ? "1,000 notes as dots. 20 of them are fake." : `1,000 notes as dots. ${hit} fake ones and ${wrong} real ones cause a beep.`} height={250} left={12} x={[0, 50]} y={[0, 20]}>
        {(s) => <>{Array.from({ length: 1000 }, (_, i) => { const c = Math.floor(i / 20), r = i % 20, fake = i < f, beep = guess !== null && (fake ? i < hit : i - f < wrong); return <circle key={i} className={fake ? "lab-dot orange" : beep ? "lab-dot" : "lab-was"} cx={s.x(c + 0.5)} cy={s.y(19.5 - r)} r={Math.min(4, (s.x(1) - s.x(0)) * 0.36)} opacity={fake && guess !== null && !beep ? 0.4 : beep || fake ? 1 : 0.3} />; })}</>}
      </Plot>
      <p className="lab-key"><span><i className="over" />Fake</span>{guess !== null && <span><i className="on" />Real, but it beeps</span>}<span><i />Real, no beep</span></p>
      <div className="lab-controls one"><Range name="Fake notes among 1,000" shown={count(f)} value={f} min={10} max={200} step={10} disabled={guess === null} onChange={setF} /></div>
    </Play>
  );
}
