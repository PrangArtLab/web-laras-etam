import React, { useState } from 'react';

/**
 * Render satu simbol Kridhamardawa.
 * 1. Coba SVG hasil ekspor dari TTF resmi (public/glyphs/<weight>/U+XXXX.svg)
 * 2. Jika aset tidak ada / gagal dimuat, tampilkan karakter langsung dengan font
 *    Kridhamardawa (font sudah dimuat oleh fontLoader), sehingga simbol tetap terlihat.
 *
 * Perbaikan: sebelumnya SVG dirender sebagai <img>. Warna CSS (currentColor) tidak
 * pernah berlaku pada <img>, sehingga simbol selalu hitam dan tidak terlihat di
 * tema gelap. Sekarang SVG dipakai sebagai CSS mask sehingga mewarisi `color`
 * dari induknya (sama seperti ikon lain di palet, floating, dan pita alat).
 */
export function glyphSvgPath(char: string, weight: 'regular' | 'bold' = 'regular'): string {
  const hex = char.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0');
  return `/glyphs/${weight}/U+${hex}.svg`;
}

interface Props {
  char: string;
  weight?: 'regular' | 'bold';
  size?: number;
  className?: string;
}

export function KridhamardawaSymbol({ char, weight = 'regular', size = 28, className = '' }: Props) {
  const src = glyphSvgPath(char, weight);
  // Simpan URL yang gagal (bukan boolean) agar otomatis dicoba ulang saat char/weight berubah.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <span
        role="img"
        aria-label={char}
        className={`km-glyph-fallback ${className}`}
        style={{
          fontFamily: '"Kridhamardawa", serif',
          fontSize: size,
          lineHeight: 1,
          display: 'inline-block',
          verticalAlign: 'middle',
          color: 'inherit',
        }}
      >
        {char}
      </span>
    );
  }

  const maskUrl = `url("${src}")`;
  const maskStyle: React.CSSProperties = {
    display: 'inline-block',
    width: size,
    height: size,
    verticalAlign: 'middle',
    backgroundColor: 'currentColor',
    WebkitMaskImage: maskUrl,
    maskImage: maskUrl,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
  };

  return (
    <>
      {/* Pemuat tersembunyi: hanya untuk mendeteksi aset SVG yang tidak ada / gagal dimuat */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        style={{ display: 'none' }}
        onError={() => setFailedSrc(src)}
      />
      <span
        role="img"
        aria-label={char}
        className={`km-glyph ${className}`}
        style={maskStyle}
      />
    </>
  );
}
