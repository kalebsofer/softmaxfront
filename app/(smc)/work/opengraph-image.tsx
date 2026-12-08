import { ogContentType, ogSize, renderOg } from '../_og/render';

export const runtime = 'edge';
export const alt = 'Softmax Co, our work: engineering in practice.';
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOg({ sheet: '03', label: 'Our work', lines: ['Engineering', 'in practice.'] });
}
