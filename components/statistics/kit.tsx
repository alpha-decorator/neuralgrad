/** Two buttons that move a day or a line by exactly one cup. On a phone, one cup is only 2 or 3 pixels wide, too little for a finger. */
export const OneCup = ({ off, onStep }: { off: boolean; onStep: (by: number) => void }) => (
  <div className="lab-choice"><button className="btn quiet" disabled={off} onClick={() => onStep(-1)}>One cup less</button><button className="btn quiet" disabled={off} onClick={() => onStep(1)}>One cup more</button></div>
);
