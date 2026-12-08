import { ImageResponse } from 'next/og';
import { site } from '@/content/smc/site';

/**
 * Open Graph images for the Softmax Co pages, drawn from the design system's
 * two Social templates (core page and case study) with the site fonts loaded.
 *
 * Callers run on the edge runtime; the Node build of the image renderer fails
 * on Windows (a bundled font path becomes an invalid URL), in dev and at build.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const PAPER = '#F4F1EA';
const INK = '#141414';
const GRAPHITE = '#5E5C58';
const SIGNAL = '#FF4A1C';

const SM =
  'M360 12Q295 12 238 0.5Q181-11 137.5-37Q94-63 69-105.5Q44-148 44-210Q44-214 44-219Q44-224 45-227L218-227Q218-224 217.5-219.5Q217-215 217-212Q217-180 233.5-160.5Q250-141 280-132.5Q310-124 350-124Q372-124 391-126Q410-128 425-133Q440-138 451.5-145.5Q463-153 468.5-163.5Q474-174 474-188Q474-211 456.5-226Q439-241 409.5-251Q380-261 343-270Q306-279 266-289Q226-299 189-314Q152-329 122.5-352Q93-375 75.5-409.5Q58-444 58-493Q58-547 81-586.5Q104-626 144.5-651Q185-676 238-687.5Q291-699 351-699Q410-699 461.5-687Q513-675 553-649.5Q593-624 615.5-585.5Q638-547 639-493L639-481L467-481L467-488Q467-511 454.5-528.5Q442-546 417-556.5Q392-567 355-567Q318-567 292.5-560Q267-553 253.5-540Q240-527 240-509Q240-487 257.5-473Q275-459 305-449Q335-439 372-430.5Q409-422 448.5-412.5Q488-403 525-388.5Q562-374 592-351.5Q622-329 639.5-296Q657-263 657-216Q657-134 618.5-84Q580-34 512.5-11Q445 12 360 12ZM890 0L727 0L727-687L988-687L1071-381Q1076-365 1083-337.5Q1090-310 1097-280Q1104-250 1109-226L1117-226Q1121-245 1127-271.5Q1133-298 1140-327.5Q1147-357 1153-382L1237-687L1491-687L1491 0L1317 0L1317-293Q1317-336 1317.5-380Q1318-424 1319-460Q1320-496 1320-512L1312-512Q1309-497 1302.5-468.5Q1296-440 1288.5-409.5Q1281-379 1275-357L1175 0L1031 0L930-357Q925-377 918-405Q911-433 904.5-462Q898-491 893-511L885-511Q886-485 887-447.5Q888-410 889-369.5Q890-329 890-293L890 0Z';
const C =
  'M1912 12Q1801 12 1723.5-26.5Q1646-65 1606-144Q1566-223 1566-344Q1566-522 1655.5-610.5Q1745-699 1912-699Q2005-699 2077-667.5Q2149-636 2189.5-573.5Q2230-511 2230-418L2055-418Q2055-462 2037.5-493.5Q2020-525 1988.5-542Q1957-559 1912-559Q1856-559 1820-536Q1784-513 1767-470Q1750-427 1750-366L1750-321Q1750-260 1767-216.5Q1784-173 1819.5-150.5Q1855-128 1911-128Q1959-128 1992.5-144Q2026-160 2043.5-191.5Q2061-223 2061-267L2230-267Q2230-174 2190.5-112Q2151-50 2079.5-19Q2008 12 1912 12Z';

export type OgInput = {
  /** "01" to "08". */
  sheet: string;
  /** Sheet label after the number, such as "Home" or "Case study". */
  label: string;
  /** Headline, already broken into lines. */
  lines: string[];
  /** Case studies add a classification row and one approved outcome. */
  study?: { kind: 'client' | 'product'; tag: string; outcome: string };
};

const font = (url: URL) => fetch(url).then((res) => res.arrayBuffer());

export async function renderOg({ sheet, label, lines, study }: OgInput) {
  const [archivo, mono] = await Promise.all([
    font(new URL('../_fonts/Archivo-SemiBold.woff', import.meta.url)),
    font(new URL('../_fonts/IBMPlexMono-Regular.woff', import.meta.url)),
  ]);
  const monoStyle = { fontFamily: 'Plex Mono', textTransform: 'uppercase' as const };
  const headline = study ? 72 : 92;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: PAPER, padding: 24, color: INK }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', border: `1px solid ${INK}` }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '48px 48px 0' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: 36,
                borderBottom: `1px solid ${INK}`,
              }}
            >
              <svg width="129" height="42" viewBox="44 -699 2186 711">
                <path fill={INK} d={SM} />
                <path fill={SIGNAL} d={C} />
              </svg>
              <div style={{ ...monoStyle, fontSize: 18, letterSpacing: 0.7, color: GRAPHITE }}>
                {`Sheet ${sheet} / 0${site.totalSheets} · ${label}`}
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: study ? 40 : 28,
                fontFamily: 'Archivo',
                fontSize: headline,
                lineHeight: 1,
                letterSpacing: headline * -0.03,
              }}
            >
              {lines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
            {study ? (
              <div style={{ display: 'flex', flexDirection: 'column', marginTop: 34 }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      marginRight: 14,
                      background: study.kind === 'client' ? INK : 'transparent',
                      border: `1px solid ${INK}`,
                    }}
                  />
                  <div style={{ ...monoStyle, fontSize: 18, letterSpacing: 0.7 }}>{study.tag}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', marginTop: 30 }}>
                  <div style={{ width: 12, height: 12, marginRight: 16, background: SIGNAL }} />
                  <div style={{ fontFamily: 'Archivo', fontSize: 40, letterSpacing: -1 }}>{study.outcome}</div>
                </div>
              </div>
            ) : null}
          </div>
          <div style={{ display: 'flex', borderTop: `1px solid ${INK}`, height: 49 }}>
            <div
              style={{
                ...monoStyle,
                width: 296,
                paddingLeft: 48,
                display: 'flex',
                alignItems: 'center',
                fontSize: 16,
                letterSpacing: 0.6,
                borderRight: `1px solid ${INK}`,
              }}
            >
              {site.name}
            </div>
            <div style={{ ...monoStyle, paddingLeft: 24, display: 'flex', alignItems: 'center', fontSize: 16, letterSpacing: 0.6 }}>
              {site.location}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Archivo', data: archivo, weight: 600, style: 'normal' },
        { name: 'Plex Mono', data: mono, weight: 400, style: 'normal' },
      ],
    },
  );
}
