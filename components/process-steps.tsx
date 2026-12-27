import { StepClip } from "@/components/step-clip";
import type { ServiceStep } from "@/lib/content";
import { stepClips } from "@/lib/site-data";

// Этапы производства: тёмный список шагов. На главной и в «Технологии» шагу
// соответствует живая миниатюра из фильма о производстве (ключ — четвёртый элемент шага);
// на страницах услуг тот же список выводится без гифок.
export function ProcessSteps({ steps, clips = true }: { steps: ServiceStep[]; clips?: boolean }) {
  return (
    <div className="steps">
      {steps.map(([number, title, text, clipKey]) => {
        const clip = clips && clipKey ? stepClips[clipKey] : undefined;
        return (
          <div className={`step${clip ? " step--clip" : ""} reveal`} key={number}>
            <span className="step__num">{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            {clip ? <StepClip src={clip.src} poster={clip.poster} alt={clip.alt} /> : null}
          </div>
        );
      })}
    </div>
  );
}
