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

/** The Deep dive. A newspaper writes that the queue at the Station is out of control, and the town council will vote about the stand. The learner builds one page that shows what is really going on. What the charts show isn’t said here. */
export const matplotlibDeep: Lesson[] = [
  { name: "Anatomy of a figure", short: "Figure", href: "/matplotlib/figure", about: "A chart in the newspaper could close a tea stand. Take it apart, piece by piece.", goals: ["Name every part of a figure, and change it afterward", "Work out how large a chart becomes on paper", "Arrange charts of different sizes on one page", "Put a chart inside a chart", "Use a second scale honestly"], topics: [
    { id: "paper", name: "A chart in the newspaper", keep: "Look at the axis first, and then ask how many people were asked.", then: "You have changed one line of their chart. What else in it can be changed?" },
    { id: "parts", name: "Everything is an object", keep: "A figure holds axes, and axes hold lines, bars and texts. Each can be changed at any time.", then: "The council wants it on paper. How large will it be?" },
    { id: "size", name: "Inches, dots and points", keep: "Pixels are inches times dpi. Letters are measured in points, 72 to an inch.", then: "You have more than one thing to say. Does every chart need the same room?" },
    { id: "mosaic", name: "Uneven layouts", keep: "Draw the plan of the page with words. The same word side by side makes one large chart.", then: "One of the charts hides a detail. How do you show it without losing the whole?" },
    { id: "inset", name: "A chart inside a chart", keep: "An inset shows a detail, and the large chart around it shows where it belongs.", then: "Some readers think in cups, and others in rupees. Can one chart serve both?" },
    { id: "second", name: "A second axis", keep: "Two units of the same thing: yes. Two different things on two scales: better two charts.", then: "Can you lay out a page of your own?" },
    { id: "check", name: "Check yourself", keep: "The size of a chart says how important it is.", then: "The newspaper compares two means. But does anybody really wait that long?" },
  ] },
  { name: "Showing spread", short: "Spread", href: "/matplotlib/spread", about: "Two means, 32 people, and a gap in the middle. Show everyone, and not only the average.", goals: ["Show single values without hiding any", "Read and draw a violin plot", "Say how sure a mean is, with error bars", "Show the middle half as a band", "Draw thousands of points without a blot"], topics: [
    { id: "dots", name: "Show everyone", keep: "A mean can describe nobody. With few values, draw every one of them.", then: "This works for 32 people. What if there are hundreds?" },
    { id: "violin", name: "Violin plot", keep: "A violin shows the shape of a group: its humps, and not only its middle.", then: "The newspaper asked 16 people in each year. How much can you trust their means?" },
    { id: "error", name: "Error bars", keep: "An error bar shows how sure the mean is. Always say what its length stands for.", then: "The waiting has a shape. Does it also have a time?" },
    { id: "band", name: "Bands", keep: "A line for the middle and a band for the middle half show how a whole group changes.", then: "A band is a summary, too. Can you see all the customers at once?" },
    { id: "density", name: "Counting in cells", keep: "With many points, color the cells by how many points lie in them.", then: "So what is the honest answer to the newspaper?" },
    { id: "check", name: "Check yourself", keep: "Look for the groups behind a mean before you explain the mean.", then: "Now you know when it happens. Why does the wait grow so suddenly?" },
  ] },
  { name: "Contour lines", short: "Contour", href: "/matplotlib/contour", about: "A queue depends on two numbers. Draw it like a map of the mountains.", goals: ["Draw a value that depends on two others", "Choose levels, and write numbers on the lines", "Choose a colormap that fits the values", "Show the path of a learning model"], topics: [
    { id: "lines", name: "A map of heights", keep: "A contour line joins all the places with the same value. Where the lines are close, it is steep.", then: "Lines alone are hard to read from far away. Can color help?" },
    { id: "levels", name: "Filled areas and numbers", keep: "contourf colors the areas, clabel writes on the lines, and the levels are your choice.", then: "You picked orange. Is there a rule for colors?" },
    { id: "colors", name: "Choosing a colormap", keep: "One direction for amounts, two directions for more and less, and different colors for names.", then: "What if someone walks over this map?" },
    { id: "path", name: "A path on the map", keep: "A path over contour lines shows how a model learns, and why a step can be too long.", then: "Can you mark the part of a map that is good enough?" },
    { id: "check", name: "Check yourself", keep: "Draw the border that matters for the decision, and leave out the others.", then: "Your charts are right. Will busy people see the point in ten seconds?" },
  ] },
  { name: "Your own style", short: "Style", href: "/matplotlib/style", about: "Arrows, readable marks, names on the lines, and one look for all your charts.", goals: ["Point at what matters", "Write times and dates that people can read", "Replace a legend by names on the lines", "Keep one style for all charts"], topics: [
    { id: "point", name: "Annotations", keep: "xy is where the arrow points, and xytext is where the words stand.", then: "The axis says 6.25. Who reads a clock like that?" },
    { id: "ticks", name: "Ticks", keep: "A locator says where the marks go, and a formatter how they are written.", then: "And if there are days along the bottom, instead of hours?" },
    { id: "dates", name: "Dates on an axis", keep: "Real dates give an axis that knows weeks and months.", then: "Three lines, three colors and a legend. Is there a shorter way?" },
    { id: "direct", name: "Names on the lines", keep: "Write the name where the line ends, and remove whatever says nothing.", then: "Do you want to write all this again for every chart?" },
    { id: "theme", name: "Themes", keep: "Put your settings into one dictionary, and use it for all your charts.", then: "Can you let a chart say its own message?" },
    { id: "check", name: "Check yourself", keep: "Remove what says nothing, and point at what matters.", then: "All the parts are ready. How do they become one page?" },
  ] },
  { name: "One page for the council", short: "One page", href: "/matplotlib/page", about: "Friday, ten seconds, five people. Put the whole story on one page.", goals: ["Write chart functions that fit anywhere", "Compare groups with many small charts", "Lay out a complete page", "Save it for print and for the web"], topics: [
    { id: "functions", name: "Functions that draw", keep: "A chart function takes an ax and the data. Then it fits into any page.", then: "What if the same chart is needed seven times?" },
    { id: "many", name: "Small multiples", keep: "The same chart, the same axes, one for each group: the eye compares by itself.", then: "Which charts go onto the page, and in which order?" },
    { id: "page", name: "The page", keep: "One message as the title, the main chart on top, and the reasons below.", then: "It looks good on your screen. And in print?" },
    { id: "export", name: "Print and web", keep: "PDF and SVG stay sharp at any size. For PNG, choose the dpi.", then: "The council has seen the page. What did they decide?" },
    { id: "check", name: "What the council decided", keep: "After a decision, draw the same chart again.", then: "Can you draw the charts that others ask you for?" },
  ] },
  { name: "Practice set", short: "Practice", href: "/matplotlib/deep-practice", about: "Twenty-four charts in three levels, from lollipops to a page about one training.", goals: ["Draw the charts of newspapers and reports", "Prepare the numbers for a chart yourself", "Draw the charts with which models are explained"], topics: [
    { id: "moderate", name: "Moderate", keep: "Most unusual charts are made of lines, dots, bars and areas.", then: "What if the numbers have to be worked out first?" },
    { id: "hard", name: "Hard", keep: "Work out the numbers, print them, and then draw them.", then: "Can you build the charts that are inside machine learning libraries?" },
    { id: "really-hard", name: "Really hard", keep: "A complicated chart is a few basic ones, drawn into the same axes in the right order.", then: "You can program, calculate and draw. Now you can teach a machine to learn." },
  ] },
];
