import React from 'react';
import { BarChart, Users, Settings, CheckCircle2 } from 'lucide-react';

const Manager: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary-900/50 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Gestão inteligente para negócios modernos</h1>
            <p className="text-xl text-slate-300 mb-8">
              Automatize agendamentos, reduza no-shows e foque no que realmente importa: atender bem seus clientes.
            </p>
            <button className="bg-secondary-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-secondary-500 transition-colors shadow-lg shadow-secondary-900/20">
              Começar teste grátis
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-xl border border-slate-100">
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">Economia de Tempo</p>
            <p className="text-4xl font-bold text-slate-900 mt-2">15h<span className="text-lg text-slate-400 font-normal">/semana</span></p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-xl border border-slate-100">
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">Redução de Faltas</p>
            <p className="text-4xl font-bold text-emerald-600 mt-2">-45%</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-xl border border-slate-100">
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">Aumento de Receita</p>
            <p className="text-4xl font-bold text-primary-600 mt-2">+20%</p>
          </div>
        </div>
      </div>

      {/* Solutions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Tudo o que seu negócio precisa</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <Settings className="w-6 h-6 text-white" />,
              bg: 'bg-blue-500',
              title: "Gestão Automatizada",
              desc: "Configure horários, serviços e profissionais uma única vez. O sistema gerencia os encaixes automaticamente."
            },
            {
              icon: <Users className="w-6 h-6 text-white" />,
              bg: 'bg-purple-500',
              title: "Base de Clientes",
              desc: "Histórico completo de atendimentos, preferências e dados de contato dos seus clientes em um lugar seguro."
            },
            {
              icon: <BarChart className="w-6 h-6 text-white" />,
              bg: 'bg-indigo-500',
              title: "Relatórios Financeiros",
              desc: "Acompanhe o faturamento, ticket médio e desempenho por profissional em tempo real."
            }
          ].map((item, idx) => (
            <div key={idx} className="group p-8 rounded-2xl bg-white border border-slate-200 hover:border-primary-200 hover:shadow-xl transition-all duration-300">
              <div className={`w-12 h-12 ${item.bg} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Teaser */}
      <div className="bg-slate-50 py-24 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Planos que cabem no seu bolso</h2>
          <p className="text-slate-600 mb-10 text-lg">
            Sem contratos de fidelidade. Cancele quando quiser.
          </p>
          
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden flex flex-col md:flex-row">
            <div className="p-8 md:p-12 flex-1 text-left">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Profissional</h3>
              <p className="text-slate-500 mb-6">Perfeito para autônomos e pequenas clínicas.</p>
              <ul className="space-y-4 mb-8">
                {['Agenda ilimitada', 'Lembretes via WhatsApp', 'Link de agendamento personalizado', 'Suporte prioritário'].map((feat, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle2 size={20} className="text-emerald-500 mr-3" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 p-8 md:p-12 flex flex-col justify-center items-center border-t md:border-t-0 md:border-l border-slate-100 w-full md:w-80">
              <p className="text-slate-500 mb-2">A partir de</p>
              <p className="text-5xl font-extrabold text-slate-900 mb-6">R$ 49<span className="text-xl font-normal text-slate-500">/mês</span></p>
              <button className="w-full bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
                Assinar Agora
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manager;