'use client';

import Image from 'next/image';

export default function InternationalTransport() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1600px] mx-auto px-4">
        <div 
          className="relative select-none"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          style={{ 
            userSelect: 'none',
            WebkitUserSelect: 'none',
            MozUserSelect: 'none',
            msUserSelect: 'none'
          }}
        >
          <Image
            src="/international-transport.svg"
            alt="Version transport international - DAF XF 480 HP Super Space Cab"
            width={1400}
            height={500}
            className="w-full h-auto pointer-events-none"
            priority
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}
