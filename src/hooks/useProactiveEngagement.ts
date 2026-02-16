'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface ProactiveMessage {
  message: string;
  trigger: string;
  language: 'darija' | 'french' | 'english';
}

export function useProactiveEngagement() {
  const pathname = usePathname();
  const [proactiveMessage, setProactiveMessage] = useState<ProactiveMessage | null>(null);
  const [hasShownMessage, setHasShownMessage] = useState(false);

  useEffect(() => {
    // Don't show if already shown in this session
    if (hasShownMessage) return;

    // Trigger 1: User on truck detail page for 20 seconds
    if (pathname?.includes('/camions/')) {
      const timer = setTimeout(() => {
        setProactiveMessage({
          message: getTruckPageMessage(),
          trigger: 'truck_page_view',
          language: 'french'
        });
        setHasShownMessage(true);
      }, 20000); // 20 seconds

      return () => clearTimeout(timer);
    }

    // Trigger 2: User on homepage for 15 seconds
    if (pathname === '/') {
      const timer = setTimeout(() => {
        setProactiveMessage({
          message: getHomepageMessage(),
          trigger: 'homepage_view',
          language: 'french'
        });
        setHasShownMessage(true);
      }, 15000); // 15 seconds

      return () => clearTimeout(timer);
    }

    // Trigger 3: User on trucks listing page for 30 seconds
    if (pathname?.includes('/camions') && !pathname?.includes('/camions/')) {
      const timer = setTimeout(() => {
        setProactiveMessage({
          message: getListingPageMessage(),
          trigger: 'listing_page_view',
          language: 'french'
        });
        setHasShownMessage(true);
      }, 30000); // 30 seconds

      return () => clearTimeout(timer);
    }

    // Trigger 4: User on contact/quote page
    if (pathname?.includes('/demande-offre') || pathname?.includes('/contact')) {
      const timer = setTimeout(() => {
        setProactiveMessage({
          message: getContactPageMessage(),
          trigger: 'contact_page_view',
          language: 'french'
        });
        setHasShownMessage(true);
      }, 10000); // 10 seconds

      return () => clearTimeout(timer);
    }

  }, [pathname, hasShownMessage]);

  // Exit intent detection
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownMessage) {
        setProactiveMessage({
          message: getExitIntentMessage(),
          trigger: 'exit_intent',
          language: 'french'
        });
        setHasShownMessage(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShownMessage]);

  const dismissMessage = () => {
    setProactiveMessage(null);
  };

  return { proactiveMessage, dismissMessage };
}

// Message generators
function getTruckPageMessage(): string {
  const messages = [
    "Intéressé par ce camion DAF? Je peux vous donner plus d'informations! 🚛",
    "Ce DAF vous plaît? Je peux vous aider à vérifier la disponibilité! 💬",
    "Besoin de détails sur ce camion? Je suis là pour vous aider! 😊",
    "Vous regardez ce DAF depuis un moment. Des questions? 🤔"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function getHomepageMessage(): string {
  const messages = [
    "Bienvenue chez Second Lease! 👋 Je peux vous aider à trouver le camion DAF parfait!",
    "Bonjour! Vous cherchez un camion DAF? Je peux vous guider! 🚛",
    "Salut! Besoin d'aide pour trouver votre prochain camion DAF? 😊",
    "Bienvenue! Je suis là pour vous aider à choisir le meilleur DAF! 💬"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function getListingPageMessage(): string {
  const messages = [
    "Vous cherchez quelque chose de spécifique? Je peux vous aider à filtrer nos DAF! 🔍",
    "Trop de choix? Je peux vous recommander le DAF idéal pour vos besoins! 🎯",
    "Besoin d'aide pour comparer nos camions DAF? Je suis là! 📊",
    "Je peux vous aider à trouver le DAF parfait selon votre budget et besoins! 💡"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function getContactPageMessage(): string {
  const messages = [
    "Besoin d'aide pour remplir le formulaire? Je peux vous assister! 📝",
    "Des questions avant de nous contacter? Je suis là! 💬",
    "Je peux vous aider à préparer votre demande de devis! 📄",
    "Vous avez des questions? Discutons avant d'envoyer le formulaire! 😊"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function getExitIntentMessage(): string {
  const messages = [
    "Attendez! Avez-vous trouvé ce que vous cherchiez? Je peux vous aider! 🙋‍♂️",
    "Avant de partir, puis-je vous aider à trouver votre camion DAF idéal? 🚛",
    "Ne partez pas sans avoir trouvé votre DAF! Je peux vous aider! 💬",
    "Un instant! J'ai peut-être le camion parfait pour vous! 🎯"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}
