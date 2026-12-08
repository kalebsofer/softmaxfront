import { ogContentType, ogSize, renderOg } from '../_og/render';

export const runtime = 'edge';
export const alt = 'About Softmax Co: an independent engineering practice.';
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOg({ sheet: '07', label: 'About', lines: ['An independent', 'engineering practice.'] });
}
