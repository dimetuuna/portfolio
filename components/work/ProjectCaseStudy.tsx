import type { Dictionary, Locale } from '@/content/dictionaries/types';
import type { CaseStudy } from '@/content/projects';

/**
 * Mini caso escaneable: Problema -> Decisión -> Resultado como tres pasos
 * numerados separados por filetes editoriales. El resultado va invertido
 * (tinta sobre papel, y al revés en oscuro) para que sea lo primero que
 * se lee al escanear. En móvil los pasos se apilan en orden de lectura.
 */
export function ProjectCaseStudy({
  caseStudy,
  locale,
  dictionary,
}: {
  caseStudy: CaseStudy;
  locale: Locale;
  dictionary: Dictionary;
}) {
  const labels = dictionary.work.caseStudy;
  const steps = [
    { label: labels.problem, text: caseStudy.problem[locale], highlight: false },
    { label: labels.decision, text: caseStudy.decision[locale], highlight: false },
    { label: labels.result, text: caseStudy.result[locale], highlight: true },
  ];

  return (
    <ol
      aria-label={labels.label}
      data-testid="project-case-study"
      className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3"
    >
      {steps.map((step, index) => (
        <li
          key={step.label}
          className={
            step.highlight
              ? 'bg-ink p-4 text-paper sm:p-5'
              : 'bg-paper p-4 text-ink sm:p-5'
          }
        >
          <span
            aria-hidden="true"
            className={
              step.highlight
                ? 'font-display text-sm font-semibold tracking-[0.08em] text-paper/60'
                : 'font-display text-sm font-semibold tracking-[0.08em] text-muted'
            }
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <h2 className="eyebrow mt-5">{step.label}</h2>
          <p
            className={
              step.highlight
                ? 'mt-2 text-[15px] font-medium leading-relaxed'
                : 'mt-2 text-sm leading-relaxed text-ink/80'
            }
          >
            {step.text}
          </p>
        </li>
      ))}
    </ol>
  );
}
