import { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  X,
  FileText,
  FolderGit2,
  Mail,
  RotateCcw,
  Bot,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actionType?: 'cv' | 'projects' | 'contact';
}

const QUICK_PROMPTS = [
  {
    label: '🚀 Profil IA & Full-Stack',
    prompt: 'Résume-moi le profil de Taha et sa spécialisation en Intelligence Artificielle.',
  },
  {
    label: '🧠 Projet FolioMind (RAG)',
    prompt: 'Explique-moi l’architecture technique et les fonctionnalités de FolioMind.',
  },
  {
    label: '📊 Projets ML & Cybersécurité',
    prompt: 'Quels sont les résultats clés de HYDRO-MAROC et FraudShield SOC ?',
  },
  {
    label: '💼 Stage & Disponibilité',
    prompt: 'Quelle est l’expérience de stage de Taha et quel type d’opportunité recherche-t-il ?',
  },
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome-msg',
  role: 'assistant',
  content:
    "Bonjour ! Je suis le jumeau IA de Taha Idrissi. Posez-moi vos questions sur son parcours en Intelligence Artificielle, ses projets (FolioMind, HYDRO-MAROC, FraudShield SOC) ou téléchargez directement son CV.",
  actionType: 'cv',
};

function detectLanguage(text: string): 'ar' | 'darija' | 'en' | 'fr' {
  const hasArabicScript = /[\u0600-\u06FF]/.test(text);
  if (hasArabicScript) {
    const darijaWords = /(شنو|شكون|علاش|كيفاش|فين|بغيت|واش|ديال|مزيان|هاد|دابا|خدم|قرا)/;
    return darijaWords.test(text) ? 'darija' : 'ar';
  }
  const lower = text.toLowerCase();
  const enWords = /\b(what|who|how|projects|skills|resume|cv|experience|internship|available|tell|about|hello|hi)\b/;
  if (enWords.test(lower)) return 'en';
  return 'fr';
}

function getLocalFallbackReply(userText: string): { content: string; actionType?: ChatMessage['actionType'] } {
  const lang = detectLanguage(userText);
  const q = userText.toLowerCase();

  if (q.includes('foliomind') || q.includes('rag') || q.includes('document')) {
    if (lang === 'ar') {
      return {
        content:
          "مشروع FolioMind هو منصة SaaS متكاملة لتحليل والبحث في المستندات الطويلة (AR/FR/EN) باستعمال Hybrid RAG (RRF) و OCR Vision و Gemini API مع استشهاد دقيق بأرقام الصفحات. تم تطويره بـ Python, FastAPI, React, TypeScript, PostgreSQL (pgvector) و Docker، وهو منشور على folio-mind-eight.vercel.app.",
        actionType: 'projects',
      };
    }
    if (lang === 'darija') {
      return {
        content:
          "FolioMind هو واحد المنصة SaaS ذكية دارها طه باش تحلل وتهضر مع ملفات PDF طويلة بالفرنسية والعربية والإنجليزية. خدامة بـ Hybrid RAG (RRF) و OCR Vision و Gemini API وكتعطيك الإجابة بالصفحة الدقيقة ديالها. مبنية بـ FastAPI و React و PostgreSQL (pgvector) و Docker.",
        actionType: 'projects',
      };
    }
    if (lang === 'en') {
      return {
        content:
          "FolioMind is a multilingual SaaS platform (AR/FR/EN) built with Python, FastAPI, React, TypeScript, PostgreSQL (pgvector), and Docker. It leverages Hybrid RAG (RRF), Vision OCR, and the Gemini API to query long documents with exact page citations, summaries, mind maps, quizzes, and PDF/Word/Markdown exports.",
        actionType: 'projects',
      };
    }
    return {
      content:
        "FolioMind est une plateforme SaaS multilingue (AR/FR/EN) conçue avec Python, FastAPI, React, TypeScript, PostgreSQL (pgvector) et Docker. Elle combine un pipeline RAG Hybride (RRF), OCR Vision et l'API Gemini pour interroger des documents longs avec citations exactes par page, résumés, cartes mentales et quiz interactifs.",
      actionType: 'projects',
    };
  }

  if (q.includes('hydro') || q.includes('barrage') || q.includes('fraud') || q.includes('soc') || q.includes('ml')) {
    if (lang === 'ar' || lang === 'darija') {
      return {
        content:
          "أنجز طه مشروعين بارزين في Machine Learning:\n• HYDRO-MAROC : نظام تنبؤ بالإجهاد المائي لـ 16 سداً مغربياً بدقة R² = 0,9991 (J+30) باستعمال ACP و SMOTE وتصور 3D WebGL مع واجهة C# .NET 8 (WPF).\n• FraudShield SOC : نظام هجين لكشف الاحتيال البنكي على 284,807 معاملة بمعدل Recall 97,97% وتقليص الخسائر بـ 88,4% مع تفسير SHAP Waterfall وامتثال Loi 09-08.",
        actionType: 'projects',
      };
    }
    if (lang === 'en') {
      return {
        content:
          "Taha built two flagship ML & Decision Support systems:\n• HYDRO-MAROC: Predictive water-stress platform for 16 Moroccan dams (R² = 0.9991 at J+30, ACP, SMOTE F1 = 99.72%) with 3D WebGL visualization and a C# .NET 8 (WPF) desktop interface.\n• FraudShield SOC: Hybrid banking fraud detection across 284,807 transactions achieving 97.97% recall, -88.4% loss reduction, SHAP Waterfall XAI, and Loi 09-08 compliance.",
        actionType: 'projects',
      };
    }
    return {
      content:
        "Taha a développé deux systèmes majeurs en Machine Learning & Aide à la Décision :\n• HYDRO-MAROC : Prévision du stress hydrique de 16 barrages marocains à J+30 (R² = 0,9991, ACP, SMOTE F1 = 99,72%) avec visualisation 3D WebGL et interface C# .NET 8 (WPF).\n• FraudShield SOC : Détection hybride de fraude sur 284 807 transactions (Recall 97,97%, -88,4% de pertes financières), explicabilité SHAP Waterfall, API FastAPI sécurisée et conformité Loi 09-08.",
      actionType: 'projects',
    };
  }

  if (q.includes('cv') || q.includes('stage') || q.includes('contact') || q.includes('expérience') || q.includes('experience') || q.includes('تدريب') || q.includes('سيرة')) {
    if (lang === 'ar' || lang === 'darija') {
      return {
        content:
          "طه طالب مهندس في السنة الثانية من سلك المهندسين (CI2) بمدرسة ISMAGI بالرباط، تخصص Intelligence Artificielle & Data Science. أنجز تدريباً تقنياً في وزارة إعداد التراب الوطني والتعمير والإسكان وسياسة المدينة (Laravel, React, MinIO, Docker). يمكنك تحميل سيرته الذاتية أو التواصل معه مباشرة.",
        actionType: 'cv',
      };
    }
    if (lang === 'en') {
      return {
        content:
          "Taha is a 4th-year (CI2) Computer Engineering student at ISMAGI Rabat specializing in Artificial Intelligence & Data Science. He completed a Full-Stack engineering internship at the Ministry of Housing & Urban Planning (Laravel, React, MinIO, Docker). You can download his CV or reach out via email at jamalidrissitaha07@gmail.com.",
        actionType: 'cv',
      };
    }
    return {
      content:
        "Taha est élève ingénieur en 2ème année du cycle d'ingénieur (CI2) à l'ISMAGI Rabat, spécialisé en Intelligence Artificielle & Data Science. Il a réalisé un stage technique Full-Stack au Ministère de l'Aménagement du Territoire National, de l'Urbanisme, de l'Habitat et de la Politique de la Ville (Laravel, React, MinIO, Docker).",
      actionType: 'cv',
    };
  }

  if (lang === 'ar') {
    return {
      content:
        "محمد طه جمال الإدريسي طالب مهندس في سلك المهندسين (CI2) بـ ISMAGI بالرباط، متخصص في Intelligence Artificielle & Data Science وتطوير Full-Stack (Python, FastAPI, React, C# .NET 8, Laravel, Docker). يمكنك سؤالي عن مشاريعه مثل FolioMind و HYDRO-MAROC و FraudShield SOC.",
      actionType: 'projects',
    };
  }
  if (lang === 'darija') {
    return {
      content:
        "محمد طه جمال الإدريسي طالب مهندس فـ ISMAGI بالرباط، تخصص Intelligence Artificielle & Data Science وتطوير Full-Stack (Python, FastAPI, React, C# .NET 8, Laravel, Docker). سولني على أي مشروع بحال FolioMind أو HYDRO-MAROC أو FraudShield SOC، ولا تيليشارجي الـ CV ديالو مباشرة.",
      actionType: 'cv',
    };
  }
  if (lang === 'en') {
    return {
      content:
        "Mohamed Taha Jamal Idrissi is a Computer Engineering student (CI2) at ISMAGI Rabat specializing in Artificial Intelligence, Data Science, and Full-Stack Development (Python, FastAPI, React, C# .NET 8, Laravel, Docker). Feel free to ask about FolioMind, HYDRO-MAROC, FraudShield SOC, or download his CV.",
      actionType: 'cv',
    };
  }
  return {
    content:
      "Mohamed Taha Jamal Idrissi est élève ingénieur (CI2) à l'ISMAGI Rabat, spécialisé en Intelligence Artificielle, Data Science et Développement Full-Stack (Python, FastAPI, React, C# .NET 8, Laravel, Docker). N'hésitez pas à m'interroger sur ses projets (FolioMind, HYDRO-MAROC, FraudShield SOC) ou à consulter son CV.",
    actionType: 'cv',
  };
}

export default function CareerTwinChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      if (!isOpen) setShowWelcomeToast(true);
    }, 2500);

    const hideTimer = setTimeout(() => {
      setShowWelcomeToast(false);
    }, 11500);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleOpen = () => {
    setIsOpen(true);
    setShowWelcomeToast(false);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  const scrollToSection = (selector: string) => {
    setIsOpen(false);
    setTimeout(() => {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const detectActionFromText = (text: string): ChatMessage['actionType'] | undefined => {
    const lower = text.toLowerCase();
    if (lower.includes('cv') || lower.includes('curriculum') || lower.includes('سيرة')) return 'cv';
    if (lower.includes('contact') || lower.includes('email') || lower.includes('تواصل')) return 'contact';
    if (lower.includes('foliomind') || lower.includes('hydro') || lower.includes('fraud') || lower.includes('projet')) {
      return 'projects';
    }
    return undefined;
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error('Fallback triggered');
      }

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        actionType: detectActionFromText(`${trimmed} ${data.reply}`),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const fallback = getLocalFallbackReply(trimmed);
      const fallbackMsg: ChatMessage = {
        id: `ai-fb-${Date.now()}`,
        role: 'assistant',
        content: fallback.content,
        actionType: fallback.actionType,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[520px] max-h-[80vh] rounded-2xl glass-panel-strong border border-accent-cyan/30 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-[#0d1333] via-[#131842] to-[#0d1333] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-accent-cyan/40 bg-[#0a0e27]">
                <img
                  src="/images/logo.png"
                  alt="Taha AI"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0a0e27]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display font-bold text-sm text-white">
                    Taha AI • Assistant Carrière
                  </h3>
                  <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
                </div>
                <p className="text-[11px] text-slate-400">
                  Recrutement, Projets IA & Parcours • FR / EN / AR
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                title="Nouvelle conversation"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Fermer"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-accent-cyan to-accent-purple text-white rounded-br-sm shadow-md'
                      : 'bg-white/[0.06] text-slate-200 border border-white/10 rounded-bl-sm'
                  }`}
                >
                  {msg.content}

                  {/* Contextual Smart Action Button */}
                  {msg.role === 'assistant' && msg.actionType === 'cv' && (
                    <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-wrap gap-2">
                      <a
                        href="/images/cv-professionnel.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-accent-cyan/15 hover:bg-accent-cyan/25 text-accent-cyan border border-accent-cyan/30 text-[11px] font-medium transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Télécharger le CV (PDF)</span>
                      </a>
                    </div>
                  )}

                  {msg.role === 'assistant' && msg.actionType === 'projects' && (
                    <div className="mt-2.5 pt-2 border-t border-white/10">
                      <button
                        onClick={() => scrollToSection('#projects')}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-accent-purple/20 hover:bg-accent-purple/30 text-purple-200 border border-accent-purple/30 text-[11px] font-medium transition-colors"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" />
                        <span>Explorer tous les projets</span>
                      </button>
                    </div>
                  )}

                  {msg.role === 'assistant' && msg.actionType === 'contact' && (
                    <div className="mt-2.5 pt-2 border-t border-white/10">
                      <button
                        onClick={() => scrollToSection('#contact')}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/30 text-[11px] font-medium transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Aller au formulaire de contact</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Quick Prompt Chips (shown when conversation just started) */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => sendMessage(item.prompt)}
                    className="text-left px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-accent-cyan/15 text-slate-300 hover:text-accent-cyan border border-white/10 hover:border-accent-cyan/40 text-[11px] transition-all duration-200"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-400 px-3 py-2 rounded-2xl bg-white/[0.04] border border-white/10 w-fit">
                <Bot className="w-3.5 h-3.5 text-accent-cyan animate-pulse" />
                <span>Analyse en cours...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#080c20]/90 border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez une question sur Taha..."
              className="flex-1 bg-white/5 border border-white/10 focus:border-accent-cyan/50 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Envoyer"
              className="w-9 h-9 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple flex items-center justify-center text-white disabled:opacity-40 hover:shadow-glow transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Welcome Toast Bubble + Floating Launcher */}
      <div className="flex items-center gap-3">
        {!isOpen && showWelcomeToast && (
          <div className="relative max-w-[260px] sm:max-w-[300px] glass-panel-strong border border-accent-cyan/35 rounded-2xl px-4 py-3 shadow-xl text-xs text-slate-200 leading-relaxed">
            <button
              onClick={() => setShowWelcomeToast(false)}
              aria-label="Fermer l'accueil"
              className="absolute top-2 right-2 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <p className="pr-3">
              👋 <span className="font-semibold text-white">Bienvenue !</span> Je suis le{' '}
              <span className="text-accent-cyan font-medium">jumeau IA de Taha</span>. Une
              question sur ses projets IA ou son parcours ?
            </p>
          </div>
        )}

        <button
          onClick={() => (isOpen ? setIsOpen(false) : handleOpen())}
          className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#0d1333] to-[#161c45] hover:from-[#121a42] hover:to-[#1d2459] border border-accent-cyan/40 shadow-lg hover:shadow-glow transition-all duration-300"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center">
            {isOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Sparkles className="w-5 h-5 text-white" />
            )}
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#0a0e27] animate-pulse" />
          </div>
          <div className="text-left hidden sm:block">
            <div className="font-display font-bold text-xs text-white group-hover:text-accent-cyan transition-colors">
              Taha AI • Assistant Carrière
            </div>
            <div className="text-[11px] text-slate-400">
              Questions sur mon profil & projets
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}