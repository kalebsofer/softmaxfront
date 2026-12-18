import QRCode from 'qrcode';
import type { Metadata } from 'next';
import { channelLink } from '@/lib/traction';

/**
 * softmaxco.io/traction/qr-code: the shareable traxn QR code, for Kaleb to
 * grab quickly. Nothing links here and search engines are told to skip it.
 *
 * The code encodes /traction/qr, the `qr` channel link, so every scan lands
 * on the right store and reaches AppsFlyer as media source `traxn_qr`.
 * It is drawn at build time with the same options as the files in the
 * workspace (docs/marketing/qr), so the two are the same code.
 */
export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'traxn QR code',
  robots: { index: false, follow: false },
};

const LINK = channelLink('qr');

const OPTIONS = {
  errorCorrectionLevel: 'M',
  margin: 4,
  color: { dark: '#1D192B', light: '#FFFFFF' },
} as const;

const button =
  'inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1D192B] px-5 text-base font-medium text-white transition-opacity hover:opacity-90';

export default async function TractionQrCodePage() {
  const [svg, png] = await Promise.all([
    QRCode.toString(LINK, { ...OPTIONS, type: 'svg' }),
    QRCode.toDataURL(LINK, { ...OPTIONS, width: 1200 }),
  ]);
  const svgHref = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-white px-6 py-12 text-center text-[#1D192B]">
      <h1 className="m-0 text-2xl font-semibold">traxn QR code</h1>
      {/* eslint-disable-next-line @next/next/no-img-element -- a data URL needs no image optimization */}
      <img src={svgHref} alt={`QR code for ${LINK}`} width={360} height={360} className="h-[360px] w-[360px] max-w-full" />
      <p className="m-0 text-sm text-[#49454F]">
        Opens the right store on any phone. Scans show in AppsFlyer as <code>traxn_qr</code>.
        <br />
        <a href={LINK} className="underline">
          {LINK.replace('https://', '')}
        </a>
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href={png} download="traxn-qr.png" className={button}>
          Download PNG
        </a>
        <a href={svgHref} download="traxn-qr.svg" className={button}>
          Download SVG
        </a>
      </div>
    </main>
  );
}
