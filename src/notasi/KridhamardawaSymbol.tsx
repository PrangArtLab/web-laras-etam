import React, { useState } from 'react';

/**
 * Render satu simbol Kridhamardawa.
 * 1. Coba SVG hasil ekspor dari TTF resmi (public/glyphs/<weight>/U+XXXX.svg)
 * 2. Jika aset tidak ada / gagal dimuat, tampilkan karakter langsung dengan font
 *    Kridhamardawa (font sudah dimuat oleh fontLoader), sehingga simbol tetap terlihat.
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
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={glyphSvgPath(char, weight)}
        alt={char}
        height={size}
        className={`km-glyph ${className}`}
        style={{ height: size, width: 'auto', color: 'inherit' }}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <span
      className={`km-glyph-fallback ${className}`}
      style={{ fontFamily: '"Kridhamardawa", serif', fontSize: size, lineHeight: 1 }}
    >
      {char}
    </span>
  );
}
