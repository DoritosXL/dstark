import * as React from 'react';

export interface MeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** How full it is, from 0 to 1. */
  value: number;
  /** What it measures, for screen readers. Put the numbers themselves in text next to it. */
  label: string;
}

/**
 * Stark Meter — how much of something there is: a goal, a quota, a share.
 * The empty part is a lighter step of the same color. Set `--meter-color`
 * to change both.
 *
 * ```tsx
 * <Meter label="Storage used" value={0.62} />
 * ```
 */
export const Meter = React.forwardRef<HTMLDivElement, MeterProps>(function Meter(
  { value, label, className, ...rest },
  ref,
) {
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div
      ref={ref}
      className={['stk-meter', className].filter(Boolean).join(' ')}
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-valuetext={`${percent}%`}
      {...rest}
    >
      <div className="stk-meter__fill" style={{ width: `${percent}%` }} />
    </div>
  );
});
