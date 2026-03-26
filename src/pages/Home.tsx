import { motion } from 'motion/react';
import { ArrowRight, Search, ShieldCheck, Globe, Clock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-950 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:40px_40px]"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center space-x-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1 mb-6">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">Global Network Active</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight">
                Streamlining Your <span className="text-orange-500">Global Supply Chain</span>
              </h1>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                Synavix Logistics delivers ultra-reliable distribution and procurement solutions 
                powered by proprietary real-time tracking technology.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="relative flex-grow max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Enter Tracking ID..." 
                    className="w-full bg-white text-slate-900 rounded-lg py-4 pl-12 pr-4 font-medium focus:outline-none focus:ring-4 focus:ring-orange-500/20 shadow-xl"
                  />
                </div>
                <Link 
                  to="/quote" 
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center group shadow-xl shadow-orange-500/20"
                >
                  Get a Quote
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="relative z-10 bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Live Fleet Status</span>
                </div>
                <div className="space-y-6">
                  {[
                    { label: 'Air Freight - SNX-402', status: 'In Transit', progress: 75, color: 'bg-orange-500' },
                    { label: 'Ocean Cargo - VIX-99', status: 'Docking', progress: 95, color: 'bg-blue-500' },
                    { label: 'Ground Fleet - HUB-12', status: 'Loading', progress: 20, color: 'bg-emerald-500' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-white font-medium">{item.label}</span>
                        <span className="text-slate-500">{item.status}</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${item.progress}%` }}
                          transition={{ duration: 1.5, delay: 0.5 + (i * 0.2) }}
                          className={`h-full ${item.color}`}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-orange-500/10 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-slate-900 border-y border-slate-800">
        <div className="container mx-auto px-4">
          <p className="text-center text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-8">Trusted by Global Enterprise Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all">
            {['ISO 9001', 'TSA APPROVED', 'IATA MEMBER', 'SMETA CERTIFIED', 'AEO STATUS'].map((partner) => (
              <span key={partner} className="text-xl font-black text-white tracking-tighter">{partner}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">End-to-End Supply Chain Solutions</h2>
            <p className="text-slate-600 text-lg">We don't just move cargo; we optimize your entire distribution ecosystem through data-driven logistics.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Freight & Logistics', 
                desc: 'Multi-modal transport solutions across air, ocean, and land with optimized routing.',
                icon: <Globe className="w-8 h-8 text-orange-500" />,
                link: '/services/logistics'
              },
              { 
                title: 'Warehousing & 3PL', 
                desc: 'Smart inventory management, fulfillment, and cross-docking at strategic global hubs.',
                icon: <ShieldCheck className="w-8 h-8 text-orange-500" />,
                link: '/services/distribution'
              },
              { 
                title: 'Product Supply', 
                desc: 'Strategic sourcing and procurement services to stabilize your enterprise supply chain.',
                icon: <Zap className="w-8 h-8 text-orange-500" />,
                link: '/services/supply'
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-xl transition-all group"
              >
                <div className="mb-6 bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-orange-500 transition-colors">
                  <div className="group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
                <Link to={service.link} className="text-orange-500 font-bold flex items-center hover:text-orange-600">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black mb-8 tracking-tight">The Synavix Advantage</h2>
              <div className="grid sm:grid-cols-2 gap-8">
                {[
                  { icon: <Clock />, title: '99.9% On-Time', desc: 'Industry-leading reliability metrics.' },
                  { icon: <Zap />, title: 'Real-Time Tech', desc: 'Proprietary tracking & API integration.' },
                  { icon: <ShieldCheck />, title: 'Secure Handling', desc: 'Advanced security for high-value cargo.' },
                  { icon: <Globe />, title: 'Global Network', desc: 'Presence in 120+ countries worldwide.' }
                ].map((item, i) => (
                  <div key={i} className="space-y-3">
                    <div className="text-orange-500">{item.icon}</div>
                    <h4 className="text-lg font-bold">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/logistics/800/600" 
                alt="Logistics Operations" 
                className="rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-orange-500 p-8 rounded-2xl shadow-xl">
                <p className="text-4xl font-black mb-1">25+</p>
                <p className="text-sm font-bold uppercase tracking-widest">Years Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-black text-slate-900 mb-16">Voice of Our Partners</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { 
                quote: "Synavix transformed our European distribution. Their real-time visibility is a game-changer for our inventory planning.",
                author: "Sarah Chen",
                role: "COO, TechFlow Systems"
              },
              { 
                quote: "Reliability is everything in our business. Synavix has never missed a critical deadline in three years of partnership.",
                author: "Marcus Thorne",
                role: "Director of Supply, Global Retailers"
              }
            ].map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 italic text-slate-600 relative">
                <span className="text-6xl text-orange-500/20 absolute top-4 left-4 font-serif">"</span>
                <p className="relative z-10 mb-6 leading-relaxed">{t.quote}</p>
                <div className="not-italic">
                  <p className="font-bold text-slate-900">{t.author}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight">Ready to Optimize Your Distribution?</h2>
          <p className="text-orange-100 text-xl mb-10 max-w-2xl mx-auto">Let's build a supply chain strategy that scales with your business ambitions.</p>
          <Link 
            to="/quote" 
            className="inline-block bg-slate-900 hover:bg-slate-800 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
          >
            Start Your Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
