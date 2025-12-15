import React from 'react';
import { Search, CalendarCheck, Bell, Star } from 'lucide-react';

const Client: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-primary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Agendamento sem estresse</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            O AgendAI coloca o controle do seu tempo nas suas mãos. Encontre os melhores profissionais e agende quando quiser.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 md:order-1">
             <img src="https://picsum.photos/600/400" alt="Person looking at phone" className="rounded-2xl shadow-lg" />
          </div>
          <div className="order-1 md:order-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-primary-100 p-2 rounded-lg text-primary-600">
                <Search size={24} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Encontre o que precisa</h2>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Médicos, dentistas, barbeiros, personal trainers e muito mais. Nossa busca inteligente ajuda você a encontrar o profissional certo perto de você, com avaliações reais e fotos de trabalhos anteriores.
            </p>
            <ul className="space-y-3">
              {['Busca por geolocalização', 'Filtros por preço e avaliação', 'Categorias variadas'].map((item, i) => (
                <li key={i} className="flex items-center text-slate-700">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-secondary-100 p-2 rounded-lg text-secondary-600">
                <Bell size={24} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Nunca mais esqueça</h2>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              A vida é corrida, mas o AgendAI ajuda você a se manter organizado. Receba lembretes automáticos via WhatsApp ou notificação push antes de cada compromisso.
            </p>
             <ul className="space-y-3">
              {['Lembretes personalizáveis', 'Sincronização com Google Calendar', 'Confirmação em um clique'].map((item, i) => (
                <li key={i} className="flex items-center text-slate-700">
                  <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
             <img src="https://picsum.photos/601/401" alt="Notification example" className="rounded-2xl shadow-lg" />
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-slate-50 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center mb-12">O que dizem nossos usuários</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 mb-6">"Facilitou demais minha vida. Consigo marcar meu corte de cabelo domingo à noite sem precisar falar com ninguém."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                  <div>
                    <p className="font-semibold text-sm">Usuário {i}</p>
                    <p className="text-slate-400 text-xs">Cliente AgendAI</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Client;