import * as React from 'react';

export interface Step {
  title: React.ReactNode;
  /** Replaces the number by a check mark. */
  isDone?: boolean;
  /** Shown while this step is the active one. */
  content?: React.ReactNode;
}

export interface StepperProps extends Omit<React.OlHTMLAttributes<HTMLOListElement>, 'onSelect'> {
  steps: Step[];
  /** Index of the step that is open. Use -1 for none, e.g. when all are done. */
  activeIndex: number;
  /** Called when a title is clicked, so people can read ahead or look back. Omit for fixed steps. */
  onSelect?: (index: number) => void;
  /** What screen readers say for the check mark. Default `'Done'`. */
  doneLabel?: string;
}

/**
 * Stark Stepper — a vertical list of steps joined by a pencil line, one
 * open at a time. Done steps get a green check mark. The order matters;
 * for loose moments in time use `<Timeline>`.
 *
 * ```tsx
 * <Stepper
 *   activeIndex={1}
 *   steps={[
 *     { title: 'Create a project', isDone: true },
 *     { title: 'Add your key', content: <Input label="Key" /> },
 *     { title: 'Invite your team' },
 *   ]}
 * />
 * ```
 */
export const Stepper = React.forwardRef<HTMLOListElement, StepperProps>(function Stepper(
  { steps, activeIndex, onSelect, doneLabel = 'Done', className, ...rest },
  ref,
) {
  return (
    <ol ref={ref} className={['stk-stepper', className].filter(Boolean).join(' ')} {...rest}>
      {steps.map(({ title, isDone = false, content }, i) => {
        const active = i === activeIndex;
        const cls = [
          'stk-stepper__step',
          active && 'stk-stepper__step--active',
          isDone && 'stk-stepper__step--done',
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <li key={i} className={cls} aria-current={active ? 'step' : undefined}>
            <span className="stk-stepper__marker">
              {isDone ? (
                <svg viewBox="0 0 16 16" width="16" height="16" role="img" aria-label={doneLabel}>
                  <path d="M3 8.5l3.5 3.5L13 4.5" pathLength={1} className="stk-stepper__check" />
                </svg>
              ) : (
                <span aria-hidden="true">{i + 1}</span>
              )}
            </span>
            {onSelect ? (
              <button
                type="button"
                className="stk-stepper__title"
                aria-expanded={active}
                onClick={() => onSelect(i)}
              >
                {title}
              </button>
            ) : (
              <span className="stk-stepper__title">{title}</span>
            )}
            {active && content && <div className="stk-stepper__content">{content}</div>}
          </li>
        );
      })}
    </ol>
  );
});
