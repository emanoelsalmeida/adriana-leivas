import React from 'react';
import { createRoot } from 'react-dom/client';
import adrianaImage from './Gemini_Generated_Image_frspa5frspa5frsp.png';

// --- Icons (SVGs) ---
const CheckCircleIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const GlobeIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);

const ActivityIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
);

const ArrowRightIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const StarIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const CalendarIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

// --- Components ---

const Button = ({ children, className = "", variant = "primary", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }) => {
  const baseStyle = "inline-flex items-center justify-center px-8 py-4 text-lg font-bold transition-all transform hover:scale-105 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-500",
    secondary: "bg-white hover:bg-gray-50 text-emerald-700 border-2 border-emerald-600 focus:ring-emerald-500",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Header = () => (
  <header className="fixed w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
    <div className="container mx-auto px-4 py-4 flex justify-between items-center">
      <div className="font-bold text-2xl text-emerald-700 tracking-tight uppercase">
        ADRIANA<span className="text-slate-800">LEIVAS</span>
      </div>
      <nav className="hidden md:flex space-x-8">
        <a href="#metodologia" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Metodologia</a>
        <a href="#sobre" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Sobre</a>
        <a href="#depoimentos" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Resultados</a>
      </nav>
      <a
        href="#contact"
        className="hidden md:inline-block bg-emerald-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-emerald-700 transition-colors shadow-md"
      >
        Agendar Consultoria
      </a>
    </div>
  </header>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-white to-emerald-50/30"></div>
      {/* Abstract background pattern */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

        {/* Left Content (Text) */}
        <div className="w-full lg:w-1/2 text-left">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-full mb-8 animate-fade-in-up">
            <GlobeIcon className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-medium text-sm tracking-wide uppercase">Atendimento Online Global 🌎</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
            Emagreça até <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">30kg</span> em apenas <span className="underline decoration-emerald-400 decoration-4 underline-offset-4">90 dias</span>.
          </h1>

          <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
            Metodologia exclusiva desenvolvida pela fisiologista <strong>Adriana Leivas</strong>. 24 anos de experiência clínica focada na sua biologia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              QUERO EMAGRECIMENTO ACELERADO
              <ArrowRightIcon className="ml-2 w-5 h-5" />
            </Button>
          </div>
          <p className="text-sm text-slate-500 mt-6 flex items-center">
            <CheckCircleIcon className="w-4 h-4 text-emerald-500 mr-1" />
            Vagas Limitadas
          </p>
        </div>

        {/* Right Content (Image Placeholder) */}
        <div className="w-full lg:w-1/2 relative">
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-slate-200 group">
            {/* Placeholder Image Logic */}
            <img
              src={adrianaImage}
              alt="Adriana Leivas - Fisiologista"
              width="800"
              height="1000"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Overlay Card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 text-lg">Adriana Leivas</p>
                  <p className="text-emerald-600 text-sm">24 Anos de Experiência</p>
                </div>
                <div className="h-10 w-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <CheckCircleIcon className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
          {/* Background decorative blob */}
          <div className="absolute -bottom-10 -right-10 w-full h-full bg-emerald-100/50 rounded-full blur-3xl -z-10"></div>
        </div>

      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="metodologia" className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Metodologia Exclusiva</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Metodologia Adriana Leivas</h3>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Um sistema integrado que une fisiologia, nutrição inteligente e treino personalizado para desbloquear o seu metabolismo.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          {
            icon: <ActivityIcon className="w-10 h-10 text-emerald-600" />,
            title: "Fisiologia Aplicada",
            desc: "Análise profunda do seu metabolismo para identificar barreiras hormonais que impedem a queima de gordura."
          },
          {
            icon: <GlobeIcon className="w-10 h-10 text-blue-600" />,
            title: "Acompanhamento Online",
            desc: "Suporte contínuo onde você estiver. Monitoramento de resultados e ajustes semanais no protocolo."
          },
          {
            icon: <CalendarIcon className="w-10 h-10 text-purple-600" />,
            title: "Plano de 90 Dias",
            desc: "Um ciclo completo e estruturado para maximizar a perda de peso sem efeito sanfona."
          }
        ].map((feature, i) => (
          <div key={i} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-shadow duration-300">
            <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-sm mb-6">
              {feature.icon}
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
            <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Bio = () => (
  <section id="sobre" className="py-20 bg-slate-900 text-white overflow-hidden relative">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-900/10 blur-3xl"></div>

    <div className="container mx-auto px-4 relative z-10">
      <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        <div className="w-full md:w-1/2">
          {/* Placeholder for Bio Image - using a professional gradient div for now */}
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 shadow-2xl relative flex items-end">
            <img
              src={adrianaImage}
              alt="Adriana Leivas - 24 Anos de Experiência"
              loading="lazy"
              width="800"
              height="1000"
              className="absolute inset-0 w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
            />
            {/* Overlay content just in case we have an image later */}
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-slate-900 to-transparent">
              <div className="flex items-center space-x-2 mb-2">
                <div className="h-1 w-12 bg-emerald-500 rounded-full"></div>
                <span className="text-emerald-400 font-bold uppercase tracking-wider text-sm">Fisiologista Expert</span>
              </div>
              <p className="font-bold text-white text-xl">Adriana Leivas</p>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            24 Anos de <span className="text-emerald-400">Excelência</span>
          </h2>
          <p className="text-xl text-slate-300 mb-6 leading-relaxed">
            Olá, sou <strong>Adriana Leivas</strong>. Não sou apenas uma treinadora. Sou uma fisiologista dedicada a entender a ciência por trás do emagrecimento definitivo.
          </p>
          <div className="space-y-4 mb-8">
            <p className="text-slate-400">
              Minha missão é simplificar o complexo. Utilizando a <strong className="text-white">Metodologia Adriana Leivas</strong>, já ajudei centenas de pessoas a recuperarem sua autoestima e saúde, tudo de forma 100% online e acompanhada.
            </p>
            <p className="text-slate-400">
              O segredo não é comer menos, é comer certo para a sua fisiologia.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <p className="text-3xl font-bold text-white">24+</p>
              <p className="text-emerald-500 text-sm uppercase tracking-wider">Anos de Experiência</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-emerald-500 text-sm uppercase tracking-wider">Online & Global</p>
            </div>
          </div>

          <Button variant="primary">
            Conhecer Adriana
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section id="depoimentos" className="py-20 bg-emerald-50">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Histórias de Transformação</h2>
        <p className="text-slate-600">Resultados reais de quem aplicou o método.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            loss: "-28kg",
            time: "3 meses",
            text: "Eu já tinha tentado de tudo. O método da Adriana mudou minha vida porque tratou meu metabolismo, não só minha dieta.",
            author: "Carlos M."
          },
          {
            loss: "-15kg",
            time: "45 dias",
            text: "Impressionante como o acompanhamento online funciona. Senti a Adriana mais presente do que na academia presencial.",
            author: "Ana P."
          },
          {
            loss: "-32kg",
            time: "4 meses",
            text: "A seriedade dos 24 anos de experiência faz diferença. Não é promessa vazia, é ciência pura.",
            author: "Roberto S."
          }
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100">
            <div className="flex space-x-1 text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="text-slate-700 mb-6 italic">"{item.text}"</p>
            <div className="flex justify-between items-end border-t border-gray-100 pt-4">
              <div>
                <p className="font-bold text-slate-900">{item.author}</p>
                <p className="text-xs text-slate-500">Paciente Verificado</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-emerald-600">{item.loss}</p>
                <p className="text-xs text-slate-500">{item.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section id="contact" className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto bg-slate-900 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto para a sua melhor versão?
          </h2>
          <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
            As vagas para o acompanhamento personalizado com <strong>Adriana Leivas</strong> são limitadas. Não deixe sua saúde para depois.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href="#" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 transition-all transform hover:scale-105 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-400">
              QUERO AGENDAR AGORA
              <ArrowRightIcon className="ml-2 w-5 h-5" />
            </a>
          </div>
          <p className="mt-6 text-slate-500 text-sm">
            Link seguro para WhatsApp/Agendamento
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-50 py-12 border-t border-slate-200">
    <div className="container mx-auto px-4 text-center">
      <p className="text-slate-900 font-bold text-xl mb-4 uppercase tracking-widest">ADRIANA LEIVAS</p>
      <p className="text-slate-500 mb-8 max-w-md mx-auto">
        Metodologia científica para emagrecimento acelerado e saúde duradoura.
      </p>
      <div className="flex justify-center space-x-6 mb-8">
        <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">Instagram</a>
        <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">Facebook</a>
        <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">Email</a>
      </div>
      <p className="text-slate-400 text-sm">
        © {new Date().getFullYear()} Adriana Leivas. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-emerald-200 selection:text-emerald-900">
      <Header />
      <Hero />
      <Features />
      <Bio />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);