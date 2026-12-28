"""Runs a learner's code. Loaded by worker.js in the browser and by scripts/check-code.mjs."""
import ast, base64, builtins, copy, importlib, io, json, linecache, math, os, re, shutil, sys, time, traceback, types

WORK, MOST = "/home/pyodide/work", 20000


class TooMuch(BaseException):
    """The code printed too much, or took too many steps to show."""


# Pictures. The lessons import show from viewer. Only what the learner's own run draws is kept, not what the tests draw.
drawn, runs, charts = [], 0, []


def show(picture):
    """Draws an array: 0 is black and 255 is white. Rows by columns gives gray, and rows by columns by 3 gives color."""
    np = sys.modules.get("numpy")
    if np is None or not isinstance(picture, np.ndarray):
        raise TypeError("show() needs a NumPy array")
    if not (picture.ndim == 2 or (picture.ndim == 3 and picture.shape[2] == 3)):
        raise ValueError(f"show() needs the shape (rows, columns) or (rows, columns, 3), not {picture.shape}")
    if not picture.size or max(picture.shape[:2]) > 400:
        raise ValueError(f"show() can't draw a picture of the shape {picture.shape}")
    a = np.nan_to_num(picture.astype(float)).clip(0, 255).round().astype(np.uint8)
    if a.ndim == 2:
        a = np.repeat(a[:, :, None], 3, axis=2)
    if runs == 1 and len(drawn) < 6:
        drawn.append({"w": a.shape[1], "h": a.shape[0], "data": base64.b64encode(a.tobytes()).decode()})


def prepare(name):
    """Imports a library once it is loaded, so that this doesn't count as the learner's time."""
    import warnings
    # One short line for a program that the learner runs, and nothing while it is being tested.
    warnings.showwarning = lambda m, c, f, line, *_: sys.stderr is not sys.__stderr__ and sys.stderr.write(f"Warning about line {line}: {str(m).strip().splitlines()[0]}\n")
    if name == "numpy":
        import numpy
    elif name == "pandas":
        import pandas as pd
        pd.set_option("display.width", 200, "display.max_columns", 30)
    elif name == "matplotlib":
        os.environ["MPLBACKEND"] = "agg"
        import matplotlib
        import matplotlib.pyplot as plt
        warnings.filterwarnings("ignore", category=matplotlib.MatplotlibDeprecationWarning)
        plt.show = show_charts
        # A box plot is only a heap of lines, so remember what it was made of.
        from matplotlib.axes import Axes
        bxp = Axes.bxp

        def boxes(ax, stats, *args, **kw):
            parts = bxp(ax, stats, *args, **kw)
            for p in (p for group in parts.values() for p in group):
                p.set_gid("box")
            lying = kw.get("orientation") == "horizontal" or kw.get("vert") is False
            ax.boxes = getattr(ax, "boxes", []) + [(lying, [dict(s) for s in stats])]
            return parts
        Axes.bxp = boxes
        fig, ax = plt.subplots()
        fig.savefig(io.BytesIO())
        plt.close("all")


def clean_charts():
    """Every run starts without charts, and with the usual style. Figures are a little smaller than usual, to stay readable on a phone."""
    plt = sys.modules.get("matplotlib.pyplot")
    if plt:
        plt.close("all")
        sys.modules["matplotlib"].rcdefaults()
        plt.rcParams.update({"figure.figsize": (5, 3.4), "figure.constrained_layout.use": True, "backend": "agg"})


def show_charts(*_, **__):
    """plt.show(): sends every open figure to the page."""
    plt = sys.modules["matplotlib.pyplot"]
    for n in plt.get_fignums():
        fig, to = plt.figure(n), io.BytesIO()
        charts.append(look(fig))
        if runs == 1 and len(drawn) < 6:
            fig.savefig(to, format="png", dpi=160)
            w, h = fig.get_size_inches()
            drawn.append({"w": round(w * 100), "h": round(h * 100), "png": True, "data": base64.b64encode(to.getvalue()).decode()})
    plt.close("all")


def table(text):
    """A small table for a test. Rows are separated by |."""
    return sys.modules["pandas"].read_csv(io.StringIO(text.replace("|", "\n")))


def short(v):
    if isinstance(v, str):
        return v
    if hasattr(v, "strftime"):
        return v.strftime("%Y-%m-%d")
    if type(v).__name__ == "datetime64":
        return str(v)[:10]
    v = round(float(v), 10)
    return str(int(v)) if v.is_integer() else f"{v:.4g}"


def look(fig, colors=False):
    """What a figure contains, in words. Two charts with the same description count as equal."""
    from matplotlib.colors import CSS4_COLORS, TABLEAU_COLORS, to_hex
    tones = {h.lower(): n for n, h in {**CSS4_COLORS, **TABLEAU_COLORS}.items()}
    out, axes = [], [a for a in fig.axes if a.get_label() != "<colorbar>"]
    if fig.get_suptitle():
        out.append(f"title of the page: {fig.get_suptitle()}")
    # Charts inside charts, and second scales, belong to the chart that holds them.
    small = [c for a in axes for c in a.child_axes if type(c).__name__ != "SecondaryAxis"]
    for k, ax in enumerate(axes + small, 1):
        if ax in small:
            home = next(a for a in axes if ax in a.child_axes)
            box = home.transAxes.inverted().transform(ax._axes_locator(ax, None).transformed(fig.transFigure).get_points()) if ax._axes_locator else ax.get_position().get_points()
            out.append("--- small chart inside " + (f"chart {axes.index(home) + 1}" if len(axes) > 1 else "the chart") + ": from ({}, {}) to ({}, {})".format(*(short(v) for v in box.ravel())))
        elif len(axes) > 1:
            out.append(f"--- chart {k} of {len(axes)}{standing(ax, axes)}")
        say = out.append
        for c in ax.child_axes:
            if type(c).__name__ == "SecondaryAxis":
                a = "x" if c._orientation == "x" else "y"
                low, high = getattr(ax, f"get_{a}lim")()
                there = c._functions[0]
                say(f"second {a} axis{f' {chr(34)}{c._axis.get_label_text()}{chr(34)}' if c._axis.get_label_text() else ''}: 1 is {short(there(1.0))}, 10 is {short(there(10.0))}")
        for name, text in (("title", ax.get_title()), ("title on the left", ax.get_title("left")), ("title on the right", ax.get_title("right")), ("x label", ax.get_xlabel()), ("y label", ax.get_ylabel())):
            if text:
                say(f"{name}: {text}")
        names = [{p: n for n, p in getattr(a.units, "_mapping", {}).items()} for a in (ax.xaxis, ax.yaxis)]
        # Names that were written by hand, with set_xticks(places, names).
        ticks = [{round(float(p), 6): a.get_major_formatter()(p, i) for i, p in enumerate(a.get_major_locator().locs)} if type(a.get_major_formatter()).__name__ in ("FuncFormatter", "FixedFormatter") and hasattr(a.get_major_locator(), "locs") and not names[k] else {} for k, a in enumerate((ax.xaxis, ax.yaxis))]
        centers = [round(p.get_x() + p.get_width() / 2, 6) for p in ax.patches if hasattr(p, "get_width")], [round(p.get_y() + p.get_height() / 2, 6) for p in ax.patches if hasattr(p, "get_height")]
        for k in (0, 1):
            if ticks[k] and centers[k] and all(c in ticks[k] for c in centers[k]):
                names[k], ticks[k] = ticks[k], {}
        put = lambda v, a: moment(v) if hasattr(v, "strftime") or type(v).__name__ == "datetime64" else names[a].get(v) or names[a].get(round(float(v), 6)) or short(v) if not isinstance(v, str) else v
        tint = lambda c: f" in {tones.get(to_hex(c), to_hex(c))}" if colors else ""
        named = lambda o: f' "{o.get_label()}"' if o.get_label() and not str(o.get_label()).startswith("_") else ""
        for lying, stats in getattr(ax, "boxes", []):
            say(("lying " if lying else "") + "box plot: " + "; ".join(f"{s.get('label', i)}: median {short(s['med'])}, box {short(s['q1'])} to {short(s['q3'])}, whiskers {short(s['whislo'])} to {short(s['whishi'])}" + (", outliers " + " ".join(map(short, s["fliers"])) if len(s["fliers"]) else "") for i, s in enumerate(stats, 1)))
            ticks = [{}, {}]
        for l in ax.lines:
            if l.get_gid() == "box":
                continue
            x, y = list(l.get_xdata()), list(l.get_ydata())
            style = {"--": "dashed line", ":": "dotted line", "-.": "dash-dot line", "None": "markers"}.get(l.get_linestyle(), "line")
            if "steps" in l.get_drawstyle():
                style += {"steps-post": " in steps", "steps-mid": " in steps from the middle"}.get(l.get_drawstyle(), " in steps to the left")
            if l.get_transform() == ax.get_yaxis_transform():
                say(f"level {style} at {short(y[0])}{named(l)}{tint(l.get_color())}")
            elif l.get_transform() == ax.get_xaxis_transform():
                say(f"upright {style} at {put(x[0], 0)}{named(l)}{tint(l.get_color())}")
            else:
                more = " with markers" if style != "markers" and l.get_marker() not in ("None", None, "", " ") else ""
                say(f"{style}{more}{named(l)}: " + ", ".join(f"({put(a, 0)}, {put(b, 1)})" for a, b in zip(x, y)) + tint(l.get_color()))
        for c in ax.collections:
            kind = type(c).__name__
            if kind == "PathCollection":
                say(f"dots{named(c)}: " + ", ".join(f"({put(a, 0)}, {put(b, 1)})" for a, b in c.get_offsets().tolist()) + (tint(c.get_facecolor()[0]) if len(c.get_facecolor()) else ""))
            elif kind == "QuadContourSet":
                say(("colored areas" if c.filled else "contour lines") + " at " + ", ".join(map(short, c.levels)))
                for level, p in zip(c.levels, c.get_paths()):
                    b = p.get_extents() if len(p.vertices) else None
                    say(f"{'area from' if c.filled else 'line'} {short(level)}: " + (f"x from {b.x0:.3g} to {b.x1:.3g}, y from {b.y0:.3g} to {b.y1:.3g}" if b else "nowhere in the chart"))
                if c.labelTexts:
                    say("numbers on the lines")
            elif kind == "LineCollection":
                say("short lines: " + "; ".join(" to ".join(f"({put(a, 0)}, {put(b, 1)})" for a, b in s[[0, -1]]) for s in c.get_segments() if len(s)))
            elif kind == "QuadMesh":
                say("heatmap: " + " / ".join(" ".join(map(short, r)) for r in c.get_array().tolist()))
                middle(c, say)
            elif kind == "PolyCollection" and c.get_array() is not None:
                say(f"hexagons: {len(c.get_array())} cells, up to {short(c.get_array().max())}")
            elif "Poly" in kind:
                b = c.get_paths()[0].get_extents()
                say(f"shaded area{named(c)}: x from {short(b.x0)} to {short(b.x1)}, y from {short(b.y0)} to {short(b.y1)}")
        for box in ax.containers:
            if type(box).__name__ != "BarContainer" or not len(box):
                continue
            flat, bars = box.orientation == "horizontal", []
            at = [(p.get_y(), p.get_height(), p.get_x(), p.get_width()) if flat else (p.get_x(), p.get_width(), p.get_y(), p.get_height()) for p in box]
            touch = len(at) > 1 and all(math.isclose(a[0] + a[1], b[0], abs_tol=1e-6) for a, b in zip(at, at[1:]))
            for (s, w, low, size), p in zip(at, box):
                where = f"{short(s)} to {short(s + w)}" if touch else put(round(s + w / 2, 6), 1 if flat else 0)
                bars.append(f"{where} = {short(size)}" + (f" on top of {short(low)}" if low else "") + tint(p.get_facecolor()))
            say((("lying histogram" if flat else "histogram") if touch else "bars to the right" if flat else "bars") + ("" if touch or math.isclose(at[0][1], 0.8) else f", each {short(at[0][1])} wide") + f"{named(box)}: " + ", ".join(bars))
        for p in ax.patches:
            for way, there, low, size in (("upright", ax.get_xaxis_transform(), "get_x", "get_width"), ("level", ax.get_yaxis_transform(), "get_y", "get_height")):
                if type(p).__name__ == "Rectangle" and p.get_data_transform() == there:
                    at = getattr(p, low)()
                    say(f"{way} band from {short(at)} to {short(at + getattr(p, size)())}{tint(p.get_facecolor())}")
        slices = [p for p in ax.patches if type(p).__name__ == "Wedge"]
        if slices:
            say("pie: " + ", ".join(f"{p.get_label()} = {short((p.theta2 - p.theta1) / 3.6)}%" for p in slices))
        for m in ax.images:
            say("heatmap: " + " / ".join(" ".join(map(short, r)) for r in m.get_array().tolist()))
            low, high = m.get_clim()
            if (low, high) != (m.get_array().min(), m.get_array().max()):
                say(f"colors: from {short(low)} to {short(high)}")
            middle(m, say)
            if colors:
                say(f"colormap: {m.get_cmap().name}")
        for t in ax.texts:
            spot = getattr(t, "xy", None) or t.get_position()
            say(f'text "{t.get_text()}" at ({put(spot[0], 0)}, {put(spot[1], 1)})' + (f", with an arrow" if getattr(t, "arrow_patch", None) else ""))
        for a, axis in (("x", ax.xaxis), ("y", ax.yaxis)):
            step, form = axis.get_major_locator(), axis.get_major_formatter()
            if type(step).__name__ == "MultipleLocator":
                say(f"marks on the {a} axis: every {short(step._edge.step)}")
            if type(step).__name__ in ("DayLocator", "WeekdayLocator", "MonthLocator", "HourLocator"):
                say(f"marks on the {a} axis: {type(step).__name__} {step.rule._rrule._interval} {step.rule._rrule._byweekday or ''}".rstrip())
            if type(form).__name__ in ("StrMethodFormatter", "PercentFormatter", "DateFormatter") or type(form).__name__ == "FuncFormatter" and not hasattr(step, "locs"):
                low, high = sorted(getattr(ax, f"get_{a}lim")())
                say(f"numbers on the {a} axis look like: " + ", ".join(str(form(v, i)) for i, v in enumerate([low, (low + high) / 2, high])))
        for a, named_ticks in zip("xy", ticks):
            if named_ticks:
                plain = [round(p, 6) for p in named_ticks] == list(range(len(named_ticks)))
                say(f"names on the {a} axis: " + ", ".join(n if plain else f"{n} at {short(p)}" for p, n in named_ticks.items()))
        if ax.get_legend():
            say("legend: " + ", ".join(t.get_text() for t in ax.get_legend().get_texts()))
        for a, on, lim, scale in (("x", ax.get_autoscalex_on(), ax.get_xlim(), ax.get_xscale()), ("y", ax.get_autoscaley_on(), ax.get_ylim(), ax.get_yscale())):
            if not on and not ax.images:
                say(f"{a} axis: from {short(lim[0])} to {short(lim[1])}")
            elif lim[0] > lim[1] and not ax.images:
                say(f"{a} axis: turned around")
            if scale != "linear":
                say(f"{a} scale: {scale}")
        if ax.get_aspect() == 1 and not ax.images and not slices:
            say("one unit is equally long on both axes")
        if ax in axes:
            before = [b for b in axes[:axes.index(ax)] if b.get_subplotspec() != ax.get_subplotspec()]
            for a, group in (("x", ax.get_shared_x_axes()), ("y", ax.get_shared_y_axes())):
                if any(group.joined(ax, b) for b in before):
                    say(f"shares its {a} axis with another chart")
        # Asking for the grid lines themselves would build every tick, which takes most of the time of a test.
        if ax.yaxis.get_tick_params().get("gridOn"):
            say("grid")
        if not ax.axison:
            say("axes hidden")
        gone = [s for s in ("top", "right", "bottom", "left") if not ax.spines[s].get_visible()]
        if gone:
            say("frame removed: " + ", ".join(gone))
    return "\n".join(out) or "an empty chart"


def moment(v):
    """A date, with the time if there is one."""
    return str(v).replace("T", " ")[:16].removesuffix(" 00:00")


def standing(ax, axes):
    """Where a chart stands, if the charts of a page aren't all of the same size."""
    spec = ax.get_subplotspec()
    if spec is None:
        return ""
    if any(b is not ax and b.get_subplotspec() == spec for b in axes[:axes.index(ax)]):
        return ", on top of another chart"
    grid, (r, c) = spec.get_gridspec(), (spec.rowspan, spec.colspan)
    span = lambda s: f"{s.start + 1} to {s.stop}" if len(s) > 1 else f"{s.start + 1}"
    out = f", row {span(r)}, column {span(c)}"
    for word, sizes in (("widths", grid.get_width_ratios()), ("heights", grid.get_height_ratios())):
        if len(set(sizes)) > 1:
            out += f", {word} " + ":".join(map(short, sizes))
    return out


def middle(m, say):
    """The value in the middle of a color scale, if it was set by hand."""
    if type(m.norm).__name__ == "TwoSlopeNorm":
        say(f"middle of the colors: {short(m.norm.vcenter)}")
    if type(m.norm).__name__ == "LogNorm":
        say("colors on a log scale")


def chart(f, *args, colors=False):
    """Calls a drawing function with an empty chart, and describes what it drew."""
    plt = sys.modules["matplotlib.pyplot"]
    plt.close("all")
    if f.__code__.co_varnames[:1] == ("fig",):
        fig = plt.figure()
        f(fig, *args)
    else:
        fig, ax = plt.subplots()
        f(ax, *args)
    said = look(fig, colors)
    plt.close("all")
    return Chart(said)


class Chart(str):
    """The description of a chart."""


def frame(v):
    """A table or a column of Pandas."""
    pd = sys.modules.get("pandas")
    return pd is not None and isinstance(v, (pd.DataFrame, pd.Series))


def words(v):
    """A table as the learner sees it."""
    if not len(v):
        return "An empty table" + (f" with the columns {', '.join(map(str, v.columns))}" if hasattr(v, "columns") else "")
    return v.to_string()


def source_of(v):
    """A value as Python code, for the expected results that scripts/wants.mjs writes."""
    if isinstance(v, Chart):
        return f"Chart({str(v)!r})"
    if isinstance(v, tuple) and any(map(frame, v)):
        return "(" + "".join(source_of(x) + ", " for x in v) + ")"
    if frame(v):
        index = bare(list(v.index))
        if hasattr(v, "columns"):
            return f"DataFrame({bare({c: v[c].tolist() for c in v.columns})!r}, index={index!r}, columns={list(v.columns)!r})"
        return f"Series({bare(v.tolist())!r}, index={index!r})"
    return repr(v)


viewer = types.ModuleType("viewer")
viewer.show = show
sys.modules["viewer"] = viewer


def array(v):
    np = sys.modules.get("numpy")
    return np is not None and isinstance(v, np.ndarray)


def bare(v):
    """Single NumPy values as ordinary Python values. Arrays stay arrays."""
    np = sys.modules.get("numpy")
    if np is None:
        return v
    if isinstance(v, np.generic):
        return v.item()
    if type(v) in (list, tuple):
        return type(v)(map(bare, v))
    if type(v) is dict:
        return {bare(k): bare(x) for k, x in v.items()}
    return v


def known():
    """The names that an expected value may use."""
    np = sys.modules.get("numpy")
    pd = sys.modules.get("pandas")
    more = {"Chart": Chart} | ({"DataFrame": pd.DataFrame, "Series": pd.Series, "Timestamp": pd.Timestamp} if pd else {})
    return more if np is None else {**more, "array": np.array, "nan": np.nan, "inf": np.inf, **{t: getattr(np, t) for t in ("uint8", "int32", "int64", "float32", "float64")}}


class Out(io.TextIOBase):
    def __init__(self, send=None):
        self.send, self.text, self.wait, self.size, self.last = send, [], [], 0, 0

    def writable(self):
        return True

    def write(self, s):
        self.text.append(s); self.wait.append(s); self.size += len(s)
        if self.size > MOST:
            self.push()
            raise TooMuch
        if time.monotonic() - self.last > 0.05:
            self.push()
        return len(s)

    def push(self):
        if self.send and self.wait:
            self.send("".join(self.wait))
        self.wait, self.last = [], time.monotonic()

    def all(self):
        return "".join(self.text)


def no_input(*_):
    raise RuntimeError("input() does not work on this page. Put the value in a variable instead.")


FILM = None


def film():
    """The night of the NumPy Deep dive, as a .npy file: 40 pictures of 24 by 32 points. The lessons don't say what is in it."""
    global FILM
    if FILM is None:
        import numpy as np
        r, night = np.random.default_rng(1977), np.zeros((40, 24, 32))
        for y, x, b in zip(r.integers(1, 23, 14), r.integers(1, 31, 14), r.integers(35, 130, 14)):
            for dy, dx, k in ((0, 0, 1), (0, 1, 0.35), (1, 0, 0.35)):
                night[:, min(y + dy, 23), min(x + dx, 31)] += b * k
        night += (45 + 14 * np.sin(np.arange(40) / 5) + r.normal(0, 3, 40))[:, None, None]
        for i, on in enumerate(np.unpackbits(np.array([72, 69, 76, 76, 79], dtype=np.uint8))):
            for dy, dx, k in ((0, 0, 1), (0, 1, 0.8), (0, -1, 0.8), (0, 2, 0.65), (0, -2, 0.65), (-1, 0, 0.7), (1, 0, 0.7)):
                night[i, round(4 + 0.36 * i) + dy, round(4 + 0.58 * i) + dx] += 85 * k * on
        night += r.normal(0, 12, night.shape)
        to = io.BytesIO()
        np.save(to, night.clip(0, 255).round().astype(np.uint8))
        FILM = to.getvalue()
    return FILM


def place(files):
    os.makedirs(WORK, exist_ok=True)
    os.chdir(WORK)
    for f in os.listdir(WORK):
        p = os.path.join(WORK, f)
        shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
    for f, text in files.items():
        if "/" in f:
            os.makedirs(os.path.dirname(f), exist_ok=True)
        if f == "film.npy":
            with open(f, "wb") as h:
                h.write(film())
            continue
        with open(f, "w", encoding="utf-8", newline="") as h:
            h.write(text)


def forget():
    """Every run imports the learner's own modules afresh. The folder with the files comes first when Python looks for one."""
    sys.dont_write_bytecode = True
    if sys.path[:1] != [WORK]:
        sys.path.insert(0, WORK)
    for k, m in list(sys.modules.items()):
        if (getattr(m, "__file__", None) or "").startswith(WORK) or any(str(p).startswith(WORK) for p in getattr(m, "__path__", None) or ()):
            del sys.modules[k]
    importlib.invalidate_caches()


def made(files, name):
    """Text files the code wrote or changed."""
    new = {}
    for f in sorted(os.listdir(WORK)):
        if f == name or not os.path.isfile(os.path.join(WORK, f)):
            continue
        try:
            with open(os.path.join(WORK, f), encoding="utf-8", newline="") as h:
                text = h.read(MOST)
        except (UnicodeDecodeError, OSError):
            continue
        if files.get(f) != text:
            new[f] = text
    return new


def fault(e, name):
    """The error as Python prints it, without the lines that belong to this file."""
    if isinstance(e, TooMuch):
        return {"kind": "TooMuch", "line": None, "last": "", "text": ""}
    tb = e.__traceback__
    while tb and tb.tb_frame.f_code.co_filename != name:
        tb = tb.tb_next
    t = traceback.TracebackException(type(e), e, tb)
    last = "".join(traceback.format_exception_only(type(e), e)).strip().splitlines()[-1]
    if isinstance(e, SyntaxError) and tb is None:
        return {"kind": type(e).__name__, "line": e.lineno, "last": last, "text": "".join(t.format_exception_only())}
    line = None
    while tb:
        if tb.tb_frame.f_code.co_filename == name:
            line = tb.tb_lineno
        tb = tb.tb_next
    return {"kind": type(e).__name__, "line": line, "last": last, "text": "".join(t.format())}


def swap(tree, change):
    """Give top-level names another first value, to see that the code works for that too."""
    left = dict(change)
    for node in tree.body:
        if isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name) and node.targets[0].id in left:
            node.value = ast.copy_location(ast.parse(left.pop(node.targets[0].id), mode="eval").body, node.value)
    return ast.fix_missing_locations(tree)


def execute(source, name, files, out, change=None, tracer=None):
    global runs
    runs += 1
    charts.clear()
    clean_charts()
    place(files)
    with open(name, "w", encoding="utf-8") as h:
        h.write(source)
    linecache.clearcache()
    forget()
    space, err, old = {"__name__": "__main__", "__builtins__": builtins}, None, (sys.stdout, sys.stderr, builtins.input)
    sys.stdout, sys.stderr, builtins.input = out, out, no_input
    try:
        code = compile(swap(ast.parse(source, name), change) if change else source, name, "exec", dont_inherit=True)
        if tracer:
            sys.settrace(tracer)
        exec(code, space)
    except SystemExit:
        pass
    except BaseException as e:
        sys.settrace(None)
        err = fault(e, name)
    finally:
        sys.settrace(None)
        sys.stdout, sys.stderr, builtins.input = old
    out.push()
    return space, err


def same(a, b):
    if frame(a) or frame(b):
        if type(a) is not type(b) or a.shape != b.shape:
            return False
        # Row numbers don't matter, but row names do.
        if b.index.dtype.kind not in "iu" and list(a.index) != list(b.index):
            return False
        if hasattr(b, "columns"):
            return set(a.columns) == set(b.columns) and all(same(a[c].tolist(), b[c].tolist()) for c in b.columns)
        return same(a.tolist(), b.tolist())
    if type(a).__name__ in ("NaTType", "NAType", "float") and type(b) is float and a != a and b != b:
        return True
    if array(a) or array(b):
        np = sys.modules["numpy"]
        if not (array(a) and array(b)) or a.shape != b.shape or (a.dtype.kind == "b") != (b.dtype.kind == "b"):
            return False
        return bool((a == b).all()) if a.dtype.kind in "bUSO" or b.dtype.kind in "USO" else bool(np.isclose(a.astype(float), b.astype(float), rtol=1e-6, atol=1e-7, equal_nan=True).all())
    if isinstance(a, bool) or isinstance(b, bool):
        return a is b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return math.isclose(a, b, rel_tol=1e-6, abs_tol=1e-9)
    if type(a) is not type(b):
        return False
    if isinstance(a, (list, tuple)):
        return len(a) == len(b) and all(same(x, y) for x, y in zip(a, b))
    if isinstance(a, dict):
        return a.keys() == b.keys() and all(same(a[k], b[k]) for k in a)
    return a == b


def value(call, scope):
    """What an expression gives. A case may have lines before it, which prepare something."""
    *lines, last = call.split("\n")
    if not lines:
        return eval(call, scope)
    exec("\n".join(lines), scope)
    return eval(last, scope)


def apart(v):
    """A copy that later cases can't change. Some values, such as generators, can't be copied."""
    try:
        return copy.deepcopy(v)
    except Exception:
        return v


def judge(source, name, files, tests, send=None):
    """Runs the code and every test. Each mark also keeps what was seen, so that two programs can be compared."""
    out = Out(send)
    space, err = execute(source, name, files, out)
    seen_charts = list(charts)
    wrote, marks = made(files, name), []
    if err:
        return err, marks, wrote
    for t in tests:
        scope, text, when, there = space, out.all(), "", wrote
        m = {"ok": False, "call": t["call"], "other": bool(t.get("with") or t.get("files")), "own": bool(t.get("say")), "text": bool(t.get("as")), "hidden": bool(t.get("hidden"))}
        marks.append(m)
        if m["other"]:
            when = "With " + " and ".join([f"{k} = {v}" for k, v in t.get("with", {}).items()] or ["another file"]) + ", "
            quiet, use = Out(), {**files, **t.get("files", {})}
            scope, bad = execute(source, name, use, quiet, t.get("with"))
            text, there = quiet.all(), made(use, name)
            if bad:
                m.update(say=f"{when}your code stopped: {bad['last']}", seen="!" + bad["kind"], broke=bad["kind"])
                continue
        call, old, aside = t["call"], sys.stdout, Out()
        name_it = t.get("as") or call.split("\n")[-1]
        sys.stdout = aside
        try:
            got = bare(apart(value(call, {**scope, "output": text.strip(), "source": source, "wrote": there, "table": table, "chart": chart, "charts": seen_charts})))
        except BaseException as e:
            # A name that the case itself asks for is not written yet. One that is missing inside the learner's code is a mistake there.
            deepest = traceback.extract_tb(e.__traceback__)[-1].filename
            missing = isinstance(e, NameError) and getattr(e, "name", None) and e.name not in scope and deepest != name
            say = t.get("say") or (f"There is no {e.name} yet." if missing else f"{when}{call} stopped with {type(e).__name__}: {e}")
            m.update(say=say, seen="!" + type(e).__name__ + (" None" if "'NoneType'" in str(e) else ""), broke=None if missing else type(e).__name__, why=str(e))
            continue
        finally:
            sys.stdout = old
        m.update(got=got, seen=near(got), printed=bool(aside.all()))
        if "want" not in t:
            m.update(ok=bool(got), say=t["say"])
            continue
        want = eval(t["want"], known())
        ok = same(got, want)
        big = "table(" in t["call"] or "chart(" in t["call"]
        m.update(ok=ok, want=want, say=t.get("say") or ("The result is right." if ok else "The result is different from the expected one.") if big else t.get("say") or (f"{when}{name_it} is {want!r}." if ok else f"{when}{name_it} should be {want!r}, but it is {got!r}."))
    return None, marks, wrote


def near(v):
    """A value as text, with decimals rounded, so that tiny differences don't matter."""
    if frame(v):
        return type(v).__name__ + near([list(map(str, getattr(v, "columns", []))), [] if v.index.dtype.kind in "iu" else list(map(str, v.index)), bare(v.to_numpy().tolist())])
    if array(v):
        return f"array{v.shape}{v.dtype.kind == 'b'}{near(bare(v.ravel().tolist()))}"
    if isinstance(v, float):
        return f"{v:.6g}"
    if isinstance(v, (list, tuple)):
        return type(v).__name__ + "(" + ", ".join(map(near, v)) + ")"
    if isinstance(v, dict):
        return "{" + ", ".join(sorted(f"{k!r}: {near(x)}" for k, x in v.items())) + "}"
    return re.sub(r" at 0x[0-9a-fA-F]+", "", repr(v))


def number(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


KIND = {"int": "a number", "float": "a number", "str": "text", "list": "a list", "dict": "a dictionary", "tuple": "a tuple", "set": "a set", "bool": "True or False", "NoneType": "None", "generator": "a generator"}


def compare_arrays(got, want, open):
    """What went wrong with an array. `open` is False for a private case, so then no sizes are given away."""
    np = sys.modules["numpy"]
    if not array(want):
        return f"The answer should be one value, and yours is a whole array of the shape {got.shape}. Which summary, or which axis, is missing?" if number(want) and open else None
    if not array(got):
        if isinstance(got, (list, tuple)):
            return "The answer should be a NumPy array, and yours is an ordinary Python list or tuple. np.array(...) turns it into one."
        return "The answer should be an array, and yours is a single value. Did a sum or mean use the whole array, when it needed an axis?" if number(got) else None
    if got.shape != want.shape:
        if got.size == want.size:
            return "All the values may be there, but the shape is wrong" + (f": {got.shape} instead of {want.shape}" if open else "") + ". Print the shape after each step."
        if got.ndim != want.ndim:
            return f"Your array has {got.ndim} dimension{'s' * (got.ndim != 1)}, and it should have {want.ndim}. An index or an axis removes a dimension; a slice and keepdims=True keep it."
        return "The size is wrong" + (f": {got.shape} instead of {want.shape}" if open else "") + ". Look at your slices. The end of a slice isn't included."
    if (got.dtype.kind == "b") != (want.dtype.kind == "b"):
        return "The answer should be True or False for each value. Return the comparison itself." if want.dtype.kind == "b" else "Yours is an array of True and False. Use it as a mask to select values, or turn it into numbers."
    if want.dtype.kind in "iuf" and got.dtype.kind in "iuf" and want.size:
        a, b = got.astype(float), want.astype(float)
        if np.isnan(a).any() and not np.isnan(b).any():
            return "There is a nan in your answer. It comes from 0 / 0, or from data that already had a gap. Deal with that case separately."
        if a.ndim == 2 and same(got[::-1], want):
            return "The right rows, upside down."
        if a.ndim == 2 and same(got[:, ::-1], want):
            return "The right values, but left and right are swapped."
        if want.dtype.kind == "f" and same(np.trunc(b), a):
            return "You are close, but the decimals are missing. An array of whole numbers, or //, throws them away."
        wrong = int((~np.isclose(a, b, equal_nan=True)).sum())
        if open and 0 < wrong < want.size:
            return f"The shape is right, and {want.size - wrong} of {want.size} values are too. Compare your result with the expected one, and find what the wrong places have in common."
    return None


def compare_tables(got, want, open):
    """What went wrong with a table or a column."""
    pd = sys.modules["pandas"]
    if not frame(want):
        return "The answer should be one value, and yours is a whole column or table. Which row, or which summary, is missing?" if not isinstance(want, (list, dict)) else "The answer should be an ordinary Python list or dictionary. .tolist() and .to_dict() turn a column into one."
    if not frame(got):
        return "The answer should be a table or a column of Pandas, and yours is something else. Did a summary, or an index, go one step too far?"
    if isinstance(want, pd.DataFrame) != isinstance(got, pd.DataFrame):
        return "The answer should be a table, and yours is a single column. Two pairs of brackets, table[[...]], keep it a table." if isinstance(want, pd.DataFrame) else "The answer should be a single column, and yours is a whole table. Choose the column with one pair of brackets."
    if isinstance(want, pd.DataFrame):
        gone, extra = [c for c in want.columns if c not in got.columns], [c for c in got.columns if c not in want.columns]
        if gone:
            return f"The column {gone[0]!r} is missing." + (f" There is a {extra[0]!r} instead. Names must match exactly." if extra else "")
        if extra:
            return f"There is a column that shouldn't be there: {extra[0]!r}."
    if len(got) != len(want):
        return ("There are too many rows" if len(got) > len(want) else "Some rows are missing") + (f": {len(got)} instead of {len(want)}" if open else "") + ". Look at your condition, or at what you dropped."
    flat = lambda t: sorted(near(r) for r in bare(t.to_numpy().tolist()))
    if want.index.dtype.kind not in "iu" and list(got.index) != list(want.index):
        if sorted(map(str, got.index)) == sorted(map(str, want.index)):
            return "All the rows are there, in a different order. Look at how you sort."
        return "The names of the rows are different. They come from the column that you group or index by."
    if (list(got.columns) == list(want.columns) if isinstance(want, pd.DataFrame) else True) and flat(got) == flat(want):
        return "All the rows are there, in a different order. Look at how you sort."
    if isinstance(want, pd.DataFrame):
        c = next(c for c in want.columns if not same(got[c].tolist(), want[c].tolist()))
        if got[c].isna().any() and not want[c].isna().any():
            return f"There are gaps, NaN, in the column {c!r}. They come from missing data, or from two tables whose rows didn't match."
        return f"The rows and columns fit. The first column with wrong values is {c!r}."
    if got.isna().any() and not want.isna().any():
        return "There are gaps, NaN, in your result. They come from missing data that you didn't deal with."
    return None


def compare_charts(got, want, open):
    """The first difference between two charts, in words."""
    if got == "an empty chart":
        return "Your function draws nothing yet. Call a method of ax, such as ax.plot(...)."
    mine, right = got.split("\n"), want.split("\n")
    part = lambda s: s.split(":")[0].split(" at ")[0]
    gone, extra = [s for s in right if s not in mine], [s for s in mine if s not in right]
    if not gone and not extra:
        return "Everything is there, in a different order. Draw the parts in the order of the question."
    if gone and gone[0].startswith("text") or not gone and extra[0].startswith("text"):
        return "Look at the text in the chart: its words, and the point where it stands." + (f" Expected: {gone[0]}." if gone and open else "")
    if gone:
        k = part(gone[0])
        other = next((s for s in extra if part(s) == k), None)
        if other:
            return f"The {k} is there, but not right." + (f" It should be: {gone[0].partition(': ')[2] or gone[0]}" if open and len(gone[0]) < 90 else " Compare your result with the expected one.")
        kind = next((part(s) for s in extra if any(w in part(s) for w in ("line", "bars", "dots", "histogram", "markers"))), None)
        if kind and any(w in k for w in ("line", "bars", "dots", "histogram", "markers")):
            return f"You drew: {kind}. The question asks for: {k}."
        return f"Something is missing: {k}."
    return f"There is something that shouldn't be there: {part(extra[0])}."


def compare(got, want):
    """What the difference between two values says about the mistake."""
    if isinstance(got, str) and number(want):
        try:
            float(got)
            return f"You have {got!r} in quotes. It looks like a number, but it is still text. Turn it into a number with int() or float() before you calculate."
        except ValueError:
            pass
    if number(got) and number(want):
        if got == want:
            return None
        if got and math.isclose(got, -want):
            return "The size is right and the sign is not. Look at your subtraction: which of the two should come first?"
        if want and got and (math.isclose(got * 100, want) or math.isclose(got, want * 100)):
            return "You are off by exactly 100. That often happens with percentages: 20 percent is 0.2."
        if isinstance(want, int) and abs(got - want) == 1:
            return "You are off by one. Check where your count starts, whether > should be >=, and remember that range stops before its end."
        if isinstance(want, float) and got == int(want):
            return "You are close, but the decimals are missing. // and int() both throw them away. / keeps them."
        return None
    if type(got).__name__ in ("method", "function") and want is not None:
        return "You got the function itself, and not its result. Put brackets after its name to call it."
    if type(got) is not type(want):
        a, b = KIND.get(type(want).__name__), KIND.get(type(got).__name__)
        return f"This should be {a}, and yours is {b}. Look at what you start with, and at what you add to it." if a and b and a != b else None
    if isinstance(want, str):
        if got.lower() == want.lower():
            return "Only the capital letters are different."
        if "".join(got.split()) == "".join(want.split()):
            return "The words are right. Look at the spaces."
        return None
    if isinstance(want, list):
        if not got:
            return "Your list is still empty at the end. Is there an append, and is it inside the loop?"
        if sorted(map(near, got)) == sorted(map(near, want)):
            return "All the right items are there, in a different order."
        if got == want[:-1]:
            return "Only the last item is missing. Your loop, or the return, ends one turn too early."
        if got == want[1:]:
            return "Only the first item is missing. Remember that counting starts at 0."
        if len(got) > len(want) and all(x in got for x in want):
            return "Everything you need is there, and something extra too. Is your condition too generous?"
        if len(got) < len(want) and all(x in want for x in got):
            return "Some items are missing. Is your condition too strict, or does the loop end too soon?"
        return None
    if isinstance(want, dict):
        gone, extra = [k for k in want if k not in got], [k for k in got if k not in want]
        if not got:
            return "Your dictionary is still empty at the end. Is something stored in it, and does that happen inside the loop?"
        if gone:
            return f"The key {gone[0]!r} is missing" + (f", and there is a {extra[0]!r} that shouldn't be there. Keys must match exactly." if extra else ".")
        if extra:
            return f"There is a key that shouldn't be there: {extra[0]!r}."
        k = next(k for k in want if not same(got[k], want[k]))
        return f"The keys are right. The first wrong value belongs to {k!r}: it should be {want[k]!r}, and yours is {got[k]!r}."
    return None


def blame(kind, why):
    """What the usual errors around classes say about the mistake."""
    if kind == "TypeError" and re.search(r"takes \d+ positional arguments? but \d+ (was|were) given", why):
        if re.search(r"\w\.\w+\(\) takes", why):
            return f"Python says: {why}. For a method, the object itself is handed over first. Does the definition begin with self, and does it have a name for every value?"
        return f"Python says: {why}. The call hands over more values than the definition has names for."
    if kind == "TypeError" and "missing" in why and "positional argument" in why:
        return f"Python says: {why}. Compare the names in the brackets of the definition with the values in the call. A value that may be left out needs a default."
    if kind == "TypeError" and why.endswith("takes no arguments"):
        return f"Python says: {why}. The class has no __init__ that could take them. Check its spelling: two underscores on each side."
    if kind == "TypeError" and "object is not callable" in why:
        return f"Python says: {why}. The brackets stand behind something that isn't a function. Perhaps a value has the same name as a function or method, and hides it. A property is read without brackets."
    owner = re.search(r"'([\w.]+)' object has no attribute", why)
    if kind == "AttributeError" and owner and owner[1] == "NoneType":
        return f"Python says: {why}. There is None where an object was expected. Often it comes from a function or method that has no return."
    if kind == "AttributeError" and owner and "." not in owner[1] and not hasattr(builtins, owner[1]) and owner[1] not in ("DataFrame", "Series", "Axes", "Figure"):
        return f"Python says: {why}. Is it stored with self. in front, in __init__, and spelled in the same way? If the class has a parent, does super().__init__(...) run?"
    if kind == "UnboundLocalError":
        return f"Python says: {why}. A name that gets a value inside a function belongs to this function, and here it is read before it has one. If you mean an attribute, write self. in front of it on both sides."
    if kind == "NameError":
        return f"Python says: {why}. Check the spelling, and that the name was made before this line. Inside a method, an attribute needs self. in front of its name."
    return None


def diagnose(marks):
    """The most useful thing to say about marks that are not all right."""
    bad = next((m for m in marks if not m["ok"]), None)
    if not bad:
        return None
    if "got" in bad and bad["got"] is None and "want" in bad:
        thing = "method" if re.search(r"\.\w+\([^()]*\)$", bad["call"]) else "function"
        if bad["printed"]:
            return f"Your {thing} shows its answer with print, but doesn't hand it back. Whoever calls it gets None. Use return instead."
        if bad["call"].endswith(")"):
            return f"Your {thing} gives back None, which is Python's word for nothing. Every path through it has to end in a return."
    if bad.get("broke"):
        if bad["broke"] == "NameError" and not bad["hidden"]:
            return blame("NameError", bad.get("why") or "")
        if any(x in bad["call"] for x in ("([])", "(np.array([]))", "({})", "('')")):
            return f"With something empty, your code stops with {bad['broke']}. Decide what the answer should be then, and deal with that case first."
        if bad["hidden"]:
            return f"Your code stops with {bad['broke']} on a private case. It runs for ordinary inputs, so think of an unusual one that your function should also accept."
        if bad["broke"] == "KeyError" and "pandas" in sys.modules and "table(" in bad["call"]:
            return f"The table has no column or row called {bad.get('why')}. Compare the spelling and the capital letters with the names in the example."
        help = blame(bad["broke"], bad.get("why") or "")
        if help:
            return help
        return f"It stops with {bad['broke']} for this input, though it may run for others. Take exactly this input, and follow your code line by line."
    say = (compare_tables(bad["got"], bad["want"], not bad["hidden"]) if frame(bad["got"]) or frame(bad["want"]) else compare_charts(bad["got"], bad["want"], not bad["hidden"]) if isinstance(bad["got"], Chart) and isinstance(bad["want"], Chart) else compare_arrays(bad["got"], bad["want"], not bad["hidden"]) if array(bad["got"]) or array(bad["want"]) else compare(bad["got"], bad["want"])) if "want" in bad and not bad["own"] and not (bad["hidden"] and isinstance(bad["want"], dict)) else None
    if say:
        return say
    if bad["other"] and any(m["ok"] and not m["other"] for m in marks):
        return "It is right for what is on the page, but not for other values. You probably typed a number or a word where a name belongs."
    if bad["hidden"]:
        return "The public cases are right, but a private one is not. Read the question again, and test your code with inputs of your own: something empty, equal values, zero, or a value exactly on a limit."
    if any(m["ok"] for m in marks) and ("table(" in bad["call"] or "chart(" in bad["call"]) and not bad["own"]:
        return "It works for some inputs, but not for all. Open the case that failed, and follow your code with exactly this input."
    if any(m["ok"] for m in marks) and "(" in bad["call"] and not bad["own"]:
        if chr(10) in bad["call"]:
            return "It works for some cases, but not for all. Open the first one that failed, and follow your code line by line with exactly these values."
        return f"It works for some inputs, but not for {bad['call']}. What is special about this one? Follow your code with exactly these values."
    return None


def plain(m):
    """What the learner's code gave, written the way the examples are."""
    if m.get("broke"):
        return m["broke"]
    if "got" not in m:
        return "nothing yet"
    got = m["got"]
    if frame(got):
        return words(got)
    if isinstance(got, tuple) and any(map(frame, got)):
        return "\n\n".join(words(v) if frame(v) else repr(v) for v in got)
    if isinstance(got, Chart):
        return str(got)
    if m["call"] == "output":
        return str(got) or "nothing"
    if m["text"] and isinstance(got, str):
        return got or "(empty)"
    if m["text"] and isinstance(got, list):
        return "\n".join(map(str, got)) or "(empty)"
    text = repr(got).replace(", dtype=int32", "")
    return text if len(text) < 400 else text[:397] + "..."


def seen(err, marks):
    return ("!", err["kind"], err["last"]) if err else tuple(m["seen"] for m in marks)


def check(source, name, files, tests, send, slips=(), start=None):
    err, marks, wrote = judge(source, name, files, tests, send)
    teach = None
    if err or not all(m["ok"] for m in marks):
        mine = seen(err, marks)
        if start is not None and source.strip() == start.strip():
            teach = "This is still the code you were given. Read the task once more, and say in your own words what should happen first. Then write only that line."
        else:
            # Known mistakes are small wrong programs. One that ends up in the same place shows what happened.
            for wrong, why in slips:
                e, m, _ = judge(wrong, name, files, tests)
                if seen(e, m) == mine:
                    teach = why
                    break
            else:
                teach = None if err else diagnose(marks)
    return {"error": err, "results": [{"ok": m["ok"], "say": "" if m["hidden"] else m["say"], "got": "" if m["hidden"] else plain(m)} for m in marks], "files": wrote, "teach": teach}


def trace(source, name, files):
    """Every step of a short program: the line about to run, and what each name holds."""
    out, steps = Out(), []

    def own(v):
        """An object of a class that the learner wrote."""
        return type(v).__module__ == "__main__" and not isinstance(v, type) and hasattr(v, "__dict__")

    def words(v, deep=0):
        if own(v):
            inside = ", ".join(f"{a}={words(x, 1) if not (deep and own(x)) else type(x).__name__ + ' object'}" for a, x in vars(v).items())
            return f"{type(v).__name__} object ({inside or 'still empty'})"
        if isinstance(v, (list, tuple)) and any(map(own, v)):
            a, b = "()" if isinstance(v, tuple) else "[]"
            return a + ", ".join(type(x).__name__ + " object" if own(x) else repr(x) for x in v) + b
        try:
            return re.sub(r" at 0x[0-9a-fA-F]+", "", repr(v))
        except Exception:
            return f"{type(v).__name__} object"

    def view(d):
        seen, met = [], {}
        for k, v in d.items():
            if k.startswith("__") or (callable(v) and not own(v)) or type(v).__name__ == "module":
                continue
            r = f"the same object as {met[id(v)]}" if id(v) in met else words(v)
            if own(v) or isinstance(v, (list, dict)) and own_names(v):
                met.setdefault(id(v), k)
            seen.append([k, r if len(r) < 70 else r[:67] + "..."])
        return seen

    def own_names(v):
        return any(map(own, v if isinstance(v, list) else v.values()))

    def tracer(frame, event, arg):
        # The body of a class runs once, like a list of definitions. Its lines would only distract.
        if frame.f_code.co_filename != name or (frame.f_code.co_name != "<module>" and not frame.f_code.co_flags & 1):
            return None
        if event in ("line", "return"):
            if len(steps) >= 400:
                raise TooMuch
            inside = frame.f_code.co_name != "<module>"
            step = {"line": frame.f_lineno, "vars": view(frame.f_globals), "out": out.all()}
            if inside:
                step["fn"], step["own"] = frame.f_code.co_name, view(frame.f_locals)
            if event == "return":
                step["back"] = words(arg) if inside else None
                step["end"] = not inside
            steps.append(step)
        return tracer

    _, err = execute(source, name, files, out, tracer=tracer)
    return {"error": err, "steps": steps}


def handle(job, send=None):
    global runs
    j, runs = json.loads(job), 0
    drawn.clear()
    name, files = j.get("name", "main.py"), j.get("files") or {}
    if j["kind"] == "check":
        r = check(j["code"], name, files, j["tests"], send, j.get("slips") or (), j.get("start"))
    elif j["kind"] == "trace":
        r = trace(j["code"], name, files)
    else:
        _, err = execute(j["code"], name, files, Out(send))
        r = {"error": err, "files": made(files, name)}
    plt = sys.modules.get("matplotlib.pyplot")
    if plt and plt.get_fignums() and not drawn and j["kind"] == "run":
        r["unseen"] = True
    clean_charts()
    if drawn:
        r["pictures"] = drawn
    return json.dumps(r)
