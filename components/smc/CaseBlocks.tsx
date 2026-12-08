import Image from 'next/image';
import type { ReactNode } from 'react';
import type { Block } from '@/content/smc/work';
import { BarChart, Figure, Flow, PlacedNode, Seg } from './figures';
import { Chips, RuledList, TextLink, cx } from './primitives';

/* ------------------------------------------------------------------ Company Brain: Fig. 04 */

/**
 * A reconstructed interface. The response is shown as placeholder bars with
 * numbered citations; it must never be replaced with invented content.
 */
function CompanyBrainInterface() {
  let bar = 0;
  const line = (width: number, citation?: number) => {
    const style = { width: `${width}%`, ['--d' as string]: `${0.1 + bar++ * 0.06}s` };
    return citation ? (
      <span key={bar} className="flex items-center gap-2">
        <span className="s-gk" style={style} />
        <span className="s-m s-sig">[{citation}]</span>
      </span>
    ) : (
      <span key={bar} className="s-gk" style={style} />
    );
  };
  const sources = [
    ['Notion', 'Documentation page'],
    ['Google Docs', 'Document passage'],
    ['PostgreSQL', 'Constrained query result'],
  ];
  return (
    <div className="border border-smc-ink bg-smc-paper">
      <div className="flex justify-between gap-3 border-b border-smc-ink px-4 py-2.5">
        <span className="s-m">Company Brain</span>
        <span className="s-m s-mut">Controlled access</span>
      </div>
      <div className="grid grid-cols-1 desk:grid-cols-[7fr_4fr]">
        <div className="s-col gap-5 border-b border-smc-ink p-4 md:p-6 desk:border-b-0 desk:border-r">
          <div className="s-col gap-2">
            <span className="s-m s-mut">Enquiry</span>
            <div className="s-small border border-smc-ink bg-smc-sheet px-3.5 py-3">
              Synthetic example enquiry. No client data is shown.
            </div>
          </div>
          <div className="s-col gap-2.5">
            <span className="s-m s-mut">Draft response</span>
            <div
              role="img"
              aria-label="Placeholder lines standing in for the response text, with numbered citations"
              className="s-col gap-2.5 border border-smc-stone bg-smc-sheet px-3.5 py-4"
            >
              {line(96)}
              {line(88)}
              {line(54, 1)}
              {line(92)}
              {line(70, 2)}
              {line(84)}
              {line(38, 3)}
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="s-dot" />
            <span className="s-m">Validated: every statement supported by a source</span>
          </div>
        </div>
        <div className="s-col justify-between gap-5 p-4 md:p-6">
          <div className="s-col gap-2">
            <span className="s-m s-mut">Sources</span>
            <div className="border-b border-smc-stone">
              {sources.map(([name, kind], i) => (
                <div key={name} className="flex items-baseline gap-2.5 border-t border-smc-stone py-2.5">
                  <span className="s-m s-sig">[{i + 1}]</span>
                  <span className="s-col gap-0.5">
                    <b className="text-sm font-semibold">{name}</b>
                    <span className="s-cap">{kind}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="s-col gap-2.5">
            <span className="s-m s-mut">Human review</span>
            {/* Drawn controls of the reconstructed interface, not live buttons. */}
            <div className="flex flex-wrap gap-2" aria-hidden="true">
              <span className="s-m bg-smc-ink px-3.5 py-3 text-smc-paper">Approve response</span>
              <span className="s-m border border-smc-ink px-3.5 py-[11px]">Edit</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ MLX: curriculum extract */

// The MLX page must not mention any other client of SMC.
const CURRICULUM: Array<{ title: string; weeks: string; body: string; smc?: boolean }> = [
  { title: 'Build an agent harness', weeks: '1–7', body: 'A coding agent built from scratch, then a team-designed harness.' },
  { title: 'Production ML', weeks: '10–15', body: 'A prediction model taken from raw data to live serving.', smc: true },
  { title: 'Retrieval and context engineering', weeks: '17–23', body: 'Hybrid retrieval, reranking and a retrieval-based agent.', smc: true },
  { title: 'Transformers from first principles', weeks: '25–30', body: 'Writing, training and fine-tuning a transformer in PyTorch.', smc: true },
  { title: 'Frontier ML', weeks: '32–37', body: 'Current research papers, chosen eight weeks ahead.', smc: true },
  { title: 'Research sprint', weeks: '40–46', body: 'Reproducing a published result, then applying it.' },
  { title: 'Employer project', weeks: '48–58', body: 'An AI system built and deployed to an employer brief.' },
];

function SmcMark() {
  return (
    <span className="s-m s-sig inline-flex items-center gap-2 whitespace-nowrap">
      <span aria-hidden="true" className="s-dot" />
      SMC
    </span>
  );
}

function MlxCurriculum() {
  return (
    <div className="s-col s-shp">
      <div className="flex items-center justify-between gap-3 border-b border-smc-ink px-4 py-3.5 md:px-6">
        <span className="s-m">Curriculum extract</span>
        <span className="s-m s-mut">Summarised</span>
      </div>
      <div className="s-col gap-4 p-4 md:p-6">
        <ol className="s-col m-0 list-none border-b border-smc-stone p-0">
          {CURRICULUM.map((module, i) => (
            <li key={module.title} className={cx('s-cur-row', module.smc && 's-cur-smc')}>
              <span className="s-m s-mut">0{i + 1}</span>
              <span className="s-h s-cur-title">{module.title}</span>
              <span className="s-cur-mark">{module.smc ? <SmcMark /> : null}</span>
              <span className="s-m s-mut s-cur-weeks">Weeks {module.weeks}</span>
              <span className="s-p s-mut s-small s-cur-body">{module.body}</span>
            </li>
          ))}
        </ol>
        <div className="s-cap flex flex-wrap items-center gap-2">
          <span aria-hidden="true" className="s-dot" />
          <span>Developed by SMC.</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ traxn: Fig. 03 */

const ZONES = ['On the phone', 'Delivery and sign-in', 'traxn cloud · EU', 'Specialist services'];
const OWN_ZONE = 2;
type MapNode = { key: string; zone: number; row: number; title: string; sub: string };
const MAP: MapNode[] = [
  { key: 'app', zone: 0, row: 0, title: 'traxn app', sub: 'iPhone and Android, one codebase' },
  { key: 'health', zone: 0, row: 3, title: 'Health data', sub: 'read on the device' },
  { key: 'auth', zone: 1, row: 0, title: 'Sign-in', sub: 'identity provider' },
  { key: 'ota', zone: 1, row: 1, title: 'App updates', sub: 'builds and over the air' },
  { key: 'push', zone: 1, row: 3, title: 'Push delivery', sub: 'Apple and Google push' },
  { key: 'db', zone: 2, row: 0, title: 'Database', sub: 'PostgreSQL' },
  { key: 'data', zone: 2, row: 1, title: 'Data layer', sub: 'encrypts journals' },
  { key: 'api', zone: 2, row: 2, title: 'traxn API', sub: 'REST over HTTPS' },
  { key: 'jobs', zone: 2, row: 3, title: 'Scheduled jobs', sub: 'reminders, momentum' },
  { key: 'ai', zone: 3, row: 0, title: 'AI model', sub: 'drafts goal plans' },
  { key: 'mon', zone: 3, row: 1, title: 'Monitoring', sub: 'errors and crashes' },
  { key: 'attr', zone: 3, row: 2, title: 'Attribution', sub: 'where installs come from' },
  { key: 'mail', zone: 3, row: 3, title: 'Email', sub: 'account messages' },
];
const CONNECTIONS: ReactNode[] = [
  <>
    <b>traxn app → traxn API</b>
    <br />
    HTTPS + sign-in token
  </>,
  'traxn app ↔ Sign-in',
  'App updates, Push delivery and Health data → traxn app',
  'Scheduled jobs → Push delivery',
  'traxn API → Data layer → Database',
  'traxn API → AI model, Monitoring, Attribution, Email',
];

// Drawn map geometry, in design units: four zones of 206 with a 24 gutter.
const ZW = 206;
const GAP = 24;
const TOP = 40;
const RH = 56;
const RG = 20;
const zx = (zone: number) => zone * (ZW + GAP);
const ny = (row: number) => TOP + row * (RH + RG);
const cy = (row: number) => ny(row) + RH / 2;
const un = (n: number) => `calc(var(--u) * ${n})`;
/** Draw-in order: left to right, then top to bottom. */
const order = (x: number, y: number) => Math.min(x / 700 + y / 2400, 1.5);

function TraxnMapDrawn() {
  const seg = (x1: number, y1: number, x2: number, y2: number, label?: string, head = true) => (
    <Seg
      key={`${x1}-${y1}-${x2}-${y2}`}
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      head={head}
      label={label}
      d={order(Math.min(x1, x2), Math.min(y1, y2)) + 0.05}
    />
  );
  return (
    <div className="s-dgc">
      <div
        role="group"
        aria-label="traxn system map"
        className="s-dg s-dg-h"
        style={{ ['--units' as string]: 896, width: '100%', aspectRatio: '896 / 336' }}
      >
        {ZONES.map((zone, i) => (
          <div
            key={zone}
            className={cx(
              'absolute top-0 box-border border',
              i === OWN_ZONE ? 'border-smc-ink bg-smc-paper' : 'border-dashed border-smc-graphite',
            )}
            style={{ left: un(zx(i)), width: un(ZW), height: un(336) }}
          >
            <span
              className={cx('s-dg-lab', i === OWN_ZONE && 'text-smc-ink')}
              style={{ left: un(12), top: un(12), color: i === OWN_ZONE ? 'var(--ink)' : undefined }}
            >
              {zone}
            </span>
          </div>
        ))}
        {/* Main route: app to API. */}
        <Seg
          x1={194}
          y1={cy(2)}
          x2={472}
          y2={cy(2)}
          signal
          label="From the traxn app to the traxn API, over HTTPS with a sign-in token"
          d={order(194, cy(2)) + 0.05}
        />
        <span
          className="s-sig absolute text-center font-smc-mono"
          style={{ left: un(242), top: un(cy(2) - 24), width: un(182), fontSize: un(11), lineHeight: 1.45 }}
        >
          HTTPS + sign-in token
        </span>
        {seg(194, cy(0) - 8, 242, cy(0) - 8, 'From the traxn app to Sign-in')}
        {seg(242, cy(0) + 8, 194, cy(0) + 8, 'From Sign-in to the traxn app')}
        {seg(242, cy(1), 194, cy(1), 'From App updates to the traxn app')}
        {seg(242, cy(3), 218, cy(3), undefined, false)}
        {seg(218, cy(3), 218, 236, undefined, false)}
        {seg(218, 236, 194, 236, 'From Push delivery to the traxn app')}
        {seg(103, ny(3), 103, ny(2) + RH, 'From Health data to the traxn app')}
        {seg(472, cy(3), 424, cy(3), 'From Scheduled jobs to Push delivery')}
        {seg(563, ny(2), 563, ny(1) + RH, 'From the traxn API to the Data layer')}
        {seg(563, ny(1), 563, ny(0) + RH, 'From the Data layer to the Database')}
        {seg(654, cy(2), 678, cy(2), undefined, false)}
        {seg(678, cy(0), 678, cy(3), undefined, false)}
        {MAP.filter((node) => node.zone === 3).map((node) =>
          seg(678, cy(node.row), 702, cy(node.row), `From the traxn API to ${node.title}`),
        )}
        {MAP.map((node) =>
          node.key === 'app' ? (
            <PlacedNode
              key={node.key}
              x={12}
              y={ny(0)}
              w={182}
              h={3 * RH + 2 * RG}
              variant="strong"
              d={order(12, ny(0))}
              style={{ justifyContent: 'space-between', gap: '0.9em', textAlign: 'left' }}
            >
              <span>
                <b>{node.title}</b>
                <br />
                iPhone and Android,
                <br />
                one codebase
              </span>
              <Image
                src="/images/traction/screens/android-home.jpg"
                alt="traxn home screen"
                width={648}
                height={1440}
                sizes="100px"
                className="block w-auto border border-smc-ink"
                style={{ height: un(176) }}
              />
            </PlacedNode>
          ) : (
            <PlacedNode
              key={node.key}
              x={zx(node.zone) + 12}
              y={ny(node.row)}
              w={182}
              h={RH}
              variant={node.key === 'api' ? 'strong' : undefined}
              d={order(zx(node.zone) + 12, ny(node.row))}
            >
              <span>
                <b>{node.title}</b>
                <br />
                {node.sub}
              </span>
            </PlacedNode>
          ),
        )}
      </div>
    </div>
  );
}

function TraxnMapListed() {
  return (
    <div className="s-col gap-4">
      <div className="s-zones">
        {ZONES.map((zone, i) => (
          <div key={zone} className={cx('s-zone', i === OWN_ZONE && 's-zone-own')}>
            <span className={cx('s-m', i !== OWN_ZONE && 's-mut')}>{zone}</span>
            <div className="s-zone-grid">
              {MAP.filter((node) => node.zone === i).map((node, k) => (
                <div
                  key={node.key}
                  className={cx(
                    's-nd',
                    (node.key === 'app' || node.key === 'api') && 's-nd-strong',
                    node.key === 'app' && 'col-span-2',
                  )}
                  style={{ ['--d' as string]: `${(k % 4) * 0.07}s` }}
                >
                  <span>
                    <b>{node.title}</b>
                    <br />
                    {node.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="s-col gap-2.5">
        <span className="s-m">Connections</span>
        <RuledList mono items={CONNECTIONS} />
      </div>
    </div>
  );
}

function TraxnMap() {
  return (
    <div className="s-map-c">
      <div className="s-map-h">
        <TraxnMapDrawn />
      </div>
      <div className="s-map-v">
        <TraxnMapListed />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ renderer */

/** Renders one block of evidence inside a case study stage. */
export function CaseBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'flow':
      return (
        <Figure label={block.fig} caption={block.caption} stamp={block.stamp !== false}>
          <Flow nodes={block.nodes} highlight={block.highlight} label={block.label} tall={block.tall} />
        </Figure>
      );
    case 'charts':
      return block.charts.length === 1 ? (
        <div className="s-shp s-pad-fig max-w-[640px]">
          <BarChart data={block.charts[0].data} fig={block.charts[0].fig} />
        </div>
      ) : (
        <div className="s-shp grid grid-cols-1 md:grid-cols-2">
          {block.charts.map((chart, i) => (
            <div
              key={chart.fig}
              className={cx('s-pad-fig', i > 0 && 'border-t border-smc-ink md:border-l md:border-t-0')}
            >
              <BarChart data={chart.data} fig={chart.fig} />
            </div>
          ))}
        </div>
      );
    case 'features':
      return (
        <div className="s-col border-b border-smc-stone">
          {block.items.map((item, i) => (
            <div
              key={item.title}
              className="grid grid-cols-1 items-baseline gap-1 border-t border-smc-stone py-4 md:grid-cols-[40px_4fr_7fr] md:gap-6"
            >
              <span className="s-m s-mut">0{i + 1}</span>
              <span className="s-h s-h4">{item.title}</span>
              <span className="s-p s-mut s-small">{item.body}</span>
            </div>
          ))}
        </div>
      );
    case 'paragraph':
      return <p className="s-p max-w-[680px]">{block.text}</p>;
    case 'statement':
      return (
        <div className="max-w-[680px] border-l-[3px] border-smc-ink py-1 pl-5">
          <p className="s-h s-h4">{block.text}</p>
        </div>
      );
    case 'chips':
      return (
        <div className="s-col gap-3">
          <span className="s-m s-mut">{block.label}</span>
          <Chips items={block.items} />
        </div>
      );
    case 'link':
      return (
        <TextLink href={block.href} className="self-start">
          {block.label}
        </TextLink>
      );
    case 'workstreams':
      return (
        <div className="s-c3">
          {block.items.map((item) => (
            <div key={item.title} className="s-col gap-3 border-t border-smc-ink pt-4">
              <span className="s-m">{item.title}</span>
              <p className="s-p s-small">{item.body}</p>
              {item.list ? (
                <RuledList
                  mono
                  items={item.list.map((entry, i) => (
                    <span key={entry} className="flex gap-3.5">
                      <span className="s-mut">0{i + 1}</span>
                      <span>{entry}</span>
                    </span>
                  ))}
                />
              ) : null}
            </div>
          ))}
        </div>
      );
    case 'custom':
      if (block.id === 'mlx-curriculum') return <MlxCurriculum />;
      return (
        <Figure label={block.fig ?? ''} caption={block.caption} stamp={block.id === 'cb-interface'}>
          {block.id === 'cb-interface' ? <CompanyBrainInterface /> : <TraxnMap />}
        </Figure>
      );
  }
}
