import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Shield, Sparkles, Zap, Smartphone, BarChart3, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-sm font-medium mb-8 animate-fade-in-up">
            <Sparkles size={16} />
            <span>A nova era do agendamento chegou</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
            Seu tempo vale ouro.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
              Deixe a IA organizar sua agenda.
            </span>
          </h1>
          
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 mb-10">
            O AgendAI conecta clientes e empresas de forma inteligente. Esqueça as ligações e mensagens intermináveis. Agendamento automático, 24/7.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/cliente" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 shadow-lg hover:shadow-xl transition-all duration-200">
              Sou Cliente
            </Link>
            <Link to="/gestor" className="inline-flex items-center justify-center px-8 py-4 border border-slate-200 text-base font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 shadow-sm hover:shadow transition-all duration-200">
              Sou Gestor
            </Link>
          </div>
        </div>

        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[10%] left-[20%] w-72 h-72 bg-secondary-200/30 rounded-full blur-3xl mix-blend-multiply animate-blob"></div>
          <div className="absolute top-[20%] right-[20%] w-72 h-72 bg-primary-200/30 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-[40%] w-72 h-72 bg-purple-200/30 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-4000"></div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Por que escolher o AgendAI?</h2>
            <p className="mt-4 text-lg text-slate-600">Tecnologia avançada simplificada para o seu dia a dia.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="w-8 h-8 text-primary-600" />,
                title: "Disponibilidade 24/7",
                description: "Seu calendário nunca dorme. Agende horários a qualquer momento, de qualquer lugar, sem depender de horário comercial."
              },
              {
                icon: <Zap className="w-8 h-8 text-secondary-600" />,
                title: "Agendamento Instantâneo",
                description: "Sem trocas de mensagens. Nossa IA encontra o melhor horário compatível em segundos e confirma automaticamente."
              },
              {
                icon: <Shield className="w-8 h-8 text-emerald-600" />,
                title: "Segurança e Privacidade",
                description: "Seus dados estão protegidos com criptografia de ponta a ponta. Foco total na sua privacidade."
              }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                <div className="bg-white w-14 h-14 rounded-xl flex items-center justify-center shadow-sm mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Segment Selection */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8">
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm hover:border-primary-500/50 transition-colors cursor-pointer group">
                <div className="bg-primary-500/20 p-3 rounded-lg text-primary-400 group-hover:text-primary-300 transition-colors">
                  <Smartphone size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Para Clientes</h3>
                  <p className="text-slate-400 mb-4">Encontre serviços, compare horários e agende em segundos. Tudo em um só app.</p>
                  <Link to="/cliente" className="flex items-center text-primary-400 hover:text-primary-300 font-medium">
                    Saiba mais <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-2xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm hover:border-secondary-500/50 transition-colors cursor-pointer group">
                <div className="bg-secondary-500/20 p-3 rounded-lg text-secondary-400 group-hover:text-secondary-300 transition-colors">
                  <BarChart3 size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Para Gestores</h3>
                  <p className="text-slate-400 mb-4">Centralize sua agenda, reduza faltas com lembretes automáticos e cresça seu negócio.</p>
                  <Link to="/gestor" className="flex items-center text-secondary-400 hover:text-secondary-300 font-medium">
                    Saiba mais <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative">
               <img 
                 src="https://picsum.photos/800/600?grayscale" 
                 alt="App dashboard preview" 
                 className="rounded-2xl shadow-2xl border border-slate-700 opacity-90 hover:opacity-100 transition-opacity duration-500"
               />
               <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-primary-600 to-secondary-600 p-6 rounded-2xl shadow-xl max-w-xs hidden sm:block">
                 <p className="text-white font-medium text-lg mb-2">"Reduzimos nossas faltas em 40% no primeiro mês usando AgendAI."</p>
                 <p className="text-white/80 text-sm">- Clínica Estética Bem-Estar</p>
               </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;