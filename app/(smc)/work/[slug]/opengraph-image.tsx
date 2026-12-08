import { caseStudy } from '@/content/smc/work';
import { ogContentType, ogSize, renderOg } from '../../_og/render';

export const runtime = 'edge';
export const alt = 'Softmax Co case study';
export const size = ogSize;
export const contentType = ogContentType;

/** Breaks a headline into at most two balanced lines. */
function twoLines(title: string) {
  const words = title.split(' ');
  let best = [title];
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ');
    const b = words.slice(i).join(' ');
    if (a.length > 30 || b.length > 30) continue;
    const diff = Math.abs(a.length - b.length);
    if (diff < bestDiff) [best, bestDiff] = [[a, b], diff];
  }
  return best;
}

export default function OpenGraphImage({ params }: { params: { slug: string } }) {
  const study = caseStudy(params.slug);
  if (!study) return new Response('Not found', { status: 404 });
  return renderOg({
    sheet: study.sheet,
    label: 'Case study',
    lines: twoLines(study.title),
    study: { kind: study.kind, tag: study.cardTag, outcome: study.social },
  });
}
