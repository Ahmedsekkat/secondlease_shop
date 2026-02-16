'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function FinancingSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Text Content */}
          <div>
            <h2 className="text-4xl font-bold text-[#B20C0F] mb-6">
              Financement jusqu'à 100%
            </h2>
            <p className="text-gray-600 text-base leading-relaxed">
              Nous vous accompagnons à chaque étape du financement de votre camion à travers des organismes de crédit partenaires, en vous proposant des solutions simples, flexibles et adaptées à votre activité. Notre objectif est de vous permettre d'investir sereinement, avec un montage financier clair et optimisé selon votre situation professionnelle, que ce soit via un crédit classique ou un crédit-leasing.
            </p>
          </div>

          {/* Right Side - Credit Cards Image */}
          <div className="relative w-full">
            <Image
              src="/financing-cards.png"
              alt="Credit options - Creadit Classique and Creadit Leasing"
              width={1200}
              height={900}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
