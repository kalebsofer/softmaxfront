import { ogContentType, ogSize, renderOg } from '../_og/render';

export const runtime = 'edge';
export const alt = 'Softmax Co expertise: the engineering behind intelligent systems.';
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOg({ sheet: '02', label: 'Expertise', lines: ['The engineering', 'behind intelligent', 'systems.'] });
}
