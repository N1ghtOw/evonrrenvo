import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, Users, Zap, Shield, ChevronRight, X, Check, Code, Paintbrush, Briefcase } from 'lucide-react';

// --- Вспомогательные компоненты для разделов ---

const SectionWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);

const CoworkerLanding = () => {
  const [activeTab, setActiveTab] = useState('main'); // 'main', 'product', 'solutions', 'pricing'
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  // Данные для секции "Цены"
  const pricingPlans = [
    { name: "Starter", price: "0", features: ["До 5 человек", "2 ГБ хранилище", "Базовые чаты"] },
    { name: "Pro", price: "29", features: ["Безлимит команд", "100 ГБ хранилище", "AI-ассистент", "Приоритетная поддержка"], popular: true },
    { name: "Enterprise", price: "99", features: ["SAML SSO", "Персональный менеджер", "Неограниченное хранилище", "Безопасность VIP"] }
  ];

  // Данные для секции "Решения"
  const solutions = [
    { icon: <Code />, title: "Для разработчиков", desc: "Интеграция с GitHub, CI/CD уведомления и управление спринтами." },
    { icon: <Paintbrush />, title: "Для дизайнеров", desc: "Обсуждение макетов, фидбек в реальном времени и хранение ассетов." },
    { icon: <Briefcase />, title: "Для менеджеров", desc: "Глубокая аналитика, отчеты и контроль сроков в один клик." }
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans selection:bg-indigo-500/30">
      
      {/* --- Навигация --- */}
      <nav className="fixed top-0 w-full z-40 bg-slate-900/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 font-bold text-2xl tracking-tighter cursor-pointer"
            onClick={() => setActiveTab('main')}
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Users size={24} />
            </div>
            <span>COWORKER</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {[
              { id: 'product', label: 'Продукт' },
              { id: 'solutions', label: 'Решения' },
              { id: 'pricing', label: 'Цены' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`${activeTab === item.id ? 'text-indigo-400' : 'text-slate-400 hover:text-white'} transition-colors cursor-pointer`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button 
            onClick={() => { setIsAuthOpen(true); setAuthMode('login'); }}
            className="px-6 py-2.5 rounded-full bg-white text-slate-900 font-semibold hover:bg-indigo-50 transition-all active:scale-95 cursor-pointer"
          >
            Войти
          </button>
        </div>
      </nav>

      {/* --- Основной контент --- */}
      <main className="relative pt-32 pb-20 px-6 overflow-hidden">
        
        {/* Фоновые градиенты */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-purple-600/20 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            
            {/* ВКЛАДКА: ГЛАВНАЯ */}
            {activeTab === 'main' && (
              <SectionWrapper key="main">
                <div className="text-center">
                  <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
                    v2.0 уже доступна для команд
                  </span>
                  <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400 leading-tight">
                    Работай вместе. <br /> Твори быстрее.
                  </h1>
                  <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Coworker объединяет ваши чаты, задачи и документы в одном стильном пространстве. Наведите порядок в процессах.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button 
                      onClick={() => { setIsAuthOpen(true); setAuthMode('register'); }}
                      className="group px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-bold text-lg flex items-center gap-2 transition-all shadow-xl shadow-indigo-500/20 cursor-pointer"
                    >
                      Начать бесплатно
                      <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-2xl font-bold text-lg border border-slate-700 transition-all cursor-pointer">
                      Посмотреть демо
                    </button>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8 mt-32 text-left">
                    {[
                      { icon: <Zap className="text-yellow-400" />, title: "Мгновенный отклик", desc: "Синхронизация данных в реальном времени." },
                      { icon: <Users className="text-indigo-400" />, title: "Командный дух", desc: "Удобные инструменты для обсуждения проектов." },
                      { icon: <Shield className="text-emerald-400" />, title: "Безопасность", desc: "Шифрование корпоративного уровня." }
                    ].map((f, i) => (
                      <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors group">
                        <div className="mb-4 p-3 w-fit rounded-xl bg-slate-800 group-hover:scale-110 transition-transform">{f.icon}</div>
                        <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                        <p className="text-slate-400 leading-relaxed">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionWrapper>
            )}

            {/* ВКЛАДКА: ПРОДУКТ */}
            {activeTab === 'product' && (
              <SectionWrapper key="product">
                <div className="text-center mb-16">
                  <h2 className="text-5xl font-bold mb-6">Всё в одном месте</h2>
                  <p className="text-slate-400 text-lg">Больше не нужно переключаться между 10 вкладками.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                    {[
                      { t: "Умные задачи", d: "Автоматическое распределение нагрузки в команде." },
                      { t: "Живые документы", d: "Редактируйте файлы вместе, как в Google Docs, но быстрее." },
                      { t: "Каналы связи", d: "Тематические чаты для каждого проекта." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                          <Check size={18} />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold mb-1">{item.t}</h4>
                          <p className="text-slate-400">{item.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="aspect-video bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl border border-white/10 shadow-2xl flex items-center justify-center text-slate-500">
                    [ Скриншот интерфейса v2.0 ]
                  </div>
                </div>
              </SectionWrapper>
            )}

            {/* ВКЛАДКА: РЕШЕНИЯ */}
            {activeTab === 'solutions' && (
              <SectionWrapper key="solutions">
                <div className="text-center mb-16">
                  <h2 className="text-5xl font-bold mb-6">Создано для вашего бизнеса</h2>
                  <p className="text-slate-400 text-lg">Адаптивные инструменты для любых задач.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {solutions.map((s, i) => (
                    <div key={i} className="p-10 rounded-[2.5rem] bg-slate-900 border border-white/5 hover:bg-slate-800/50 transition-all text-center group cursor-pointer">
                      <div className="mb-6 mx-auto p-4 w-fit rounded-2xl bg-indigo-600/10 text-indigo-400 group-hover:scale-110 transition-transform">
                        {React.cloneElement(s.icon, { size: 32 })}
                      </div>
                      <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                      <p className="text-slate-400 leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </SectionWrapper>
            )}

            {/* ВКЛАДКА: ЦЕНЫ */}
            {activeTab === 'pricing' && (
              <SectionWrapper key="pricing">
                <div className="text-center mb-16">
                  <h2 className="text-5xl font-bold mb-6">Прозрачные тарифы</h2>
                  <p className="text-slate-400 text-lg">Начните бесплатно и расширяйтесь по мере роста.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {pricingPlans.map((plan, i) => (
                    <div key={i} className={`p-8 rounded-[2rem] border transition-all ${plan.popular ? 'border-indigo-500 bg-indigo-500/5 scale-105 shadow-2xl shadow-indigo-500/10' : 'border-white/10 bg-white/5'} flex flex-col`}>
                      {plan.popular && <span className="bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">ПОПУЛЯРНО</span>}
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <div className="text-5xl font-bold mb-8">${plan.price}<span className="text-lg text-slate-500 font-normal">/мес</span></div>
                      <ul className="space-y-4 mb-10 flex-grow">
                        {plan.features.map((f, j) => (
                          <li key={j} className="flex items-center gap-3 text-slate-300">
                            <Check size={18} className="text-indigo-500" /> {f}
                          </li>
                        ))}
                      </ul>
                      <button className={`w-full py-4 rounded-2xl font-bold transition-all cursor-pointer ${plan.popular ? 'bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/20' : 'bg-slate-800 hover:bg-slate-700'}`}>
                        Выбрать {plan.name}
                      </button>
                    </div>
                  ))}
                </div>
              </SectionWrapper>
            )}

          </AnimatePresence>
        </div>
      </main>

      {/* --- Модальное окно авторизации (как в вашем коде) --- */}
      <AnimatePresence>
        {isAuthOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAuthOpen(false)} className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="relative w-full max-w-md bg-slate-900 border border-white/10 p-8 rounded-[2rem] shadow-2xl">
              <button onClick={() => setIsAuthOpen(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white cursor-pointer"><X size={24} /></button>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">{authMode === 'login' ? 'С возвращением!' : 'Создать аккаунт'}</h2>
                <p className="text-slate-400">{authMode === 'login' ? 'Войдите в свою рабочую область' : 'Присоединяйтесь к тысячам команд'}</p>
              </div>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2 px-1">Email</label>
                  <input type="email" placeholder="name@company.com" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2 px-1">Пароль</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-white" />
                </div>
                <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold mt-4 transition-all active:scale-[0.98] cursor-pointer">
                  {authMode === 'login' ? 'Войти' : 'Зарегистрироваться'}
                </button>
              </form>
              <div className="mt-8 text-center text-sm">
                <span className="text-slate-500">{authMode === 'login' ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}</span>
                <button onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} className="ml-2 text-indigo-400 font-semibold hover:underline cursor-pointer">
                  {authMode === 'login' ? 'Создать профиль' : 'Войти в систему'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CoworkerLanding;