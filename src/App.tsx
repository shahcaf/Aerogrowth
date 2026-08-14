import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  BarChart3, 
  Zap, 
  Shield, 
  Activity, 
  Users, 
  Server, 
  Plus, 
  Minus,
  ArrowUpRight,
  Sparkles,
  Bot,
  Settings,
  CheckCircle2
} from 'lucide-react';

const DISCORD_LINK = "https://dsc.gg/aerogrowth";

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-card !border-x-0 !border-t-0 !rounded-none py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center glow-blue shadow-lg">
            <ArrowUpRight className="text-white w-6 h-6" strokeWidth={3} />
          </div>
          <span className="text-xl font-bold tracking-tight">AeroGrowth</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="nav-link">Home</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="#stats" className="nav-link">Stats</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href={DISCORD_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full glass-card hover:bg-white/5 transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-brand-300">
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
            </svg>
          </a>
          <a 
            href={DISCORD_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary py-2 px-5 text-sm hidden md:inline-flex"
          >
            <span>Get Started <ChevronRight className="w-4 h-4" /></span>
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Effects */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-brand-900/20 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card border-brand-500/30 text-brand-300 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Discord Growth, Automated.
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Grow Your Discord <br />
            <span className="gradient-text-hero">While You Sleep.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
            AeroGrowth automates member farming and server growth, helping communities scale faster without the repetitive work.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
            <a 
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto justify-center text-lg py-4 px-8"
            >
              <span>Start Growing <ChevronRight className="w-5 h-5" /></span>
            </a>
            <a 
              href="#features"
              className="btn-secondary w-full sm:w-auto justify-center text-lg py-4 px-8"
            >
              Explore Features
            </a>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-500" /> Fast setup
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-500" /> Automated growth
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-500" /> Built for Discord
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-center animate-float"
        >
          {/* Abstract Growth Graphic */}
          <div className="absolute inset-0 flex items-end justify-center gap-4 opacity-20 pointer-events-none pb-20">
            {[40, 60, 30, 80, 50, 100].map((h, i) => (
              <div 
                key={i}
                className="w-8 rounded-t-lg bg-gradient-to-t from-brand-600 to-brand-300"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <div className="glass-card w-full max-w-md p-6 relative z-10 dashboard-glow glow-blue">
            <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-brand-500/20 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-brand-400" />
                </div>
                <div>
                  <div className="font-medium text-sm">Growth Overview</div>
                  <div className="text-xs text-slate-400">Live Status</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                <div className="live-dot" /> Live
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <div className="text-slate-400 text-xs mb-1">Members Gained</div>
                <div className="text-3xl font-bold text-white mb-2">+12,482</div>
                <div className="flex items-center gap-1 text-emerald-400 text-xs font-medium">
                  <ArrowUpRight className="w-3 h-3" /> 38.4% this week
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                  <div className="text-slate-400 text-xs mb-1">Active Sessions</div>
                  <div className="text-xl font-bold text-white">24</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                  <div className="text-slate-400 text-xs mb-1">Servers</div>
                  <div className="text-xl font-bold text-white">8</div>
                </div>
              </div>
              
              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <div className="text-slate-400 text-xs mb-3">Recent Activity</div>
                <div className="space-y-3">
                  {[
                    { msg: "Member joined Alpha Server", time: "2m ago" },
                    { msg: "Session #482 completed", time: "15m ago" },
                    { msg: "Target reached (5k)", time: "1h ago" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                        <span className="text-slate-300">{item.msg}</span>
                      </div>
                      <span className="text-slate-500">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Members Generated", value: "50K+" },
    { label: "Growth Sessions", value: "1,200+" },
    { label: "Bot Uptime", value: "99.9%" },
    { label: "Automation", value: "24/7" }
  ];

  return (
    <section id="stats" className="py-12 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`text-center ${idx % 2 !== 0 ? 'pl-8 border-l border-white/5 md:border-none' : ''}`}
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 gradient-text">{stat.value}</div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="section-heading mb-6">Everything You Need to <span className="gradient-text">Grow</span></h2>
          <p className="section-sub mx-auto">
            Powerful tools designed specifically for scaling Discord communities effortlessly.
          </p>
        </div>

        <div className="bento-grid">
          {/* Card 1 (Large) */}
          <div className="glass-card p-8 glass-card-hover group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Bot className="w-32 h-32 text-brand-500" />
            </div>
            <div className="w-12 h-12 rounded-lg bg-brand-500/10 flex items-center justify-center mb-6 border border-brand-500/20">
              <Bot className="w-6 h-6 text-brand-400" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Automated Member Farming</h3>
            <p className="text-slate-400 leading-relaxed max-w-md">
              Run growth operations automatically without constantly managing them manually. Set your targets and let AeroGrowth handle the rest.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-card p-8 glass-card-hover group">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-6 border border-purple-500/20">
              <Settings className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Smart Session Management</h3>
            <p className="text-slate-400 leading-relaxed">
              Control and monitor active farming sessions from one centralized dashboard.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-card p-8 glass-card-hover group">
            <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20">
              <BarChart3 className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Real-Time Analytics</h3>
            <p className="text-slate-400 leading-relaxed">
              See member gains, growth rates, activity, and performance as it happens.
            </p>
          </div>

          {/* Card 4 (Large) */}
          <div className="glass-card p-8 glass-card-hover group relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20">
              <Server className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Multi-Server Support</h3>
            <p className="text-slate-400 leading-relaxed max-w-md">
              Manage growth across multiple Discord communities simultaneously from a single powerful interface.
            </p>
          </div>

          {/* Card 5 */}
          <div className="glass-card p-8 glass-card-hover group">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-500/20">
              <Activity className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Performance Tracking</h3>
            <p className="text-slate-400 leading-relaxed">
              Understand which operations produce the strongest results and optimize.
            </p>
          </div>

          {/* Card 6 */}
          <div className="glass-card p-8 glass-card-hover group">
            <div className="w-12 h-12 rounded-lg bg-rose-500/10 flex items-center justify-center mb-6 border border-rose-500/20">
              <Shield className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Secure Infrastructure</h3>
            <p className="text-slate-400 leading-relaxed">
              Focus on reliability, uptime, and controlled access for total peace of mind.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductShowcase = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-white/[0.01] border-y border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[500px] bg-brand-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-heading mb-6">Growth You Can <span className="gradient-text">Actually See</span></h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-2 md:p-4 rounded-2xl border border-white/10 shadow-2xl bg-navy-950/80 backdrop-blur-3xl overflow-hidden"
        >
          {/* Dashboard Header Mock */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 mb-4">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <div className="mx-auto text-xs text-slate-500 font-medium px-4 py-1 rounded bg-white/5">app.aerogrowth.com</div>
          </div>

          <div className="p-4 md:p-8 grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Overview</h3>
                  <p className="text-sm text-slate-400">Total members gained across all servers</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">42,891</div>
                  <div className="text-emerald-400 text-sm font-medium">+1,248 today</div>
                </div>
              </div>
              
              {/* Graph Mock */}
              <div className="h-64 bg-white/5 rounded-xl border border-white/5 relative flex items-end px-4 pt-8 pb-4 gap-2">
                {Array.from({ length: 24 }).map((_, i) => {
                  const height = 30 + Math.random() * 60;
                  return (
                    <div key={i} className="flex-1 flex flex-col justify-end group">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-center mb-1 text-brand-300">{Math.floor(height * 10)}</div>
                      <div 
                        className="w-full bg-gradient-to-t from-brand-600 to-brand-400 rounded-t-sm opacity-80 group-hover:opacity-100 transition-all cursor-pointer"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white/5 rounded-xl border border-white/5 p-5">
                <h4 className="font-semibold text-white mb-4">Active Operations</h4>
                <div className="space-y-4">
                  {[
                    { name: "Alpha Server Growth", progress: 75, target: "10k" },
                    { name: "Beta Community", progress: 45, target: "5k" },
                    { name: "Gamma Network", progress: 90, target: "25k" }
                  ].map((op, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300">{op.name}</span>
                        <span className="text-brand-300">{op.progress}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full"
                          style={{ width: `${op.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 rounded-xl border border-white/5 p-5">
                 <h4 className="font-semibold text-white mb-4">Session Status</h4>
                 <div className="flex items-center gap-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <Activity className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-sm">System Optimal</div>
                      <div className="text-xs opacity-80">All services running</div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      title: "Connect",
      desc: "Join AeroGrowth and connect your Discord server securely."
    },
    {
      num: "02",
      title: "Configure",
      desc: "Choose your growth settings and launch a targeted session."
    },
    {
      num: "03",
      title: "Grow",
      desc: "AeroGrowth handles the repetitive work while you monitor performance."
    }
  ];

  return (
    <section id="how-it-works" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="section-heading mb-6">From Setup to Growth in <span className="gradient-text">Minutes</span></h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 relative">
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent -translate-y-1/2 z-0" />
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 text-center">
              <div className="w-16 h-16 rounded-full bg-navy-950 border-2 border-brand-500 flex items-center justify-center mx-auto mb-6 text-xl font-bold text-white shadow-[0_0_30px_rgba(99,102,241,0.2)]">
                {step.num}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a 
            href={DISCORD_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span>Get Started <ChevronRight className="w-5 h-5" /></span>
          </a>
        </div>
      </div>
    </section>
  );
};

const LiveGrowth = () => {
  const [events, setEvents] = useState([
    "Session #4821 started",
    "Member successfully added",
    "Growth target updated"
  ]);

  useEffect(() => {
    const newEvents = [
      "+24 members generated",
      "Session performance: +18.7%",
      "Member successfully added",
      "New server connected",
      "Automated greeting sent"
    ];
    let i = 0;
    const interval = setInterval(() => {
      setEvents(prev => {
        const updated = [newEvents[i % newEvents.length], ...prev].slice(0, 5);
        return updated;
      });
      i++;
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="section-heading mb-6">Watch AeroGrowth <span className="gradient-text">Work</span></h2>
          <p className="section-sub mb-8">
            Experience real-time automation. Our systems work continuously to expand your community, logging every action transparently.
          </p>
        </div>
        
        <div className="glass-card p-6 h-[300px] overflow-hidden relative">
          <div className="absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-[#0f1428] to-transparent z-10" />
          <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[#0f1428] to-transparent z-10" />
          
          <div className="space-y-4 relative z-0 flex flex-col justify-end h-full">
            <AnimatePresence>
              {events.map((ev, idx) => (
                <motion.div
                  key={ev + idx}
                  initial={{ opacity: 0, x: -20, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="font-mono text-sm p-3 rounded bg-white/5 border border-white/5 text-slate-300 flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
                  <code>{ev}</code>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Comparison = () => {
  return (
    <section className="py-32">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-heading mb-6">Less Manual Work. <span className="gradient-text">More Growth.</span></h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-card p-8 border-red-500/20 bg-red-500/5">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Minus className="text-red-400" /> Without AeroGrowth
            </h3>
            <ul className="space-y-4">
              {['Repetitive manual work', 'Difficult to scale', 'Poor visibility', 'Constant monitoring', 'Inconsistent results'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-400">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-8 border-brand-500/30 bg-brand-500/5 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-transparent pointer-events-none" />
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 relative z-10">
              <Plus className="text-brand-400" /> With AeroGrowth
            </h3>
            <ul className="space-y-4 relative z-10">
              {['Automated workflows', 'Scalable operations', 'Real-time analytics', 'Centralized management', 'Continuous growth'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-brand-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "What is AeroGrowth?", a: "AeroGrowth is a premium SaaS platform designed to automate member farming and server growth for Discord communities, reducing manual effort and accelerating scale." },
    { q: "How does member farming work?", a: "We utilize automated workflows and controlled sessions to seamlessly direct targeted growth to your Discord server based on your configured settings." },
    { q: "How quickly can I set it up?", a: "Setup takes less than 5 minutes. Connect your server, configure your basic targets, and launch your first growth session immediately." },
    { q: "Can AeroGrowth manage multiple servers?", a: "Yes, our dashboard allows you to connect and manage growth campaigns for multiple Discord communities from a single unified interface." },
    { q: "Can I track my growth?", a: "Absolutely. We provide real-time analytics, including members gained, growth rates, active sessions, and detailed performance metrics." },
    { q: "Is AeroGrowth available 24/7?", a: "Yes, our infrastructure operates 24/7, allowing your community to grow continuously even while you sleep." }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 bg-white/[0.01] border-t border-white/5">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-heading mb-6">Frequently Asked <span className="gradient-text">Questions</span></h2>
        </div>

        <div className="glass-card rounded-2xl overflow-hidden divide-y divide-white/5">
          {faqs.map((faq, idx) => (
            <div key={idx} className="faq-item">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none hover:bg-white/[0.02] transition-colors"
              >
                <span className="font-semibold text-white">{faq.q}</span>
                <ChevronRight className={`w-5 h-5 text-brand-400 transition-transform ${openIdx === idx ? 'rotate-90' : ''}`} />
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-slate-400 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="glass-card p-12 md:p-20 rounded-3xl text-center relative overflow-hidden border-brand-500/30">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-600/20 to-transparent pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-brand-500/30 blur-[100px] rounded-full pointer-events-none" />
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 relative z-10">
            Ready for Takeoff? 🚀
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto relative z-10">
            Join AeroGrowth and turn Discord growth into an automated system.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <a 
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto justify-center"
            >
              <span>Start Growing <ChevronRight className="w-5 h-5" /></span>
            </a>
            <a 
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto justify-center bg-white/5"
            >
              Join Discord
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-[#030408] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <ArrowUpRight className="text-white w-5 h-5" strokeWidth={3} />
              </div>
              <span className="text-xl font-bold text-white">AeroGrowth</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-sm">
              Elevate • Engage • Expand
            </p>
            <a 
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-white font-medium transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
              </svg>
              Join AeroGrowth
            </a>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><a href="#features" className="text-slate-400 hover:text-white transition-colors">Product</a></li>
              <li><a href="#features" className="text-slate-400 hover:text-white transition-colors">Features</a></li>
              <li><a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">Documentation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy</a></li>
              <li>
                <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:text-brand-300 transition-colors flex items-center gap-1">
                  Discord <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
          <p>© 2026 AeroGrowth. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-navy-950 font-sans selection:bg-brand-500/30">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <ProductShowcase />
        <HowItWorks />
        <LiveGrowth />
        <Comparison />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
