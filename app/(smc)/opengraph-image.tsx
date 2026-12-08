import { ogContentType, ogSize, renderOg } from './_og/render';

export const runtime = 'edge';
export const alt = 'Softmax Co: Complex problems. Experienced engineers. Frontier AI.';
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOg({ sheet: '01', label: 'Home', lines: ['Complex problems.', 'Experienced engineers.', 'Frontier AI.'] });
}
