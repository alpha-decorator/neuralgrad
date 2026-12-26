/** A short example inside the text, with what it shows. Examples live in lib/python-shown.ts. */
export const Shown = ({ code, out }: { code: string; out: string }) => (
  <div className="shown"><pre tabIndex={0} aria-label="Example">{code}</pre><div><span>Output</span><pre tabIndex={0} aria-label="Output">{out}</pre></div></div>
);
