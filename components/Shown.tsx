/** A short example inside the text, with what it shows. Without `out`, it is code that is only read. Examples live in lib/python-shown.ts. */
export const Shown = ({ code, out }: { code: string; out?: string }) => (
  <div className="shown"><pre tabIndex={0} aria-label="Example">{code}</pre>{out !== undefined && <div><span>Output</span><pre tabIndex={0} aria-label="Output">{out}</pre></div>}</div>
);
