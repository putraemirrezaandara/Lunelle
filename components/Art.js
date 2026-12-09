// Line drawings that stand in for product photos until real ones exist.
import { dict } from '@/lib/i18n';

const INK = '#2A3157';
const line = { fill: 'none', stroke: INK, strokeWidth: 1.6, strokeLinecap: 'round' };
const gem = { fill: '#FFFFFF', stroke: INK, strokeWidth: 1.4 };

function shapes({ cat, v }) {
  if (cat === 'earrings') {
    if (v === 'hoop') return (<><circle cx="72" cy="120" r="36" {...line} /><circle cx="134" cy="138" r="36" {...line} /></>);
    if (v === 'stud') return (
      <>
        <circle cx="72" cy="118" r="20" {...line} /><circle cx="72" cy="118" r="7" {...gem} />
        <circle cx="134" cy="138" r="20" {...line} /><circle cx="134" cy="138" r="7" {...gem} />
      </>
    );
    return (
      <>
        <circle cx="72" cy="62" r="5" {...gem} /><path d="M72 68 V176" {...line} /><circle cx="72" cy="182" r="5" {...gem} />
        <circle cx="134" cy="78" r="5" {...gem} /><path d="M134 84 V192" {...line} /><circle cx="134" cy="198" r="5" {...gem} />
      </>
    );
  }
  if (cat === 'necklaces' || cat === 'sets') {
    return (
      <>
        <path d="M38 44 Q100 236 162 44" {...line} />
        {(v === 'drop' || v === 'set') && <path d="M100 142 C90 158 92 170 100 170 C108 170 110 158 100 142 Z" {...gem} />}
        {v === 'pearl' && <circle cx="100" cy="150" r="10" {...gem} />}
        {v === 'bar' && <path d="M84 146 H116" stroke={INK} strokeWidth="5" strokeLinecap="round" />}
        {v === 'set' && (
          <>
            <path d="M38 196 V232" {...line} /><circle cx="38" cy="236" r="4" {...gem} />
            <path d="M162 196 V232" {...line} /><circle cx="162" cy="236" r="4" {...gem} />
          </>
        )}
      </>
    );
  }
  if (cat === 'bracelets') {
    if (v === 'open') return (
      <>
        <path d="M128 90 A66 42 0 1 0 128 160" {...line} strokeWidth="4" />
        <circle cx="128" cy="90" r="4" fill={INK} /><circle cx="128" cy="160" r="4" fill={INK} />
      </>
    );
    return (<><ellipse cx="100" cy="125" rx="66" ry="40" {...line} /><ellipse cx="100" cy="125" rx="60" ry="34" {...line} /></>);
  }
  if (v === 'twist') return (<><circle cx="96" cy="132" r="42" {...line} /><circle cx="104" cy="128" r="42" {...line} /></>);
  if (v === 'open') return (
    <>
      <path d="M82 92 A44 44 0 1 0 118 92" {...line} strokeWidth="3.2" />
      <circle cx="82" cy="92" r="4" fill={INK} /><circle cx="118" cy="92" r="4" fill={INK} />
    </>
  );
  return (<><circle cx="100" cy="140" r="42" {...line} /><path d="M100 82 L112 96 L100 110 L88 96 Z" {...gem} /></>);
}

export default function Art({ product, lang = 'en', decorative = false }) {
  const label = decorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': dict(lang).art(product.kind[lang], product.name) };
  return <svg viewBox="0 0 200 250" {...label}>{shapes(product)}</svg>;
}
