import type { CSSProperties, ReactNode } from "react";

// Plain wrappers. These used to fade content up on scroll. The animations were
// removed so the page shows at once, and so the exported HTML no longer starts
// with every section at opacity 0, which hid it from crawlers that don't run
// JavaScript. The timing props are still accepted, so existing call sites
// compile unchanged; they do nothing.

type BaseProps = {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
};

type IgnoredTimingProps = {
  delay?: number;
  immediate?: boolean;
  y?: number;
  stagger?: number;
};

export function Reveal({ children, className, style, id }: BaseProps & IgnoredTimingProps) {
  return (
    <div id={id} className={className} style={style}>
      {children}
    </div>
  );
}

export function RevealGroup({ children, className, style, id }: BaseProps & IgnoredTimingProps) {
  return (
    <div id={id} className={className} style={style}>
      {children}
    </div>
  );
}

export function RevealItem({ children, className, style, id }: BaseProps) {
  return (
    <div id={id} className={className} style={style}>
      {children}
    </div>
  );
}
