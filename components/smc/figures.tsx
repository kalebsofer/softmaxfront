import Image from 'next/image';
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { Stamp, cx } from './primitives';

/* ------------------------------------------------------------------ figure */

/** A figure frame: a sheet with a header row (label left, stamp right) and an optional caption. */
export function Figure({
  label,
  caption,
  stamp = true,
  animate = true,
  children,
}: {
  label: string;
  caption?: ReactNode;
  /** Diagrams that explain rather than record carry the "Illustrative" stamp. */
  stamp?: boolean;
  /** Draw the figure in on first view. */
  animate?: boolean;
  children: ReactNode;
}) {
  return (
    <figure className="s-col s-shp s-pad-fig m-0 gap-3 desk:gap-4" data-fig={animate ? '' : undefined}>
      <div className="flex items-center justify-between gap-3">
        <span className="s-m s-mut">{label}</span>
        {stamp ? <Stamp /> : null}
      </div>
      {children}
      {caption ? <figcaption className="s-cap">{caption}</figcaption> : null}
    </figure>
  );
}

/* ------------------------------------------------------------------ nodes and arrows */

export type NodeLabel = string | { title: string; sub: string };

export function NodeText({ label }: { label: NodeLabel }) {
  if (typeof label === 'string') return <>{label}</>;
  return (
    <span>
      <b>{label.title}</b>
      <br />
      {label.sub}
    </span>
  );
}

const delay = (seconds: number): CSSProperties => ({ ['--d' as string]: `${seconds}s` });
/** A length in diagram units. */
const u = (n: number) => `calc(var(--u) * ${n})`;

/**
 * One straight connector in a positioned diagram, as its own small SVG, with
 * the arrowhead at (x2, y2). Lines run horizontal or vertical only.
 */
export function Seg({
  x1,
  y1,
  x2,
  y2,
  head = true,
  signal,
  label,
  d = 0,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  head?: boolean;
  /** The main route, drawn in signal at 2px. */
  signal?: boolean;
  /** Accessible name of the connection. Segments without one are decorative. */
  label?: string;
  d?: number;
}) {
  const horizontal = y1 === y2;
  const n = Math.abs(horizontal ? x2 - x1 : y2 - y1);
  const forward = horizontal ? x2 > x1 : y2 > y1;
  const end = head ? 3 : 0;
  // Local coordinates: the line runs along the long axis of an n x 8 box.
  const from = forward ? 0 : n;
  const to = forward ? n - end : end;
  const tip = forward ? n : 0;
  const back = forward ? n - 6 : 6;
  const line = horizontal ? `M ${from} 4 L ${to} 4` : `M 4 ${from} L 4 ${to}`;
  const arrow = horizontal
    ? `M ${back} 1 L ${tip} 4 L ${back} 7 Z`
    : `M 1 ${back} L 4 ${tip} L 7 ${back} Z`;
  const style: CSSProperties = horizontal
    ? { left: u(Math.min(x1, x2)), top: u(y1 - 4), width: u(n), height: u(8) }
    : { left: u(x1 - 4), top: u(Math.min(y1, y2)), width: u(8), height: u(n) };

  return (
    <svg
      className={cx('s-ar', signal && 's-ar-sig')}
      viewBox={horizontal ? `0 0 ${n} 8` : `0 0 8 ${n}`}
      preserveAspectRatio="none"
      style={{ ...style, ...delay(d) }}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <path className="s-ar-line" d={line} pathLength={1} />
      {head ? <path className="s-ar-head" d={arrow} /> : null}
    </svg>
  );
}

/** A node placed in a positioned diagram, in diagram units. */
export function PlacedNode({
  x,
  y,
  w,
  h,
  d = 0,
  variant,
  className,
  style,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  d?: number;
  variant?: 'source' | 'highlight' | 'strong';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        's-nd',
        variant === 'source' && 's-nd-src',
        variant === 'highlight' && 's-nd-hl',
        variant === 'strong' && 's-nd-strong',
        className,
      )}
      style={{ left: u(x), top: u(y), width: u(w), height: u(h), ...delay(d), ...style }}
    >
      {children}
    </div>
  );
}

/** The fixed arrow between two flow nodes, in both orientations; CSS shows one. */
function FlowArrow({ label, d }: { label: string; d: number }) {
  return (
    <>
      <svg
        className="s-ar s-ar-h"
        width="40"
        height="8"
        viewBox="0 0 40 8"
        style={delay(d)}
        role="img"
        aria-label={label}
      >
        <path className="s-ar-line" d="M 0 4 L 37 4" pathLength={1} />
        <path className="s-ar-head" d="M 34 1 L 40 4 L 34 7 Z" />
      </svg>
      <svg
        className="s-ar s-ar-v"
        width="8"
        height="26"
        viewBox="0 0 8 26"
        style={delay(d)}
        role="img"
        aria-label={label}
      >
        <path className="s-ar-line" d="M 4 0 L 4 23" pathLength={1} />
        <path className="s-ar-head" d="M 1 20 L 4 26 L 7 20 Z" />
      </svg>
    </>
  );
}

/**
 * A conceptual flow: nodes joined by arrows, drawn in reading order. It runs
 * left to right when its container gives every node at least 120px, and top
 * to bottom otherwise.
 */
export function Flow({
  nodes,
  highlight,
  label,
  tall,
}: {
  nodes: NodeLabel[];
  /** Index of the node a person owns, or the output that matters. */
  highlight?: number;
  /** Accessible name of the diagram. */
  label: string;
  tall?: boolean;
}) {
  const name = (node: NodeLabel) => (typeof node === 'string' ? node : node.title);
  return (
    <div className="s-flow-c">
      <div
        role="group"
        aria-label={label}
        className={cx('s-flow', `s-flow-${nodes.length}`, tall && 's-flow-tall')}
      >
        {nodes.map((node, i) => (
          <Fragment key={i}>
            <div className={cx('s-nd', highlight === i && 's-nd-hl')} style={delay(i * 0.25)}>
              <NodeText label={node} />
            </div>
            {i < nodes.length - 1 ? (
              <FlowArrow
                label={`From ${name(node)} to ${name(nodes[i + 1])}`}
                d={i * 0.25 + 0.2}
              />
            ) : null}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ bar chart */

export type BarSegment = {
  from: number;
  to: number;
  /** "range" draws a reported range hatched. */
  style: 'ink' | 'signal' | 'ink-range' | 'signal-range';
};
export type ChartData = {
  title: string;
  /** The unit, stated under the axis. */
  unit: string;
  ticks: number[];
  rows: Array<{ label: string; value: string; segments: BarSegment[] }>;
};

/**
 * A horizontal bar chart: ink for "before", signal for "after", a hatched
 * segment for a reported range. Values are stated in text beside the bars.
 */
export function BarChart({ data, fig }: { data: ChartData; fig: string }) {
  const max = data.ticks[data.ticks.length - 1];
  const pct = (n: number) => `${Math.round((n / max) * 10000) / 100}%`;
  let bar = 0;
  return (
    <div className="s-col gap-3" data-fig="">
      <div className="flex items-baseline justify-between gap-3">
        <b className="s-small font-semibold">{data.title}</b>
        <span className="s-m s-mut whitespace-nowrap">{fig}</span>
      </div>
      <div className="s-chart">
        {data.rows.map((row) => {
          let cursor = 0;
          return (
            <div key={row.label} className="contents">
              <span className="s-m">{row.label}</span>
              <span className="s-track">
                {row.segments.map((segment) => {
                  const gap = segment.from - cursor;
                  cursor = segment.to;
                  return (
                    <span key={segment.from} className="contents">
                      {gap > 0 ? <span style={{ width: pct(gap) }} /> : null}
                      <span
                        className={`s-bar s-bar-${segment.style}`}
                        style={{ width: pct(segment.to - segment.from), ...delay(0.1 + bar++ * 0.14) }}
                      />
                    </span>
                  );
                })}
              </span>
              <span className="s-m">{row.value}</span>
            </div>
          );
        })}
        <span />
        <span className="s-m s-axis" aria-hidden="true">
          {data.ticks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </span>
        <span />
      </div>
      <div className="s-cap">{data.unit}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ screenshots */

const SHOTS = [
  {
    src: '/images/traction/screens/android-progress.jpg',
    alt: 'traxn progress screen: momentum by weekday and the month in a calendar',
  },
  {
    src: '/images/traction/screens/android-home.jpg',
    alt: "traxn home screen: momentum tile, milestones and today's habits",
  },
  {
    src: '/images/traction/screens/android-community.jpg',
    alt: 'traxn group screen: momentum this round and the members of a group',
  },
];

/**
 * The three traxn screens: real UI on the shot ground, hairline border, no
 * device frame. The middle screen sits higher than its neighbors.
 */
export function Shots({ size }: { size: 'card' | 'entry' | 'lead' }) {
  return (
    <div className={`s-shots s-shots-${size}`} data-fig="">
      {SHOTS.map((shot) => (
        <div key={shot.src} className="s-sht">
          <Image src={shot.src} alt={shot.alt} width={648} height={1440} sizes="(min-width: 1100px) 260px, 30vw" />
        </div>
      ))}
    </div>
  );
}

/** A documentary photograph, in monochrome, numbered as a plate. */
export function Plate({ className, priority }: { className: string; priority?: boolean }) {
  return (
    <Image
      src="/smc/plate-01-workshop.jpg"
      alt="Engineers working at shared desks and sketching at a whiteboard in a bright, high-ceilinged studio"
      width={1448}
      height={1086}
      priority={priority}
      sizes="(min-width: 1100px) 60vw, 100vw"
      className={cx('s-plate', className)}
    />
  );
}
