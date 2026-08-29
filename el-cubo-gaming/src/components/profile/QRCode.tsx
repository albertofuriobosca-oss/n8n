'use client';

import { useEffect, useState } from 'react';
import QRCodeLib from 'qrcode';

export function QRCode({ value, size = 180 }: { value: string; size?: number }) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    QRCodeLib.toDataURL(value, {
      width: size,
      margin: 1,
      color: { dark: '#e6ecff', light: '#00000000' },
    }).then((url) => {
      if (active) setDataUrl(url);
    });
    return () => {
      active = false;
    };
  }, [value, size]);

  if (!dataUrl) {
    return <div className="animate-pulse rounded-xl bg-cube-panel2" style={{ width: size, height: size }} />;
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={dataUrl} alt="Código QR de cliente" width={size} height={size} className="rounded-xl" />;
}
