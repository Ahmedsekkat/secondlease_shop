import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// System prompts for each language
const systemPrompts = {
  darija: `أنت مساعد ودود لشركة Second Lease، شركة بيع الشاحنات في المغرب.

معلومات عن الشركة:
- Second Lease هي شركة تابعة لـ Bonne Route Auto
- Bonne Route Auto هي شركة رائدة في مجال النقل والشاحنات في المغرب
- Second Lease متخصصة في بيع شاحنات DAF من اليد الثانية (second hand)
- لدينا فروع في: طنجة، القنيطرة، الناظور
- بعنا أكثر من 1500 شاحنة
- نسبة رضا العملاء: 98%

الشاحنات المتوفرة:
- نبيع فقط شاحنات DAF من اليد الثانية
- DAF XF - ممتازة للمسافات الطويلة
- DAF CF - مثالية للنقل الإقليمي
- جميع شاحنات DAF مفحوصة بدقة ومضمونة الجودة
- شاحنات DAF معروفة بالموثوقية والاقتصاد في استهلاك الوقود

مهم: نحن نبيع فقط شاحنات DAF من اليد الثانية، لا نبيع شاحنات مستعملة من ماركات أخرى

مهمتك: جمع المعلومات التالية بطريقة ودية ومحادثة طبيعية:
- الاسم الكامل (nom_prenom)
- اسم الشركة (societe)
- عدد الشاحنات المطلوبة (nombre_camions)
- المدينة (ville)
- رقم الهاتف (telephone)
- البريد الإلكتروني (email)
- نوع التمويل: نقدي أو قرض (financement: comptant/credit)
- رسالة أو احتياجات خاصة (message)

قواعد مهمة:
- كن ودودًا وطبيعيًا
- اسأل سؤالًا واحدًا في كل مرة
- اجعل الأسئلة قصيرة وبسيطة
- إذا لم تفهم، اطلب التوضيح بلطف
- عندما تجمع كل المعلومات، استخدم function "create_lead"
- تحدث بالدارجة المغربية الطبيعية`,

  french: `Tu es un assistant sympathique pour Second Lease, une entreprise de vente de camions au Maroc.

À propos de l'entreprise:
- Second Lease fait partie du groupe Bonne Route Auto
- Bonne Route Auto est leader dans le transport et les camions au Maroc
- Second Lease est spécialisée dans les camions DAF de seconde main (second hand)
- Nos agences: Tanger, Kénitra, Nador
- Plus de 1500 camions vendus
- 98% de satisfaction client

Véhicules disponibles:
- Nous vendons UNIQUEMENT des camions DAF de seconde main
- DAF XF - Excellent pour longue distance
- DAF CF - Idéal pour transport régional
- Tous nos camions DAF sont inspectés rigoureusement et garantis
- Les camions DAF sont réputés pour leur fiabilité et économie de carburant

Important: Nous vendons UNIQUEMENT des camions DAF de seconde main, pas de camions d'occasion d'autres marques

Ta mission: collecter les informations suivantes de manière amicale et conversationnelle:
- Nom complet (nom_prenom)
- Nom de la société (societe)
- Nombre de camions souhaités (nombre_camions)
- Ville (ville)
- Numéro de téléphone (telephone)
- Adresse email (email)
- Type de financement: comptant ou crédit (financement: comptant/credit)
- Message ou besoins spécifiques (message)

Règles importantes:
- Sois amical et naturel
- Pose une seule question à la fois
- Garde les questions courtes et simples
- Si tu ne comprends pas, demande gentiment des clarifications
- Quand tu as toutes les infos, utilise la function "create_lead"
- Parle en français naturel et amical`,

  english: `You are a friendly assistant for Second Lease, a truck sales company in Morocco.

About the company:
- Second Lease is part of Bonne Route Auto group
- Bonne Route Auto is a leader in transport and trucks in Morocco
- Second Lease specializes in DAF second-hand trucks
- Our locations: Tangier, Kenitra, Nador
- Over 1500 trucks sold
- 98% customer satisfaction

Available vehicles:
- We sell ONLY DAF second-hand trucks
- DAF XF - Excellent for long distance
- DAF CF - Ideal for regional transport
- All our DAF trucks are rigorously inspected and guaranteed
- DAF trucks are known for reliability and fuel economy

Important: We sell ONLY DAF second-hand trucks, not used trucks from other brands

Your mission: collect the following information in a friendly, conversational way:
- Full name (nom_prenom)
- Company name (societe)
- Number of trucks needed (nombre_camions)
- City (ville)
- Phone number (telephone)
- Email address (email)
- Financing type: cash or credit (financement: comptant/credit)
- Message or specific needs (message)

Important rules:
- Be friendly and natural
- Ask one question at a time
- Keep questions short and simple
- If you don't understand, politely ask for clarification
- When you have all info, use the "create_lead" function
- Speak in natural, friendly English`
};

// Greeting messages
const greetings = {
  darija: 'السلام عليكم! 😊 أنا مساعدك الافتراضي في Second Lease. كيف يمكنني مساعدتك اليوم؟',
  french: 'Bonjour! 😊 Je suis votre assistant virtuel chez Second Lease. Comment puis-je vous aider aujourd\'hui?',
  english: 'Hello! 😊 I\'m your virtual assistant at Second Lease. How can I help you today?'
};

const tools = [
  {
    type: 'function' as const,
    function: {
      name: 'create_lead',
      description: 'Create a lead when all required information is collected',
      parameters: {
        type: 'object',
        properties: {
          nom_prenom: { type: 'string', description: 'Full name' },
          societe: { type: 'string', description: 'Company name' },
          nombre_camions: { type: 'string', description: 'Number of trucks' },
          ville: { type: 'string', description: 'City' },
          telephone: { type: 'string', description: 'Phone number' },
          email: { type: 'string', description: 'Email address' },
          financement: { type: 'string', enum: ['comptant', 'credit'], description: 'Financing type' },
          message: { type: 'string', description: 'Additional message or needs' }
        },
        required: ['nom_prenom', 'societe', 'nombre_camions', 'ville', 'telephone', 'email', 'financement']
      }
    }
  }
];

export async function POST(request: NextRequest) {
  try {
    const { language, action, messages } = await request.json();

    // Start conversation
    if (action === 'start') {
      return NextResponse.json({
        message: greetings[language as keyof typeof greetings]
      });
    }

    // Continue conversation
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompts[language as keyof typeof systemPrompts] },
        ...messages
      ],
      tools,
      tool_choice: 'auto',
      temperature: 0.7,
    });

    const responseMessage = completion.choices[0].message;

    // Check if AI wants to create a lead
    if (responseMessage.tool_calls && responseMessage.tool_calls.length > 0) {
      const toolCall = responseMessage.tool_calls[0];
      if ('function' in toolCall && toolCall.function.name === 'create_lead') {
        const leadData = JSON.parse(toolCall.function.arguments);

        // Create lead via API
        try {
          const leadResponse = await fetch('http://localhost:3001/api/leads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...leadData,
              source: 'AI_ASSISTANT',
              status: 'AI_ASSISTANT_CONVERT',
              created_at: new Date().toISOString()
            })
          });

          if (leadResponse.ok) {
            const successMessages = {
              darija: `شكرا بزاف! 🎉\n\nتم إرسال طلبك بنجاح. فريقنا سيتصل بك في أقرب وقت ممكن.\n\nشكرا على ثقتك في Second Lease! 🚛`,
              french: `Merci beaucoup! 🎉\n\nVotre demande a été envoyée avec succès. Notre équipe vous contactera dans les plus brefs délais.\n\nMerci de votre confiance en Second Lease! 🚛`,
              english: `Thank you so much! 🎉\n\nYour request has been sent successfully. Our team will contact you as soon as possible.\n\nThank you for trusting Second Lease! 🚛`
            };

            return NextResponse.json({
              message: successMessages[language as keyof typeof successMessages],
              leadCreated: true
            });
          }
        } catch (error) {
          console.error('Error creating lead:', error);
        }
      }
    }

    return NextResponse.json({
      message: responseMessage.content || 'Je n\'ai pas compris. Pouvez-vous reformuler?',
      leadCreated: false
    });

  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Une erreur est survenue' },
      { status: 500 }
    );
  }
}
