/**
 * dstark — the Stark Design System
 *
 * Mount <ChalkDefs /> once near the root of your app, then use any component:
 *
 * ```tsx
 * import 'dstark/styles';
 * import { ChalkDefs, Button, Card } from 'dstark';
 *
 * export default function App() {
 *   return (
 *     <>
 *       <ChalkDefs />
 *       <Button>Press me</Button>
 *     </>
 *   );
 * }
 * ```
 */

import './styles.css';

export { ChalkDefs } from './ChalkDefs';

export { Button } from './components/Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './components/Button';

export { Card } from './components/Card';
export type { CardProps } from './components/Card';

export { Input } from './components/Input';
export type { InputProps } from './components/Input';

export { Badge } from './components/Badge';
export type { BadgeProps, BadgeVariant } from './components/Badge';

export { Tabs } from './components/Tabs';
export type { TabsProps, TabOption } from './components/Tabs';

export { Carousel } from './components/Carousel';
export type { CarouselProps } from './components/Carousel';

export { Timeline } from './components/Timeline';
export type { TimelineProps, TimelineStop } from './components/Timeline';

export { Dialog } from './components/Dialog';
export type { DialogProps } from './components/Dialog';

export { Stepper } from './components/Stepper';
export type { StepperProps, Step } from './components/Stepper';

export { Meter } from './components/Meter';
export type { MeterProps } from './components/Meter';

export { StoryIntro } from './components/StoryIntro';
export type { StoryIntroProps, StoryIntroAlign } from './components/StoryIntro';

export { Logo } from './components/Logo';
export type { LogoProps } from './components/Logo';
