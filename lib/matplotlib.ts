import type { Lesson } from "./course";

/** Section 2, Code, Matplotlib: the “Move on” level. The tea business again, one month later: hot tea sells worse every week, and the owner thinks of closing a stand. It opens with Anscombe’s four sets, which are real (1973). What the charts show isn’t said here. */
export const matplotlib: Lesson[] = [
  { name: "First plot", short: "First plot", href: "/matplotlib/first-plot", about: "Four tables with the same mean, and a line that worries the owner.", goals: ["Explain why data should be drawn", "Draw a line from two columns", "Give a chart a title and labels", "Put several lines into one chart"], topics: [
    { id: "why", name: "Why draw at all?", keep: "Different data can have the same summary. A chart shows the difference at once.", then: "You have just run a program that draws. What does each line of it do?" },
    { id: "line", name: "A line", keep: "ax.plot(x, y) joins the points. First comes what goes to the right, then what goes up.", then: "You know what this line means. Would anybody else?" },
    { id: "labels", name: "Title and labels", keep: "A title says what to see. The labels say what is measured, and in which unit.", then: "Hot tea is falling. Is that the whole story?" },
    { id: "several", name: "Several lines", keep: "Every call of ax.plot adds a line to the same chart.", then: "Can you draw a line without looking at an example?" },
    { id: "check", name: "Check yourself", keep: "Figure, axes, data, labels, show: every chart has these steps.", then: "Total sales are rising, and hot tea is falling. Why? A line over time can’t tell you." },
  ] },
  { name: "Basic charts", short: "Basic charts", href: "/matplotlib/basic", about: "Scatter plot, bars, histogram, box plot, heatmap and pie, each with the question that it answers.", goals: ["Show how two measurements belong together", "Compare amounts, shares and whole groups", "See how values are spread", "Choose a chart from the question"], topics: [
    { id: "scatter", name: "Scatter plots", keep: "A scatter plot shows whether two measurements go together.", then: "The heat explains the tea. But which stand should the owner think about?" },
    { id: "bars", name: "Bar charts", keep: "Bars compare amounts. They always begin at 0.", then: "Customers complain about waiting. The mean is only 5.5 minutes. Who is right?" },
    { id: "spread", name: "Histograms", keep: "A histogram counts how many values fall into each range. Try several numbers of bins.", then: "A histogram shows one group. How do you compare three of them?" },
    { id: "box", name: "Box plot", keep: "A box plot shows the middle, the spread and the outliers of each group.", then: "The stand makes a difference. What else goes together with the sales?" },
    { id: "correlation", name: "Heatmap", keep: "A heatmap shows a whole grid of numbers as colors. Fix its scale from −1 to 1.", then: "There is one chart that everybody knows, and that is still missing. Why?" },
    { id: "pie", name: "Pie chart", keep: "A pie shows two or three parts of a whole. For anything else, take bars.", then: "How do you know which of all these charts you need?" },
    { id: "which", name: "Which chart?", keep: "Say your question in one sentence. It names the chart.", then: "Can you put it in order as well?" },
    { id: "check", name: "Check yourself", keep: "The chart follows from the question, and never the other way round.", then: "You understand your charts. Tomorrow, five busy people will look at them for ten seconds." },
  ] },
  { name: "Making it clear", short: "Making it clear", href: "/matplotlib/clear", about: "Turn a correct chart into one that is understood at once.", goals: ["Name lines with a legend", "Use color to point at something", "Recognize and avoid a misleading axis", "Arrange several charts, and save them"], topics: [
    { id: "legend", name: "Legend", keep: "label names a line, and ax.legend() shows the names.", then: "Matplotlib picks the colors by itself. Should you leave it to do so?" },
    { id: "color", name: "Color", keep: "Gray for the background of the story, one strong color for its point.", then: "Color can point at the truth. Can a chart also lie?" },
    { id: "honest", name: "Honest axes", keep: "Bars begin at 0. If a line doesn’t, say so.", then: "One chart, one message. What if you have four messages?" },
    { id: "several", name: "Several charts", keep: "plt.subplots(rows, columns) makes a grid of charts. Share their axes to compare them.", then: "The charts are ready. How do they leave your program?" },
    { id: "saving", name: "Saving a chart", keep: "fig.savefig(name) writes a file. The ending decides the format.", then: "Is there one more thing that you could make easier for the reader?" },
    { id: "check", name: "Check yourself", keep: "A good chart can be understood without you standing next to it.", then: "You can tell a story with a chart. Can you still do it when nobody tells you which one to draw?" },
  ] },
  { name: "Practice set", short: "Practice", href: "/matplotlib/practice", about: "Charts in three levels, up to those used to judge a model.", goals: ["Draw the everyday charts from memory", "Combine data work and drawing", "Read the charts of machine learning"], topics: [
    { id: "moderate", name: "Moderate", keep: "Most charts are one basic form with one or two additions.", then: "What if the chart needs some work on the data first?" },
    { id: "hard", name: "Hard", keep: "Work out the numbers first. The drawing is the easy part.", then: "Can you see from a chart whether a model is any good?" },
    { id: "really-hard", name: "Really hard", keep: "Loss curve, confusion matrix, residuals and ROC curve: four looks at one model.", then: "This was the last lesson that you need. If you are curious what these charts say about a model, go on. If not, come back when you train your first one." },
  ] },
  { name: "Advanced charts (optional)", short: "Advanced", href: "/matplotlib/advanced", about: "Optional. Eight charts that show how well a model works, from the confusion matrix to the attention map.", goals: ["Judge predicted numbers and predicted categories", "Read loss curves, and know when to stop", "Draw the border between two answers", "Look at what a network sees"], topics: [
    { id: "predicted", name: "Predicted against actual", keep: "The closer the dots are to the diagonal, the better the predictions.", then: "What if the model predicts a name, and not a number?" },
    { id: "confusion", name: "Confusion matrix", keep: "The diagonal is right. Every other cell says what was taken for what.", then: "Some models don’t give a name, but a score. Where do you draw the line?" },
    { id: "roc", name: "ROC and precision–recall", keep: "One curve shows every possible limit at once.", then: "The model works. But what does it look at?" },
    { id: "importance", name: "Feature importance", keep: "Sorted bars show what a model relies on. They don’t show what causes what.", then: "This model was finished. What can you see while one is still learning?" },
    { id: "loss", name: "Learning curves", keep: "Training that falls while validation rises means that the network memorizes.", then: "A curve says that it memorizes. What does memorizing look like?" },
    { id: "boundary", name: "Decision boundary", keep: "Ask the model at every place, and color its answers.", then: "This works with two numbers. A picture has thousands. How do you look at those?" },
    { id: "pictures", name: "Picture grid", keep: "Look at the examples themselves, and at the wrong ones first.", then: "You can see what the network got wrong. Can you also see where it looked?" },
    { id: "attention", name: "Attention map", keep: "Each row shows how one word shares its attention over all the others.", then: "Could you build such charts yourself, from the raw numbers?" },
    { id: "check", name: "Check yourself", keep: "First look at the data, then at the errors, and only then at the score.", then: "You know how to judge a model. How is one made? That is what the math and Section 3 are for." },
  ] },
];
