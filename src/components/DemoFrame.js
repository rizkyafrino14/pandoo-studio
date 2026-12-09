'use client';

import { useEffect, useRef, useState } from 'react';

// Pratinjau website demo yang asli (bukan gambar), diperkecil agar pas di wadahnya.
// `width` menentukan lebar layar yang ditiru (1280 desktop, 390 ponsel).
// `auto`: menggulir sendiri. Tanpa `auto`: menggulir saat kartu disorot.
export default function DemoFrame({ id, title, auto = false, eager = auto, width = 1280, className = 'aspect-16/10' }) {
  const boxRef = useRef(null);
  const base = width < 600 ? width * 2 : 800;
  const [size, setSize] = useState({ scale: 0, shift: 0 });
  const [height, setHeight] = useState(base);

  const measure = () => {
    const box = boxRef.current;
    if (!box) return;
    const scale = box.clientWidth / width;
    const doc = box.querySelector('iframe')?.contentDocument;
    const full = Math.max(base, doc?.body?.scrollHeight || base);
    setHeight(full);
    setSize({ scale, shift: Math.min(0, box.clientHeight - full * scale) });
  };

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(boxRef.current);
    // Jika iframe sudah selesai dimuat sebelum React aktif, onLoad tidak terpanggil lagi.
    measure();
    return () => observer.disconnect();
  }, [id]);

  return (
    <div ref={boxRef} className={`overflow-hidden bg-mist [contain:inline-size] ${className}`}>
      <div className={auto ? 'demo-auto' : 'demo-hover'} style={{ '--shift': `${size.shift}px` }}>
        <iframe
          src={`/demo/${id}.html`}
          title={title}
          loading={eager ? 'eager' : 'lazy'}
          tabIndex={-1}
          aria-hidden="true"
          scrolling="no"
          onLoad={measure}
          className="pointer-events-none origin-top-left border-0"
          style={{ width, height, transform: `scale(${size.scale})`, marginBottom: height * (size.scale - 1) }}
        />
      </div>
    </div>
  );
}
