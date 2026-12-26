// Python, away from the page: a loop that never ends can be stopped by ending this worker.
const base = `/pyodide/${new URL(location.href).searchParams.get("v")}/`;
const ready = (async () => {
  const [{ loadPyodide }, harness] = await Promise.all([
    import(`${base}pyodide.mjs`),
    fetch("/py/harness.py").then((r) => { if (!r.ok) throw new Error("harness"); return r.text(); }),
  ]);
  const py = await loadPyodide({ indexURL: base });
  py.runPython(harness);
  return { py, handle: py.globals.get("handle") };
})();
const loaded = {};
ready.then(() => postMessage({ ready: true }), (e) => postMessage({ failed: String(e) }));
onmessage = async ({ data }) => {
  const { py, handle } = await ready;
  // The libraries are large, so each is loaded only when a page or a program asks for it.
  if (data.load) {
    const name = data.load;
    try { await (loaded[name] ??= py.loadPackage(name, { messageCallback() {} }).then(() => py.globals.get("prepare")(name))); postMessage({ loaded: name }); }
    catch (e) { delete loaded[name]; postMessage({ failed: String(e) }); }
    return;
  }
  try { postMessage({ id: data.id, done: JSON.parse(handle(JSON.stringify(data), (text) => postMessage({ id: data.id, text }))) }); }
  catch (e) { postMessage({ id: data.id, done: { error: { kind: "Broken", line: null, last: "", text: String(e) }, files: {} } }); }
};
