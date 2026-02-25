'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Gem, 
  Earring, 
  Link as LinkIcon, 
  TrendingUp, 
  MapPin, 
  Sparkles, 
  Calendar, 
  Heart, 
  Instagram, 
  Phone, 
  Mail, 
  ArrowRight, 
  Menu, 
  X,
  ImageOff,
  Star,
  CheckCircle2
} from 'lucide-react';

// --- Components ---

const useScrollReveal = () => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-900 ${className}`}>
        <ImageOff size={24} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      className={className}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [menuOpen]);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-secondary/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-heading font-bold tracking-widest text-primary">
          FABJEWELS
        </a>

        <div className="hidden md:flex items-center gap-10">
          {['Home', 'Shop', 'Contact'].map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase() === 'home' ? 'home' : link.toLowerCase()}`}
              className="text-sm font-medium tracking-widest hover:text-primary transition-colors"
            >
              {link.toUpperCase()}
            </a>
          ))}
          <a 
            href="https://wa.me/2349162436228" 
            target="_blank"
            className="bg-primary text-secondary px-6 py-2.5 rounded-full text-xs font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/20"
          >
            HOLLA AT US
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setMenuOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-50 transition-all duration-500 ${menuOpen ? 'visible' : 'invisible'}`}>
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${menuOpen ? 'opacity-100' : 'opacity-0'}`} 
          onClick={() => setMenuOpen(false)}
        />
        <div className={`absolute right-0 top-0 h-full w-[80%] bg-secondary shadow-2xl transition-transform duration-500 flex flex-col p-10 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <button className="self-end text-white mb-10" onClick={() => setMenuOpen(false)}>
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8">
            {['Home', 'Shop', 'Contact'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase() === 'home' ? 'home' : link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-heading font-medium tracking-wide text-white"
              >
                {link}
              </a>
            ))}
            <hr className="border-white/10 my-4" />
            <a 
              href="https://wa.me/2349162436228"
              className="bg-primary text-secondary text-center py-4 rounded-xl font-bold tracking-widest"
            >
              ORDER VIA WHATSAPP
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default function LandingPage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  // --- Hero Data ---
  const heroRef = useScrollReveal();

  // --- Products Data ---
  const products = [
    {
      name: "Signature Statement Necklace",
      description: "A bold, hand-crafted necklace featuring oversized faux diamonds set in 18k gold plating. Perfect for gala nights.",
      price: "₦18,500",
      image: "https://images.unsplash.com/photo-1599643411210-2c307681ef5f?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Classic Zirconia Studs",
      description: "Everyday elegance with brilliant-cut Zirconia stones set in a solid silver base. Timeless and versatile.",
      price: "₦7,200",
      image: "https://images.unsplash.com/photo-1535633560755-1b12eba7d43e?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Lekki Link Bracelet",
      description: "A thick, sculptural bracelet inspired by modern architecture, plated in rich gold. A Lagos power piece.",
      price: "₦11,900",
      image: "https://images.unsplash.com/photo-1611591827211-14b3b3a62002?auto=format&fit=crop&w=800&q=80"
    }
  ];

  // --- Features Data ---
  const features = [
    {
      title: "Attainable Aspiration",
      description: "Experience the look and feel of luxury jewelry without the heritage price tag.",
      icon: <TrendingUp className="text-primary" size={28} />
    },
    {
      title: "Lagos-First Service",
      description: "Dedicated pickup and rapid delivery options for customers within the Lekki-Ajah corridor.",
      icon: <MapPin className="text-primary" size={28} />
    },
    {
      title: "Quality Assurance",
      description: "All pieces are plated with tarnish-resistant materials and feature high-grade, ethically sourced simulants.",
      icon: <Sparkles className="text-primary" size={28} />
    }
  ];

  // --- Stats Data ---
  const stats = [
    { number: "50+", label: "Unique Designs", icon: <Sparkles size={20} /> },
    { number: "2023", label: "Founded", icon: <Calendar size={20} /> },
    { number: "98%", label: "Satisfaction", icon: <Heart size={20} /> }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => setFormStatus('idle'), 5000);
  };

  return (
    <main className="bg-secondary">
      <Navbar />

      {/* HERO SECTION - Pattern HR-B */}
      <section 
        id="home" 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <SafeImage 
          src="https://images.unsplash.com/photo-1515562141513-262170344ed2?auto=format&fit=crop&w=1920&q=80"
          alt="High Fashion Jewelry background"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/40 to-secondary" />
        
        <div 
          ref={heroRef.ref}
          className={`relative z-10 text-center px-6 transition-all duration-1000 ${
            heroRef.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
          }`}
        >
          <h1 className="text-5xl md:text-8xl font-heading font-bold text-white leading-tight tracking-tight max-w-5xl mx-auto">
            High Fashion Jewelry, <span className="text-primary italic">Redefined.</span>
          </h1>
          <p className="mt-8 text-lg md:text-2xl text-accent/80 font-light max-w-2xl mx-auto">
            Shop the latest statement pieces curated for the bold Nigerian style icon. Accessible luxury for the modern woman.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="#products" 
              className="w-full sm:w-auto bg-primary text-secondary px-10 py-5 rounded-full font-bold text-lg hover:brightness-110 transition-all hover:scale-105 shadow-2xl shadow-primary/30 flex items-center justify-center gap-3"
            >
              SHOP NEW ARRIVALS <ArrowRight size={20} />
            </a>
            <a 
              href="#contact" 
              className="w-full sm:w-auto border border-white/30 backdrop-blur-md text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-secondary transition-all"
            >
              VISIT SHOWROOM
            </a>
          </div>
        </div>

        {/* Floating elements for depth */}
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
      </section>

      {/* MARQUEE SECTION - Pattern A6 */}
      <div className="relative py-6 bg-primary overflow-hidden shadow-2xl z-20">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-4">
              <span className="text-secondary font-black text-sm md:text-lg tracking-widest uppercase flex items-center gap-3">
                <Sparkles size={20} /> Business Hours: Mon - Sat, 10am - 6pm
              </span>
              <span className="text-secondary font-black text-sm md:text-lg tracking-widest uppercase flex items-center gap-3">
                <Sparkles size={20} /> Free shipping on all orders over ₦25,000
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 px-6 bg-secondary relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-white">Why Choose FabJewels?</h2>
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm">Luxury look, smarter investment.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const { ref, isVisible } = useScrollReveal();
              return (
                <div 
                  key={idx}
                  ref={ref}
                  style={{ transitionDelay: `${idx * 200}ms` }}
                  className={`p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-500 group transform ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary transition-all duration-500">
                    <div className="group-hover:text-secondary transition-colors duration-500">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-4 text-white">{feature.title}</h3>
                  <p className="text-accent/60 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">Signature Collections</h2>
              <p className="text-accent/50 text-lg max-w-xl">From essential Zirconia to show-stopping statement pieces designed for Lagos elite.</p>
            </div>
            <a href="#contact" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
              VIEW ALL PIECES <ArrowRight size={20} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, idx) => {
              const { ref, isVisible } = useScrollReveal();
              return (
                <div 
                  key={idx}
                  ref={ref}
                  className={`group bg-secondary/40 rounded-[2rem] overflow-hidden border border-white/5 transition-all duration-700 ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <SafeImage 
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-6 right-6">
                      <div className="bg-primary text-secondary px-4 py-1.5 rounded-full text-sm font-bold shadow-xl">
                        {product.price}
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-heading font-bold text-white mb-3">{product.name}</h3>
                    <p className="text-accent/50 text-sm line-clamp-2 mb-8">{product.description}</p>
                    <a 
                      href="#contact" 
                      className="w-full bg-white/5 hover:bg-primary hover:text-secondary border border-white/10 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      ORDER NOW
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 bg-secondary relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 aspect-square rounded-[3rem] overflow-hidden border-8 border-primary/20">
              <SafeImage 
                src="https://images.unsplash.com/photo-1576426863848-c21f53c60b19?auto=format&fit=crop&w=1000&q=80"
                alt="Jewelry Story"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary rounded-3xl -z-0 hidden md:block" />
            <div className="absolute -top-10 -left-10 w-48 h-48 border-2 border-primary rounded-3xl -z-0 hidden md:block" />
          </div>

          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-8">The FabJewels Experience</h2>
            <p className="text-accent/70 text-lg leading-relaxed mb-10">
              FabJewels was founded on the belief that every Nigerian woman deserves to accessorize with confidence and opulence. We bridge the gap between high fashion runway looks and wearable luxury for your everyday life.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="text-center md:text-left">
                  <div className="text-primary mb-2 flex justify-center md:justify-start">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-heading font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-accent/40 text-xs uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            <a 
              href="#contact" 
              className="mt-12 inline-flex items-center gap-3 bg-white text-secondary px-8 py-4 rounded-full font-bold hover:bg-primary transition-all group"
            >
              LEARN MORE <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION - Pattern C1 */}
      <section id="contact" className="py-24 px-6 bg-zinc-950 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-8 leading-tight">
                Get In Touch <br /><span className="text-primary italic">or Visit Us</span>
              </h2>
              
              <div className="space-y-8 mt-12">
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Our Showroom</h4>
                    <p className="text-accent/50">1 Chris Akinro, Agungi Road, Lekki, Lagos</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Phone className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">WhatsApp Us</h4>
                    <p className="text-accent/50">09162436228</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Mail className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Email Support</h4>
                    <p className="text-accent/50">fab_jewels013@yahoo.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 rounded-[2rem] bg-primary/10 border border-primary/20">
                <p className="text-primary font-bold italic text-lg mb-2">SHARP DELIVERY SERVICE</p>
                <p className="text-accent/60">Fastest delivery within the Lekki-Ajah axis. Same-day available for stock items ordered before 12pm.</p>
              </div>
            </div>

            <div className="bg-secondary p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl relative">
              {formStatus === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center animate-scaleIn">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={48} className="text-primary" />
                  </div>
                  <h3 className="text-3xl font-heading font-bold text-white mb-4">Message Sent!</h3>
                  <p className="text-accent/60">Our team will holla at you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-accent/40">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Adaobi Okoro" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-accent/40">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="080 000 0000" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-accent/40">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="ada@example.com" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-accent/40">How can we help?</label>
                    <textarea 
                      required
                      rows={4} 
                      placeholder="I'm interested in the Signature Necklace..." 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all resize-none"
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-primary text-secondary font-bold py-5 rounded-xl hover:brightness-110 transition-all text-lg shadow-xl shadow-primary/20"
                  >
                    SEND MESSAGE
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER - Pattern F1 */}
      <footer className="py-20 px-6 bg-secondary border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 md:col-span-1">
              <a href="#home" className="text-3xl font-heading font-bold text-primary mb-6 block">FABJEWELS</a>
              <p className="text-accent/40 text-sm leading-relaxed max-w-xs">
                Redefining accessible luxury for the modern Nigerian woman since 2023. Based in Lekki, Lagos.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 tracking-widest text-sm uppercase">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#home" className="text-accent/60 hover:text-primary transition-colors text-sm">Home</a></li>
                <li><a href="#features" className="text-accent/60 hover:text-primary transition-colors text-sm">Why Us</a></li>
                <li><a href="#products" className="text-accent/60 hover:text-primary transition-colors text-sm">Shop Collections</a></li>
                <li><a href="#about" className="text-accent/60 hover:text-primary transition-colors text-sm">Our Story</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 tracking-widest text-sm uppercase">Customer Care</h4>
              <ul className="space-y-4">
                <li><a href="#contact" className="text-accent/60 hover:text-primary transition-colors text-sm">Shipping Policy</a></li>
                <li><a href="#contact" className="text-accent/60 hover:text-primary transition-colors text-sm">Wholesale Inquiries</a></li>
                <li><a href="#contact" className="text-accent/60 hover:text-primary transition-colors text-sm">Care Guide</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 tracking-widest text-sm uppercase">Connect</h4>
              <div className="flex gap-4">
                <a href="https://instagram.com/fabjewels_official" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all">
                  <Instagram size={20} />
                </a>
                <a href="https://wa.me/2349162436228" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all">
                  <Phone size={20} />
                </a>
                <a href="mailto:fab_jewels013@yahoo.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-accent/30 text-xs tracking-widest">
              &copy; {new Date().getFullYear()} FABJEWELS NIGERIA. ALL RIGHTS RESERVED.
            </p>
            <div className="flex items-center gap-2 text-accent/30 text-xs tracking-widest">
              <Star size={12} className="text-primary" /> BUILT FOR NIGERIAN ROYALTY
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}