import React, { useState, useEffect } from 'react';
import { Globe, Database, Cpu, Code, Menu, X, ChevronRight, Zap, Shield, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function BlockchainQuantumTech() {
  const [lang, setLang] = useState('es');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    es: {
      nav: {
        home: 'Inicio',
        services: 'Servicios',
        about: 'Nosotros',
        contact: 'Contacto'
      },
      hero: {
        title: 'Blockchain Quantum Technologies',
        subtitle: 'Innovación en la frontera de la tecnología descentralizada',
        description: 'Construimos el futuro digital con soluciones blockchain de próxima generación, infraestructura cuántica y desarrollo de software potenciado por IA.',
        cta: 'Comienza tu proyecto',
        stats: [
          { value: '500+', label: 'Proyectos' },
          { value: '99.9%', label: 'Uptime' },
          { value: '50+', label: 'Clientes' }
        ]
      },
      services: {
        title: 'Nuestros Servicios',
        subtitle: 'Soluciones empresariales de vanguardia',
        items: [
          {
            icon: 'globe',
            title: 'Infraestructura Blockchain',
            desc: 'Arquitecturas escalables y seguras para redes descentralizadas. Implementamos nodos, validadores y protocolos personalizados.',
            features: ['Alta disponibilidad', 'Seguridad cuántica', 'Escalabilidad']
          },
          {
            icon: 'database',
            title: 'Bases de Datos Descentralizadas',
            desc: 'Sistemas de almacenamiento distribuido con alta disponibilidad, inmutabilidad y resistencia a la censura.',
            features: ['IPFS/Filecoin', 'Redundancia global', 'Encriptación']
          },
          {
            icon: 'code',
            title: 'Desarrollo con IA',
            desc: 'Creación de software inteligente utilizando aprendizaje automático, procesamiento de lenguaje natural y análisis predictivo.',
            features: ['Machine Learning', 'NLP avanzado', 'Predictive Analytics']
          }
        ]
      },
      features: {
        title: 'Por qué elegirnos',
        items: [
          { icon: 'zap', title: 'Velocidad sin precedentes', desc: 'Procesamiento de transacciones en milisegundos' },
          { icon: 'shield', title: 'Seguridad cuántica', desc: 'Protección contra amenazas futuras' },
          { icon: 'layers', title: 'Arquitectura modular', desc: 'Soluciones adaptables a tu negocio' }
        ]
      },
      tech: {
        title: 'Stack Tecnológico',
        items: ['Ethereum', 'Solana', 'Polkadot', 'IPFS', 'TensorFlow', 'PyTorch', 'Rust', 'Go']
      },
      cta: {
        title: '¿Listo para transformar tu negocio?',
        subtitle: 'Únete a las empresas líderes que confían en nuestras soluciones',
        button: 'Contáctanos ahora'
      },
      footer: {
        rights: 'Todos los derechos reservados',
        privacy: 'Privacidad',
        terms: 'Términos',
        description: 'Liderando la revolución blockchain con tecnología cuántica e inteligencia artificial.'
      }
    },
    en: {
      nav: {
        home: 'Home',
        services: 'Services',
        about: 'About',
        contact: 'Contact'
      },
      hero: {
        title: 'Blockchain Quantum Technologies',
        subtitle: 'Innovation at the frontier of decentralized technology',
        description: 'We build the digital future with next-generation blockchain solutions, quantum infrastructure, and AI-powered software development.',
        cta: 'Start your project',
        stats: [
          { value: '500+', label: 'Projects' },
          { value: '99.9%', label: 'Uptime' },
          { value: '50+', label: 'Clients' }
        ]
      },
      services: {
        title: 'Our Services',
        subtitle: 'Cutting-edge enterprise solutions',
        items: [
          {
            icon: 'globe',
            title: 'Blockchain Infrastructure',
            desc: 'Scalable and secure architectures for decentralized networks. We deploy nodes, validators, and custom protocols.',
            features: ['High availability', 'Quantum security', 'Scalability']
          },
          {
            icon: 'database',
            title: 'Decentralized Databases',
            desc: 'Distributed storage systems with high availability, immutability, and censorship resistance.',
            features: ['IPFS/Filecoin', 'Global redundancy', 'Encryption']
          },
          {
            icon: 'code',
            title: 'AI-Powered Development',
            desc: 'Smart software creation using machine learning, natural language processing, and predictive analytics.',
            features: ['Machine Learning', 'Advanced NLP', 'Predictive Analytics']
          }
        ]
      },
      features: {
        title: 'Why choose us',
        items: [
          { icon: 'zap', title: 'Unprecedented speed', desc: 'Transaction processing in milliseconds' },
          { icon: 'shield', title: 'Quantum security', desc: 'Protection against future threats' },
          { icon: 'layers', title: 'Modular architecture', desc: 'Solutions adaptable to your business' }
        ]
      },
      tech: {
        title: 'Technology Stack',
        items: ['Ethereum', 'Solana', 'Polkadot', 'IPFS', 'TensorFlow', 'PyTorch', 'Rust', 'Go']
      },
      cta: {
        title: 'Ready to transform your business?',
        subtitle: 'Join leading companies that trust our solutions',
        button: 'Contact us now'
      },
      footer: {
        rights: 'All rights reserved',
        privacy: 'Privacy',
        terms: 'Terms',
        description: 'Leading the blockchain revolution with quantum technology and artificial intelligence.'
      }
    }
  };

  const t = content[lang];

  const icons = {
    globe: Globe,
    database: Database,
    code: Code,
    zap: Zap,
    shield: Shield,
    layers: Layers
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Space Grotesk', sans-serif;
          letter-spacing: -0.02em;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 50%, #06b6d4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .glass-effect {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(59, 130, 246, 0.1);
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-xl shadow-lg shadow-blue-500/5' : 'bg-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <Cpu className="w-10 h-10 text-blue-400 relative z-10 group-hover:rotate-180 transition-transform duration-500" />
              </div>
              <span className="font-bold text-2xl tracking-tight">BQT</span>
            </div>

            <div className="hidden md:flex space-x-8 font-medium">
              <a href="#home" className="hover:text-blue-400 transition-colors relative group">
                {t.nav.home}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#services" className="hover:text-blue-400 transition-colors relative group">
                {t.nav.services}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#about" className="hover:text-blue-400 transition-colors relative group">
                {t.nav.about}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#contact" className="hover:text-blue-400 transition-colors relative group">
                {t.nav.contact}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                className="px-4 py-2 rounded-lg glass-effect hover:bg-blue-500/20 transition-all flex items-center space-x-2 group"
              >
                <Globe className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                <span className="text-sm font-semibold">{lang === 'es' ? 'EN' : 'ES'}</span>
              </button>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-lg glass-effect hover:bg-blue-500/20 transition-all"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden glass-effect border-t border-blue-500/20 animate-in slide-in-from-top">
            <div className="px-4 py-6 space-y-4 font-medium">
              <a href="#home" className="block hover:text-blue-400 transition-colors py-2">{t.nav.home}</a>
              <a href="#services" className="block hover:text-blue-400 transition-colors py-2">{t.nav.services}</a>
              <a href="#about" className="block hover:text-blue-400 transition-colors py-2">{t.nav.about}</a>
              <a href="#contact" className="block hover:text-blue-400 transition-colors py-2">{t.nav.contact}</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-10 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-10">
            <div className="inline-block">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center relative">
                    <Cpu className="w-12 h-12 text-slate-950" />
                  </div>
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold gradient-text mb-4 leading-tight">
                {t.hero.title}
              </h1>
            </div>

            <p className="text-2xl md:text-4xl text-slate-200 font-light max-w-5xl mx-auto leading-snug">
              {t.hero.subtitle}
            </p>

            <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center space-x-2 hover:scale-105">
                <span>{t.hero.cta}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 glass-effect rounded-xl font-semibold text-lg hover:bg-slate-800/50 transition-all duration-300 flex items-center space-x-2">
                <span>{lang === 'es' ? 'Ver Demo' : 'View Demo'}</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-16">
              {t.hero.stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-sm md:text-base text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">{t.services.title}</h2>
            <p className="text-xl md:text-2xl text-slate-400 font-light">{t.services.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {t.services.items.map((service, idx) => {
              const Icon = icons[service.icon];
              return (
                <div
                  key={idx}
                  className="group p-8 rounded-3xl glass-effect hover:bg-slate-800/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>

                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-8 h-8 text-blue-400" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                    <p className="text-slate-400 leading-relaxed mb-6">{service.desc}</p>

                    <div className="space-y-2 pt-4 border-t border-slate-700/50">
                      {service.features.map((feature, fidx) => (
                        <div key={fidx} className="flex items-center space-x-2 text-sm text-slate-400">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">{t.features.title}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {t.features.items.map((feature, idx) => {
              const Icon = icons[feature.icon];
              return (
                <div key={idx} className="text-center group">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-10 h-10 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-slate-400">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">{t.tech.title}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {t.tech.items.map((tech, idx) => (
              <span
                key={idx}
                className="px-8 py-4 rounded-2xl glass-effect hover:bg-slate-800/50 transition-all duration-300 hover:scale-105 font-medium text-lg hover:text-blue-400 cursor-pointer"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-cyan-600/10 to-blue-600/10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>

        <div className="max-w-5xl mx-auto text-center space-y-10 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">{t.cta.title}</h2>
          <p className="text-xl md:text-2xl text-slate-300 font-light">{t.cta.subtitle}</p>
          <button className="group px-10 py-5 bg-white text-slate-950 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-white/30 transition-all hover:scale-105 flex items-center space-x-3 mx-auto">
            <span>{t.cta.button}</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-blue-500/20 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
                  <Cpu className="w-7 h-7 text-slate-950" />
                </div>
                <span className="font-bold text-2xl">BQT</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                {t.footer.description}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">{lang === 'es' ? 'Servicios' : 'Services'}</h4>
              <ul className="space-y-2 text-slate-400">
                <li className="hover:text-blue-400 cursor-pointer transition-colors">Blockchain Infrastructure</li>
                <li className="hover:text-blue-400 cursor-pointer transition-colors">Decentralized Databases</li>
                <li className="hover:text-blue-400 cursor-pointer transition-colors">AI Development</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">{lang === 'es' ? 'Empresa' : 'Company'}</h4>
              <ul className="space-y-2 text-slate-400">
                <li className="hover:text-blue-400 cursor-pointer transition-colors">{lang === 'es' ? 'Sobre nosotros' : 'About us'}</li>
                <li className="hover:text-blue-400 cursor-pointer transition-colors">{lang === 'es' ? 'Carreras' : 'Careers'}</li>
                <li className="hover:text-blue-400 cursor-pointer transition-colors">{lang === 'es' ? 'Blog' : 'Blog'}</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-500 text-sm">© 2026 Blockchain Quantum Technologies. {t.footer.rights}.</p>
            <div className="flex space-x-8 text-sm">
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors">{t.footer.privacy}</a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors">{t.footer.terms}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}