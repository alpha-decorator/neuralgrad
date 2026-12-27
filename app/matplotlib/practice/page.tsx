import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Problems } from "@/components/Problems";
import { plt } from "@/lib/matplotlib-code";

export const metadata: Metadata = { title: "Matplotlib: Practice set", description: "Twenty-four Matplotlib problems in three levels, with a goal picture and test cases, from stacked bars to the ROC curve." };

const moderate = [plt.mpMean, plt.mpStack, plt.mpLying, plt.mpNumbers, plt.mpChange, plt.mpKinds, plt.mpTotals, plt.mpTwice];
const hard = [plt.mpGrouped, plt.mpPanels, plt.mpHeat, plt.mpTrend, plt.mpShares, plt.mpFit, plt.mpBand, plt.mpLog];
const reallyHard = [plt.mpLoss, plt.mpConfusion, plt.mpResiduals, plt.mpRoc, plt.mpWeights, plt.mpClusters, plt.mpRates, plt.mpWaiting];

export default function Page() {
  return (
    <Doc book="matplotlib" at={3} lead="Every problem shows you a finished chart. Your task is to write the function that draws it, for any data.">
      <Topic of={3} id="moderate">
        <p>Look at the goal first, and name its parts: which basic form is it, and what has been added? Then write one line of code for each part, and run it after every line.</p>
        <p>Your chart is compared by its content, so it may have other colors than the goal. Only when the question names a color does it have to be that one.</p>
        <Problems of={moderate} />
      </Topic>

      <Topic of={3} id="hard">
        <p>Here, the data isn’t ready to be drawn. Something must be sorted, averaged or fitted first. Print your numbers before you draw them, and check one by hand.</p>
        <Problems of={hard} />
      </Topic>

      <Topic of={3} id="really-hard">
        <p>Most of these charts are explained in the optional lesson that follows. You can solve the problems without it, and without knowing the models: each question says exactly what to draw. When you train your own in the next section, you will need every one of them.</p>
        <Problems of={reallyHard} />
        <h3>What you have built</h3>
        <dl className="points">
          <div><dt>Loss curves</dt><dd>They show when a model stops learning and starts memorizing.</dd></div>
          <div><dt>Confusion matrix and ROC curve</dt><dd>They show which mistakes a classifier makes, and how well it ranks.</dd></div>
          <div><dt>Residuals</dt><dd>They show what a regression model has missed.</dd></div>
          <div><dt>Learning rates</dt><dd>They show why a step can be too small or too large.</dd></div>
        </dl>
        <p>With this, you have the four tools of the trade: Python to say what to do, NumPy to calculate, Pandas to handle tables, and Matplotlib to see.</p>
      </Topic>
    </Doc>
  );
}
