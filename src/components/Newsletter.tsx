'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function Newsletter() {
  const t = useTranslations('homepage');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');
    
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || 'Merci pour votre inscription!');
        setEmail('');
      } else {
        setMessage(data.error || 'Une erreur est survenue. Veuillez réessayer.');
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      setMessage('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Newsletter Form */}
          <div>
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="bg-[#B20C0F] text-white px-6 py-2 rounded-full text-sm font-semibold">
                {t('newsletter')}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold text-[#B20C0F] mb-6">
              {t('newsletterTitle')}
            </h2>

            {/* Email Form */}
            <form onSubmit={handleSubmit} className="mb-4">
              <div className="flex gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('emailPlaceholder')}
                  required
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B20C0F] focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-[#B20C0F] text-white font-semibold rounded-lg hover:bg-[#8A0A0C] transition-colors duration-300 disabled:opacity-50"
                >
                  {isSubmitting ? t('sending') : t('subscribe')}
                </button>
              </div>
            </form>

            {/* Success Message */}
            {message && (
              <p className="text-green-600 text-sm">{message}</p>
            )}

            {/* Privacy Notice */}
            <p className="text-gray-500 text-sm">
              {t('privacyNotice')}
            </p>
          </div>

          {/* Right Side - Image */}
          <div className="relative rounded-2xl overflow-hidden">
            <Image
              src="/youness aliouane Second lease DAF trucks Maroc - secondlease.ma.webp"
              alt="Second Lease DAF Trucks Morocco"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
