import { ogContentType, ogSize, renderOg } from '../_og/render';

export const runtime = 'edge';
export const alt = 'Contact Softmax Co: let us talk engineering.';
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOg({ sheet: '08', label: 'Contact', lines: ["Let's talk", 'engineering.'] });
}
