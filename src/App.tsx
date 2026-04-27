import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Laptop, Phone, Mail, Facebook, Clock, MapPin, 
  ChevronRight, Menu, X, ArrowUp, ShoppingCart, 
  MessageCircle, Star, CheckCircle, Truck, 
  ShieldCheck, ArrowRight, Zap, Users, Monitor, ExternalLink,
  Search, Filter, ShoppingBag, CreditCard, Box, ThumbsUp
} from 'lucide-react';
import { 
  BUSINESS_INFO, PRODUCTS, SERVICES, TESTIMONIALS, 
  STATS, TRUST_SEALS, ORDER_STEPS, CATEGORIES 
} from './constants';

interface Product {
  id: number;
  name: string;
  category: string;
  tag?: string;
  specs: string;
  detailedSpecs: string[];
  price: number;
  originalPrice?: number;
  image: string;
  inStock: boolean;
  limited?: boolean;
}

// --- Components ---

const FOMOTicker = () => (
  <div className="bg-[#00C2FF]/10 border border-[#00C2FF]/20 rounded-xl py-2 px-4 overflow-hidden mb-6">
    <div className="animate-marquee inline-flex gap-8 items-center text-xs font-bold text-[#1A73E8] whitespace-nowrap">
      <span className="flex items-center gap-2">🛒 Jomar from Tagum just bought a Lenovo laptop 2 hours ago</span>
      <span className="opacity-30 self-center">•</span>
      <span className="flex items-center gap-2">📦 FREE DELIVERY within Tagum City on orders above ₱5,000</span>
      <span className="opacity-30 self-center">•</span>
      <span className="flex items-center gap-2">💥 This Week Only: Free diagnostic check with any repair — Message us now!</span>
      <span className="opacity-30 self-center">•</span>
      <span className="flex items-center gap-2">🛒 Maria from Magugpo North requested a custom PC build 45 mins ago</span>
      <span className="opacity-30 self-center">•</span>

      {/* Duplicate for seamless marquee */}
      <span className="flex items-center gap-2">🛒 Jomar from Tagum just bought a Lenovo laptop 2 hours ago</span>
      <span className="opacity-30 self-center">•</span>
      <span className="flex items-center gap-2">📦 FREE DELIVERY within Tagum City on orders above ₱5,000</span>
      <span className="opacity-30 self-center">•</span>
      <span className="flex items-center gap-2">💥 This Week Only: Free diagnostic check with any repair — Message us now!</span>
    </div>
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${isScrolled || mobileMenuOpen ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm' : 'bg-white/50 backdrop-blur-md border-b border-white/10'}`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-primary w-8 h-8 rounded-lg flex items-center justify-center text-white group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
            <Monitor size={18} />
          </div>
          <span className={`text-xl font-bold tracking-tight transition-colors text-secondary`}>
            Tagum Computer Store
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-bold">
          {navLinks.map((link, idx) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`transition-colors hover:text-primary ${idx === 0 ? 'text-primary' : 'text-secondary'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile menu toggle & CTA */}
        <div className="flex items-center gap-4">
          <a href={`tel:${BUSINESS_INFO.phone}`} className={`hidden md:flex items-center gap-1 text-sm font-bold transition-colors text-secondary hover:text-primary`}>
            <Phone size={14} className="text-primary" /> {BUSINESS_INFO.phone}
          </a>
          <a 
            href={BUSINESS_INFO.facebook} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex bg-primary text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-accent transition-all shadow-lg shadow-blue-200"
          >
            MESSAGE US
          </a>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md transition-colors text-secondary"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-bold text-secondary hover:text-primary py-2 block"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={BUSINESS_INFO.facebook} 
                className="bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 mt-4"
              >
                <Facebook size={20} />
                Message on Facebook
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative px-4 pt-24 pb-12 lg:pt-32 lg:pb-24">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Hero & Stats */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8 }}
          className="flex-1 rounded-[2.5rem] bg-gradient-to-br from-[#0D1B2A] to-[#1A73E8] p-10 text-white relative overflow-hidden flex flex-col justify-center shadow-2xl"
        >
          <div className="absolute top-6 right-6 bg-[#00C2FF] text-xs font-bold px-3 py-1 rounded-full animate-pulse shadow-lg">SALE LIVE</div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Tagum's Go-To Computer Store
          </h1>
          <p className="text-slate-200 mb-8 text-lg leading-relaxed">
            Quality Tech at Unbeatable Prices. Laptops, Desktops, & Expert Repairs.
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <a href="#products" className="bg-white text-[#1A73E8] px-8 py-4 rounded-xl font-bold text-sm shadow-xl hover:scale-105 transition-transform">
              Shop Now →
            </a>
            <a href={BUSINESS_INFO.facebook} className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-xl font-bold text-sm hover:bg-white/20 transition-all">
              Messenger
            </a>
          </div>
          <p className="text-xs text-white/60 mb-8 flex items-center gap-2">
            <Users size={14} className="text-accent" /> 🔥 205 people are interested this week
          </p>
          <div className="grid grid-cols-2 gap-y-3 mt-auto pt-8 border-t border-white/10">
            {['Always Open', 'Fast Repair', 'Delivery Available', 'Best Prices'].map(badge => (
              <div key={badge} className="text-[10px] uppercase font-bold tracking-widest opacity-80 flex items-center gap-1.5">
                <CheckCircle size={10} className="text-accent" /> ✓ {badge}
              </div>
            ))}
          </div>
        </motion.div>
        
        <div className="grid grid-cols-3 gap-4">
          {STATS.slice(0, 3).map((stat, i) => (
            <div key={stat.label} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm text-center group hover:border-primary transition-colors">
              <div className="text-xl font-bold text-[#1A73E8] mb-1">{stat.value}</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{stat.label.split(' ')[0]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Products & Announcement Ticker Mini */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        <FOMOTicker />
        
        <div className="flex-1 bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm flex flex-col overflow-hidden">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-secondary">Latest Arrivals</h2>
              <div className="flex gap-6 mt-4">
                {['Laptops', 'Desktops', 'Accessories'].map((cat, idx) => (
                  <span key={cat} className={`text-xs font-bold transition-colors cursor-pointer pb-2 border-b-2 ${idx === 0 ? 'text-primary border-primary' : 'text-slate-400 hover:text-slate-600 border-transparent'}`}>
                    {cat}
                  </span>
                ))}
              </div>
            </div>
            <a href="#products" className="text-[#1A73E8] text-xs font-bold flex items-center gap-1 group">
              View All <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PRODUCTS.slice(0, 3).map((product, idx) => (
              <div key={product.id} className={`group relative rounded-3xl border border-slate-100 p-4 transition-all bg-slate-50/50 hover:border-primary hover:shadow-lg ${idx === 2 ? 'sm:opacity-50 grayscale sm:blur-[1px]' : ''}`}>
                {idx === 0 && <div className="absolute top-3 left-3 bg-success text-white text-[9px] px-2 py-0.5 rounded-full font-bold shadow-sm z-10">NEW</div>}
                {idx === 2 && (
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <span className="bg-slate-800 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-xl">SOLD OUT</span>
                  </div>
                )}
                <div className="h-32 bg-slate-100 rounded-2xl mb-4 overflow-hidden group-hover:shadow-md transition-all duration-500">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-sm font-bold text-secondary truncate mb-1">{product.name}</h3>
                <p className="text-[10px] text-slate-500 mb-3 truncate">{product.specs}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-extrabold text-[#1A73E8]">₱{product.price.toLocaleString()}</span>
                  <div className={`w-2 h-2 rounded-full ${idx === 2 ? 'bg-slate-300' : 'bg-success animate-pulse'}`}></div>
                </div>
                {idx === 0 && <div className="text-[9px] text-red-500 font-extrabold mt-2 italic">Only {idx+2} left!</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Services Mini Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#0D1B2A] rounded-2xl p-5 text-white flex items-center gap-4 group transition-all hover:scale-[1.02]">
            <div className="text-2xl text-[#00C2FF] group-hover:rotate-12 transition-transform">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="text-xs font-bold">Fast Repairs</h4>
              <p className="text-[9px] text-white/50">Same-day fix available</p>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 group transition-all hover:scale-[1.02] shadow-sm">
            <div className="text-2xl text-[#1A73E8] group-hover:rotate-12 transition-transform">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="text-xs font-bold">Tagum Delivery</h4>
              <p className="text-[9px] text-slate-400">Straight to your door</p>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 group transition-all hover:scale-[1.02] shadow-sm">
            <div className="text-2xl text-success group-hover:rotate-12 transition-transform">
              <Users size={24} />
            </div>
            <div>
              <h4 className="text-xs font-bold">Tech Help</h4>
              <p className="text-[9px] text-slate-400">Free consultations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = activeCategory === 'All' 
    ? (PRODUCTS as Product[]) 
    : (PRODUCTS as Product[]).filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 block">Hardware Catalog</span>
            <h2 className="text-3xl md:text-5xl font-black text-secondary mb-4">Latest Arrivals</h2>
            <p className="text-text-muted max-w-md">Browse our tested, reliable collection with standard warranty.</p>
          </div>
          <div className="flex flex-wrap gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${activeCategory === cat ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:text-secondary'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <motion.div 
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-[2rem] overflow-hidden border border-slate-200 group relative flex flex-col shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Tag */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm ${
                    product.tag === 'New Arrival' ? 'bg-[#1A73E8] text-white' :
                    product.tag === 'Sale' ? 'bg-red-500 text-white' :
                    product.tag === 'Best Seller' ? 'bg-success text-white' :
                    'bg-secondary text-white'
                  }`}>
                    {product.tag}
                  </span>
                </div>

                {/* Status */}
                <div className="absolute top-4 right-4 z-10">
                   <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-100 shadow-sm">
                      <span className={`h-1.5 w-1.5 rounded-full ${product.inStock ? 'bg-success animate-pulse' : 'bg-slate-400'}`}></span>
                      <span className="text-[9px] font-black uppercase tracking-tighter">{product.inStock ? 'In Stock' : 'Sold Out'}</span>
                   </div>
                </div>

                {/* Visual */}
                <div className="aspect-[4/3] relative overflow-hidden bg-slate-100 border-b border-slate-100">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  {product.limited && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest animate-bounce">
                      Only {Math.floor(Math.random() * 3) + 2} left!
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-extrabold text-[#0D1B2A] mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-[11px] text-slate-500 mb-6 line-clamp-1 italic">
                    {product.specs}
                  </p>
                  
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xl font-black text-[#1A73E8]">₱{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-[10px] text-slate-400 line-through">₱{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                       <button 
                        onClick={() => {
                          const msg = `Hi! I'm interested in ${product.name}`;
                          window.open(`${BUSINESS_INFO.messenger}?text=${encodeURIComponent(msg)}`, '_blank');
                        }}
                        disabled={!product.inStock}
                        className={`col-span-3 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${product.inStock ? 'bg-secondary text-white hover:bg-primary shadow-lg shadow-secondary/10' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                       >
                         {product.inStock ? <><MessageCircle size={14} /> Inquire</> : 'Sold Out'}
                       </button>
                       <button 
                        onClick={() => setSelectedProduct(product)}
                        className="col-span-2 py-3 bg-white border border-slate-200 text-secondary rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5 shadow-sm"
                       >
                         Specs
                       </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-secondary/80 backdrop-blur-sm"
              ></motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative z-10"
              >
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200">
                        <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-secondary">{selectedProduct.name}</h3>
                        <p className="text-primary font-bold">₱{selectedProduct.price.toLocaleString()}</p>
                      </div>
                    </div>
                    <button onClick={() => setSelectedProduct(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                      <X />
                    </button>
                  </div>

                  <div className="space-y-3 mb-8">
                    <h4 className="font-extrabold text-sm uppercase tracking-widest text-text-muted">Technical Specifications</h4>
                    <div className="grid gap-2">
                       {selectedProduct.detailedSpecs.map((spec: string, i: number) => (
                         <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl text-sm border border-slate-100">
                           <div className="mt-1"><CheckCircle size={14} className="text-success" /></div>
                           <span className="font-mono text-slate-700">{spec}</span>
                         </div>
                       ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={() => {
                        window.open(`${BUSINESS_INFO.messenger}?text=I'd like to order the ${selectedProduct.name}`, '_blank');
                      }}
                      className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all active:scale-95"
                    >
                      Order Now <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const ServicesSection = () => (
  <section id="services" className="py-24 bg-white relative overflow-hidden">
    <div className="absolute top-0 right-0 p-48 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px]"></div>
    <div className="max-w-7xl mx-auto px-4 relative">
      <div className="text-center mb-16">
        <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 block">Our Expertise</span>
        <h2 className="text-3xl md:text-5xl font-black text-secondary mb-4">Complete Tech Solutions</h2>
        <p className="text-text-muted max-w-xl mx-auto">From brand new units to expert repairs — we've got you covered for all your technology needs.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-center sm:text-left">
        {SERVICES.map((service, index) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-200 flex flex-col items-center sm:items-start"
          >
            <div className={`p-5 rounded-2xl mb-8 ${service.color} group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
              <service.icon size={32} />
            </div>
            <h3 className="font-extrabold text-2xl text-secondary mb-4">{service.title}</h3>
            <p className="text-text-muted mb-8 leading-relaxed text-sm">
              {service.description}
            </p>
            <a href="#contact" className="mt-auto flex items-center gap-2 text-primary font-bold text-sm group/link uppercase tracking-widest">
              Learn More <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const TrustSection = () => {
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const durations = [2000, 1500, 2000, 1000];
          STATS.forEach((stat, i) => {
            const target = typeof stat.value === 'number' ? stat.value : parseInt(stat.value.toString().replace(/\+/g, ''));
            let start = 0;
            const step = Math.ceil(target / (durations[i] / 16));
            
            const timer = setInterval(() => {
              start += step;
              if (start >= target) {
                setCounts(prev => {
                  const next = [...prev];
                  next[i] = target;
                  return next;
                });
                clearInterval(timer);
              } else {
                setCounts(prev => {
                  const next = [...prev];
                  next[i] = start;
                  return next;
                });
              }
            }, 16);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section id="why-us" ref={sectionRef} className="py-24 bg-[#0D1B2A] text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 relative text-center">
        <div className="mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-[0.2em] mb-4 block">Proven Experience</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">Why Tagum Trusts Us</h2>
          <p className="text-white/60 max-w-xl mx-auto">Real stories from the people who chose durability and affordability.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-all flex flex-col group h-full shadow-lg"
            >
              <div className="flex gap-1 text-accent mb-6">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-white/80 mb-8 italic flex-grow group-hover:text-white transition-colors text-sm leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4 border-t border-white/10 pt-6 mt-auto">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-accent border border-accent/20">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight">{t.name}</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-accent font-bold uppercase tracking-wider">
                    <CheckCircle size={10} /> Verified Customer
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 py-10 border-y border-white/5 flex flex-wrap justify-between items-center gap-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full md:w-auto text-left">
              {STATS.map((stat, i) => (
                <div key={stat.label}>
                   <div className="text-3xl font-black text-primary mb-1 flex items-baseline">
                     {counts[i].toLocaleString()}
                     {stat.value.toString().includes('+') && '+'}
                     {stat.value.toString().includes('24/7') && <span className="text-xl">/7</span>}
                   </div>
                   <div className="text-white/40 font-bold uppercase tracking-widest text-[9px]">{stat.label}</div>
                </div>
              ))}
           </div>
           <div className="flex flex-wrap gap-8 opacity-20 hover:opacity-50 transition-opacity">
              {['ASUS', 'HP', 'DELL', 'LENOVO'].map(brand => (
                 <span key={brand} className="text-2xl font-black tracking-tighter">{brand}</span>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};

const OrderProcess = () => (
  <section className="py-24 bg-slate-50 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-20">
        <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-[0.2em] mb-4 block">Easy Shopping</span>
        <h2 className="text-3xl md:text-5xl font-black text-secondary mb-4 italic">How to Order</h2>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-slate-200 -translate-y-1/2 -z-10"></div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {ORDER_STEPS.map((step, i) => (
            <motion.div 
               key={step.title}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.2 }}
               className="bg-white p-10 rounded-[2.5rem] border border-slate-200 flex flex-col items-center text-center relative group hover:-translate-y-2 transition-all duration-500 shadow-sm hover:shadow-xl"
            >
              <div className="absolute -top-6 bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-black shadow-lg border-4 border-white group-hover:scale-110 transition-transform z-20">
                {i + 1}
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl mb-6 mt-4 group-hover:bg-primary/5 transition-colors">
                <step.icon size={32} className="text-primary" />
              </div>
              <h3 className="font-extrabold text-secondary text-xl mb-4">{step.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{step.description}</p>
              
              {i < 3 && (
                <div className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-20 text-slate-300">
                  <ArrowRight size={20} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-12">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 block">Get in Touch</span>
            <h2 className="text-3xl md:text-5xl font-black text-secondary mb-6 leading-tight">Visit Us at Suaybaguio Ave.</h2>
            <p className="text-text-muted text-lg mb-12">Ready to upgrade your system or need a professional repair? We're available 24/7 to help you out.</p>
            
            <div className="grid gap-6">
              {[
                { icon: MapPin, label: "Address", val: BUSINESS_INFO.address, href: "https://maps.google.com/?q=" + encodeURIComponent(BUSINESS_INFO.address) },
                { icon: Phone, label: "Phone", val: BUSINESS_INFO.phone, href: `tel:${BUSINESS_INFO.phone}` },
                { icon: Mail, label: "Email", val: BUSINESS_INFO.email, href: `mailto:${BUSINESS_INFO.email}` },
                { icon: Clock, label: "Hours", val: BUSINESS_INFO.hours, href: null }
              ].map((item, i) => (
                <div key={i} className="flex gap-5 p-6 bg-slate-50 rounded-3xl border border-slate-200 group hover:border-primary transition-colors">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</h4>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} className="text-base font-bold text-secondary hover:text-primary transition-colors flex items-center gap-1.5 group/link">
                        {item.val}
                        <ExternalLink size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                      </a>
                    ) : (
                      <span className="text-base font-bold text-secondary">{item.val}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary p-10 rounded-[2.5rem] relative overflow-hidden group shadow-2xl">
            <div className="absolute -bottom-10 -right-10 opacity-5 group-hover:rotate-12 group-hover:scale-125 transition-transform duration-700">
               <MessageCircle size={200} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Instant Tech Support</h3>
            <p className="text-white/60 mb-8 relative z-10 text-sm">Message us on Messenger for real-time prices and availability.</p>
            <a 
              href={BUSINESS_INFO.facebook} 
              target="_blank" 
              className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl font-black shadow-lg shadow-primary/30 hover:bg-[#00C2FF] transition-all relative z-10 uppercase tracking-widest text-xs"
            >
              <Facebook size={18} /> Messenger
            </a>
          </div>
        </div>

        <div className="h-full min-h-[600px] bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-inner border border-slate-200 relative group">
           {/* Fallback styling for the map placeholder */}
           <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-white/40 backdrop-blur-sm z-20">
              <div className="bg-white p-6 rounded-3xl shadow-xl mb-6 group-hover:scale-110 transition-transform duration-500 border border-slate-100">
                <MapPin size={48} className="text-primary" />
              </div>
              <h3 className="font-bold text-secondary text-xl mb-2">Suaybaguio Ave., Tagum City</h3>
              <p className="text-text-muted text-sm mb-8">Located at Magugpo North</p>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address)}`} 
                target="_blank"
                className="bg-secondary text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-primary transition-all active:scale-95"
              >
                Open Google Maps
              </a>
           </div>
           <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.6!2d125.808!3d7.447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f951!2sTagum%20City!5e0!3m2!1sen!2sph!4v1" 
            className="w-full h-full border-0 absolute inset-0 grayscale contrast-125 opacity-30 group-hover:opacity-60 transition-opacity duration-700" 
            allowFullScreen={true}
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#0D1B2A] text-white pt-24 pb-12 overflow-hidden relative">
    <div className="absolute bottom-0 right-0 p-48 bg-primary/10 rounded-full translate-y-1/2 translate-x-1/2 blur-[120px]"></div>
    <div className="max-w-7xl mx-auto px-4 relative">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        <div className="space-y-6">
          <a href="#" className="flex items-center gap-2">
            <div className="bg-primary w-10 h-10 rounded-xl flex items-center justify-center text-white">
              <Monitor size={24} />
            </div>
            <span className="font-extrabold text-xl tracking-tight">TAGUM <span className="text-primary italic">COMPUTER</span></span>
          </a>
          <p className="text-white/40 leading-relaxed text-sm max-w-xs">
            Tagum City's trusted local partner for computer sales and expert hardware repair service since 2015.
          </p>
          <div className="flex gap-4">
             <a href={BUSINESS_INFO.facebook} target="_blank" rel="noopener noreferrer" className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-all hover:scale-110 border border-white/10">
               <Facebook size={18} />
             </a>
             <a href={`tel:${BUSINESS_INFO.phone}`} className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-all hover:scale-110 border border-white/10">
               <Phone size={18} />
             </a>
             <a href={`mailto:${BUSINESS_INFO.email}`} className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-all hover:scale-110 border border-white/10">
               <Mail size={18} />
             </a>
          </div>
        </div>

        <div>
          <h4 className="font-black uppercase tracking-[0.2em] text-[10px] text-accent mb-8">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'Products', 'Services', 'Why Us', 'Contact'].map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm font-bold text-white/50 hover:text-white transition-colors flex items-center gap-2 group">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-black uppercase tracking-[0.2em] text-[10px] text-accent mb-8">Repair Services</h4>
          <ul className="space-y-4">
            {['Laptop Repair', 'Custom PC Builds', 'OS Installation', 'Virus Removal', 'Hardware Upgrade'].map(link => (
              <li key={link}>
                <a href="#services" className="text-sm font-bold text-white/50 hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-primary">•</span>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
           <div>
              <h4 className="font-black uppercase tracking-[0.2em] text-[10px] text-accent mb-6">Visit Our Store</h4>
              <div className="flex gap-4">
                  <MapPin size={18} className="text-primary flex-shrink-0" />
                  <span className="text-sm text-white/50 leading-relaxed font-medium">{BUSINESS_INFO.address}</span>
              </div>
           </div>
           <div>
              <h4 className="font-black uppercase tracking-[0.2em] text-[10px] text-accent mb-6">Updates</h4>
              <form className="flex" onSubmit={e => e.preventDefault()}>
                <input 
                  type="text" 
                  placeholder="Email address" 
                  className="bg-white/5 border border-white/10 px-4 py-3 rounded-l-xl text-xs w-full focus:outline-none focus:border-primary transition-colors font-bold"
                />
                <button className="bg-primary text-white px-4 rounded-r-xl hover:bg-accent transition-all">
                  <ArrowRight size={18} />
                </button>
              </form>
           </div>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">
         <span>© 2024 Tagum Computer Store. All rights reserved.</span>
         <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Warranty</a>
         </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen font-sans">
      
      <Navbar />
      
      <main>
        <Hero />
        <ProductsSection />
        <ServicesSection />
        <TrustSection />
        <OrderProcess />
        <ContactSection />
      </main>

      <Footer />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <motion.a 
          href={BUSINESS_INFO.messenger}
          target="_blank"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="bg-primary text-white p-5 rounded-3xl shadow-2xl relative group border border-white/20 backdrop-blur-xl"
        >
          <div className="absolute right-full mr-4 bg-white/90 backdrop-blur-md text-[#0D1B2A] px-5 py-3 rounded-[1.5rem] text-xs font-black whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all border border-slate-100 shadow-xl pointer-events-none translate-x-10 group-hover:translate-x-0">
            Let's talk tech! 👋
          </div>
          <span className="absolute -top-1 -right-1 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C2FF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 bg-[#00C2FF]"></span>
          </span>
          <MessageCircle size={32} />
        </motion.a>

        <AnimatePresence>
          {showScrollTop && (
            <motion.button 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-[#0D1B2A]/80 backdrop-blur-md text-white p-5 rounded-3xl shadow-2xl border border-white/10"
            >
              <ArrowUp size={32} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
