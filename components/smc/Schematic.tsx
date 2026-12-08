import { PlacedNode, Seg, type NodeLabel, NodeText } from './figures';
import { cx } from './primitives';

/**
 * Fig. 01, the Company Brain system architecture, built from positioned HTML
 * nodes and one small SVG per connector. It sketches itself in on load across
 * about 3.5s; on the horizontal drawing one signal packet then travels the
 * main route on a 5s loop, the only loop on the site. With reduced motion it
 * shows complete and still.
 *
 * Two drawings share the same nodes: left to right from 1100px, top to bottom
 * below that.
 */

const NODES: Array<{ label: NodeLabel; variant?: 'source' | 'highlight'; d: number }> = [
  { label: 'Query', d: 0.2 },
  { label: 'Decompose & route', d: 0.7 },
  { label: { title: 'Notion', sub: 'hybrid search' }, variant: 'source', d: 1.4 },
  { label: { title: 'Google Docs', sub: 'hybrid search' }, variant: 'source', d: 1.5 },
  {
    label: { title: 'Structured company data', sub: 'constrained text-to-SQL' },
    variant: 'source',
    d: 1.6,
  },
  { label: 'Fuse & rerank', d: 2.3 },
  { label: { title: 'Generate', sub: 'validate, cite' }, d: 2.8 },
  { label: { title: 'Human responder', sub: 'cited response' }, variant: 'highlight', d: 3.3 },
];

const L = {
  a: 'From Query to Decompose and route',
  n: 'From Decompose and route to Notion',
  g: 'From Decompose and route to Google Docs',
  s: 'From Decompose and route to Structured company data',
  d: 'From all three sources to Fuse and rerank',
  e: 'From Fuse and rerank to Generate, validate, cite',
  f: 'From Generate, validate, cite to the Human responder, as a cited response',
};

// [x, y, width] of each node, in design units.
const H_POS = [
  [0, 112, 64],
  [100, 112, 100],
  [234, 24, 184],
  [234, 112, 184],
  [234, 200, 184],
  [452, 112, 112],
  [588, 112, 108],
  [724, 112, 138],
];
const V_POS = [
  [80, 0, 180],
  [80, 112, 180],
  [40, 224, 284],
  [40, 300, 284],
  [40, 376, 284],
  [80, 488, 180],
  [80, 600, 180],
  [60, 712, 220],
];

const ARIA = 'Company Brain system architecture';

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <div className="s-dg-lab" style={{ left: `calc(var(--u) * ${x})`, top: `calc(var(--u) * ${y})` }}>
      {children}
    </div>
  );
}

function Horizontal({ figLabel }: { figLabel?: string }) {
  return (
    <div className="s-dgc">
      <div
        role="group"
        aria-label={ARIA}
        className="s-dg s-dg-h s-dots"
        style={{ ['--units' as string]: 862, width: '100%', aspectRatio: '862 / 280' }}
      >
        <Seg x1={64} y1={140} x2={99} y2={140} label={L.a} d={0.5} />
        <Seg x1={216} y1={52} x2={216} y2={228} head={false} d={1.0} />
        <Seg x1={216} y1={52} x2={233} y2={52} label={L.n} d={1.2} />
        <Seg x1={200} y1={140} x2={233} y2={140} label={L.g} d={1.0} />
        <Seg x1={216} y1={228} x2={233} y2={228} label={L.s} d={1.2} />
        <Seg x1={418} y1={52} x2={436} y2={52} head={false} d={1.9} />
        <Seg x1={418} y1={228} x2={436} y2={228} head={false} d={1.9} />
        <Seg x1={436} y1={52} x2={436} y2={228} head={false} d={2.0} />
        <Seg x1={418} y1={140} x2={451} y2={140} label={L.d} d={2.0} />
        <Seg x1={564} y1={140} x2={587} y2={140} label={L.e} d={2.6} />
        <Seg x1={696} y1={140} x2={723} y2={140} label={L.f} d={3.1} />
        <div className="s-pk" aria-hidden="true" />
        {NODES.map((node, i) => (
          <PlacedNode key={i} x={H_POS[i][0]} y={H_POS[i][1]} w={H_POS[i][2]} h={56} d={node.d} variant={node.variant}>
            <NodeText label={node.label} />
          </PlacedNode>
        ))}
        {figLabel ? <Label x={0} y={0}>{figLabel}</Label> : null}
        <Label x={0} y={90}>Input</Label>
        <Label x={234} y={2}>Sources</Label>
        <Label x={724} y={90}>Output</Label>
      </div>
    </div>
  );
}

function Vertical() {
  return (
    <div className="s-dgc flex justify-center">
      <div
        role="group"
        aria-label={ARIA}
        className="s-dg s-dg-v s-dots"
        style={{ width: 'calc(var(--u) * 340)', height: 'calc(var(--u) * 776)' }}
      >
        <Seg x1={170} y1={64} x2={170} y2={111} label={L.a} d={0.5} />
        <Seg x1={170} y1={176} x2={170} y2={200} head={false} d={1.0} />
        <Seg x1={16} y1={200} x2={170} y2={200} head={false} d={1.05} />
        <Seg x1={16} y1={200} x2={16} y2={408} head={false} d={1.1} />
        <Seg x1={16} y1={256} x2={39} y2={256} label={L.n} d={1.2} />
        <Seg x1={16} y1={332} x2={39} y2={332} label={L.g} d={1.3} />
        <Seg x1={16} y1={408} x2={39} y2={408} label={L.s} d={1.4} />
        <Seg x1={324} y1={256} x2={332} y2={256} head={false} d={1.9} />
        <Seg x1={324} y1={332} x2={332} y2={332} head={false} d={1.9} />
        <Seg x1={324} y1={408} x2={332} y2={408} head={false} d={1.9} />
        <Seg x1={332} y1={256} x2={332} y2={464} head={false} d={1.95} />
        <Seg x1={332} y1={464} x2={170} y2={464} head={false} d={2.0} />
        <Seg x1={170} y1={464} x2={170} y2={487} label={L.d} d={2.1} />
        <Seg x1={170} y1={552} x2={170} y2={599} label={L.e} d={2.6} />
        <Seg x1={170} y1={664} x2={170} y2={711} label={L.f} d={3.1} />
        {NODES.map((node, i) => (
          <PlacedNode key={i} x={V_POS[i][0]} y={V_POS[i][1]} w={V_POS[i][2]} h={64} d={node.d} variant={node.variant}>
            <NodeText label={node.label} />
          </PlacedNode>
        ))}
      </div>
    </div>
  );
}

export default function Schematic({
  figLabel,
  className,
}: {
  /** Label drawn in the corner of the horizontal drawing, such as "Fig. 01". */
  figLabel?: string;
  className?: string;
}) {
  return (
    <div className={cx(className)}>
      <div className="hidden desk:block">
        <Horizontal figLabel={figLabel} />
      </div>
      <div className="desk:hidden">
        <Vertical />
      </div>
    </div>
  );
}
