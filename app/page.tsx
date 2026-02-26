'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Crown, Gem, Sparkles, Tag, MapPin, Handshake, 
  Clock, Phone, Mail, Instagram, Menu, X, 
  ArrowRight, ImageOff, ChevronRight, MessageSquare
} from 'lucide-react';

// --- Components ---

const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);
    return () => { if (currentRef) observer.unobserve(currentRef); };
  }, [threshold]);

  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-900 ${className}`}>
        <ImageOff size={24} className="text-zinc-700" />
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

// --- Data ---

const brand = {
  name: "FabJewels",
  tagline: "High Fashion Jewelry, Redefined",
  description: "FabJewels is an emerging Nigerian jewelry brand specializing in exquisite, high-fashion pieces and quality Zirconia jewelry. We cater to fashion-forward women in Lagos and across Nigeria who seek luxury aesthetics and elegant designs at an accessible price point.",
  region: "Nigeria",
  currency: "₦"
};

const products = [
  { 
    name: "Statement Necklace", 
    description: "A bold, intricately designed centerpiece necklace perfect for formal events.", 
    price: "₦25,000", 
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    icon: Crown 
  },
  { 
    name: "Zirconia Studs", 
    description: "Classic, brilliant-cut Zirconia earrings offering maximum sparkle for daily wear.", 
    price: "₦8,500", 
    image: "https://images.unsplash.com/photo-1635767790021-951e61bbda98?auto=format&fit=crop&w=800&q=80",
    icon: Gem 
  },
  { 
    name: "Luxury Cuff Bracelet", 
    description: "A heavy, elegant gold-tone cuff with minimalist detailing.", 
    price: "₦18,000", 
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    icon: Sparkles 
  }
];

const features = [
  {
    title: "Accessible Luxury",
    description: "High-fashion designs without the inaccessible luxury price tag.",
    icon: Tag
  },
  {
    title: "Lagos Craftsmanship",
    description: "Proudly based in Lagos, understanding and serving the Nigerian fashion pulse.",
    icon: MapPin
  },
  {
    title: "Bold Elegance",
    description: "Pieces designed to be noticed, blending modern trends with timeless sophistication.",
    icon: Handshake
  }
];

const stats = [
  { number: "6", label: "New Collections/Year", icon: Sparkles },
  { number: "10am - 6pm", label: "Business Hours", icon: Clock },
  { number: "Lekki, Lagos", label: "Base Location", icon: MapPin }
];

// --- Page Sections ---

export default function FabJewelsWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollReveal();
  const { ref: productsRef, isVisible: productsVisible } = useScrollReveal();
  const { ref: featuresRef, isVisible: featuresVisible } = useScrollReveal();
  const { ref: contactRef, isVisible: contactVisible } = useScrollReveal();

  return (
    <main className="relative bg-primary overflow-x-hidden">
      
      {/* Navbar Pattern H3 */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 py-4 ${
        scrolled ? 'bg-black/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="font-heading text-3xl font-bold tracking-tighter text-white">
            FAB<span className="text-secondary">JEWELS</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {['Home', 'About', 'Shop', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium tracking-widest uppercase hover:text-secondary transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-secondary text-black px-6 py-2.5 rounded-full font-bold text-sm tracking-tight hover:scale-105 transition-all"
            >
              HOLLA AT US
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[100] transition-all duration-500 ${menuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setMenuOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-[80%] bg-primary p-10 border-l border-white/10 flex flex-col transition-transform duration-500 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <button className="self-end text-white mb-12" onClick={() => setMenuOpen(false)}>
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8">
            {['Home', 'About', 'Shop', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="font-heading text-4xl text-white hover:text-secondary"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="mt-auto">
            <p className="text-secondary font-bold mb-4">CONNECT WITH US</p>
            <div className="flex gap-4">
              <a href="https://instagram.com/fabjewels_official" target="_blank" className="p-3 bg-white/5 rounded-full hover:bg-secondary hover:text-black transition-colors">
                <Instagram size={24} />
              </a>
              <a href="https://wa.me/2349162436228" target="_blank" className="p-3 bg-white/5 rounded-full hover:bg-secondary hover:text-black transition-colors">
                <MessageSquare size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section Pattern HR-C */}
      <section 
        id="home"
        ref={heroRef}
        className="min-h-screen grid md:grid-cols-2 items-center bg-primary pt-20 md:pt-0"
      >
        <div className={`px-8 md:px-20 py-20 transition-all duration-1000 ${
          heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
        }`}>
          <span className="text-secondary font-mono tracking-widest text-sm mb-4 block">LAGOS, NIGERIA — EST. 2024</span>
          <h1 className="font-heading text-6xl md:text-8xl font-bold leading-[0.9] text-white tracking-tighter mb-8">
            High Fashion <br /> Jewelry, <span className="text-secondary italic">Redefined.</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            Discover pieces that speak volumes. Exclusive elegance and brilliant zirconia designs, tailored for the modern Nigerian woman.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#products" 
              className="bg-secondary text-black px-10 py-4 font-bold rounded-full hover:brightness-110 transition-all flex items-center gap-2"
            >
              SHOP THE COLLECTION <ArrowRight size={20} />
            </a>
          </div>
        </div>
        <div className={`relative h-full min-h-[500px] overflow-hidden transition-all duration-1000 delay-300 ${
          heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
        }`}>
          <SafeImage 
            src="https://images.unsplash.com/photo-1515562141531-1e247e5947d7?auto=format&fit=crop&w=1200&q=80"
            alt="Jewelry Showcase"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-transparent hidden md:block" />
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary to-transparent md:hidden" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="py-24 px-6 md:px-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className={`grid md:grid-cols-2 gap-20 items-center transition-all duration-1000 ${
            aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="relative group">
              <div className="absolute -inset-4 bg-secondary/20 rounded-2xl blur-2xl group-hover:bg-secondary/30 transition-all" />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
                <SafeImage 
                  src="https://images.unsplash.com/photo-1535633302738-472014227912?auto=format&fit=crop&w=800&q=80"
                  alt="Our Vision"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-secondary p-8 rounded-2xl hidden lg:block animate-float">
                <Crown size={40} className="text-black" />
              </div>
            </div>
            <div>
              <h2 className="font-heading text-5xl md:text-6xl font-bold mb-8 text-white">Our Vision</h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-12">
                FabJewels was founded on the belief that true elegance should be attainable. We meticulously source and design our collections to offer Nigerian women the finest aesthetic experience, ensuring every piece from our High Fashion line to our brilliant Zirconia selection elevates your style game.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {stats.map((stat, idx) => (
                  <div 
                    key={idx} 
                    className="p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all"
                    style={{ transitionDelay: `${idx * 150}ms` }}
                  >
                    <div className="text-secondary mb-4">
                      {React.createElement(stat.icon, { size: 24 })}
                    </div>
                    <div className="text-2xl font-bold text-white mb-1 font-heading">{stat.number}</div>
                    <div className="text-zinc-500 text-xs uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section Grid 3 */}
      <section id="products" ref={productsRef} className="py-24 px-6 md:px-20 bg-black">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className={`font-heading text-5xl md:text-6xl font-bold mb-4 transition-all duration-1000 ${
            productsVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            Signature Collections
          </h2>
          <p className="text-zinc-500 text-lg">From dazzling zirconia to show-stopping high fashion pieces.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <div 
              key={idx} 
              className={`group relative transition-all duration-1000 ${
                productsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${idx * 200}ms` }}
            >
              <div className="relative aspect-[4/5] mb-6 overflow-hidden rounded-2xl border border-white/10">
                <SafeImage 
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-6 left-6 right-6 translate-y-10 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                  <a href="#contact" className="w-full block text-center bg-white text-black py-3 rounded-full font-bold hover:bg-secondary hover:text-black transition-colors">
                    ORDER NOW
                  </a>
                </div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="font-heading text-2xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-zinc-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                <p className="text-secondary font-bold text-xl">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" ref={featuresRef} className="py-24 px-6 md:px-20 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px]" />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-5xl font-bold mb-4">Why FabJewels?</h2>
            <p className="text-zinc-500">The details that make our jewelry exceptional.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col items-center text-center p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-secondary/30 transition-all group ${
                  featuresVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mb-6 group-hover:bg-secondary transition-all">
                  <feature.icon size={32} className="text-secondary group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-heading">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section C2 */}
      <section id="contact" ref={contactRef} className="py-24 px-6 md:px-20 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className={`bg-zinc-900 rounded-[3rem] overflow-hidden grid lg:grid-cols-2 shadow-2xl transition-all duration-1000 ${
            contactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            {/* Info Side */}
            <div className="p-10 md:p-20 bg-secondary text-black">
              <h2 className="font-heading text-5xl md:text-6xl font-bold mb-8">Let&apos;s Sparkle</h2>
              <p className="text-black/70 text-lg mb-12">
                Questions about a collection? Want to place a sharp delivery order in Lagos? We&apos;re here to help you shine.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/50">WhatsApp Us</p>
                    <a href="https://wa.me/2349162436228" className="text-xl font-bold hover:underline">09162436228</a>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/50">Email Us</p>
                    <a href="mailto:fab_jewels013@yahoo.com" className="text-xl font-bold hover:underline">fab_jewels013@yahoo.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/50">Visit Our Base</p>
                    <p className="text-xl font-bold">1 Chris Akinro, Agungi Road, Lekki, Lagos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="p-10 md:p-20 relative">
              {formSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center animate-fadeIn">
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-6">
                    <Sparkles size={40} className="text-black" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-zinc-400">Thank you for reaching out. A jewelry consultant will Holla at you shortly.</p>
                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="mt-8 text-secondary font-bold underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Full Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-secondary transition-colors"
                        placeholder="Adaobi Okafor"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-secondary transition-colors"
                        placeholder="080 000 0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Email Address</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-secondary transition-colors"
                      placeholder="hello@example.com"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Inquiry Type</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-secondary transition-colors appearance-none">
                      <option className="bg-zinc-900">General Inquiry</option>
                      <option className="bg-zinc-900">Place Order</option>
                      <option className="bg-zinc-900">Bulk/Wholesale</option>
                      <option className="bg-zinc-900">Custom Design</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Message</label>
                    <textarea 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-secondary transition-colors h-32"
                      placeholder="Tell us about the piece you're interested in..."
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-secondary text-black font-bold py-5 rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
                  >
                    SEND INQUIRY <ChevronRight size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Pattern F1 */}
      <footer className="bg-primary pt-24 pb-12 px-6 md:px-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2 md:col-span-1">
              <a href="#" className="font-heading text-4xl font-bold tracking-tighter text-white mb-6 block">
                FAB<span className="text-secondary">JEWELS</span>
              </a>
              <p className="text-zinc-500 leading-relaxed mb-8">
                Exquisite, high-fashion jewelry for the modern Nigerian woman. Lagos founded, globally inspired.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/fabjewels_official" className="p-2 border border-white/10 rounded-full hover:border-secondary hover:text-secondary transition-all">
                  <Instagram size={20} />
                </a>
                <a href="https://wa.me/2349162436228" className="p-2 border border-white/10 rounded-full hover:border-secondary hover:text-secondary transition-all">
                  <MessageSquare size={20} />
                </a>
              </div>
            </div>
            
            <div className="hidden md:block" />

            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm text-secondary mb-8">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#home" className="text-zinc-500 hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="text-zinc-500 hover:text-white transition-colors">Vision</a></li>
                <li><a href="#products" className="text-zinc-500 hover:text-white transition-colors">Collections</a></li>
                <li><a href="#contact" className="text-zinc-500 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm text-secondary mb-8">Business Info</h4>
              <ul className="space-y-4 text-zinc-500">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-zinc-600 mt-1 shrink-0" />
                  <span>1 Chris Akinro, Lekki, Lagos</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={18} className="text-zinc-600 mt-1 shrink-0" />
                  <span>Mon-Sat: 10am - 6pm</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-zinc-600 mt-1 shrink-0" />
                  <span>09162436228</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-zinc-600 text-sm">
              &copy; {new Date().getFullYear()} FabJewels Nigeria. All rights reserved.
            </p>
            <div className="flex gap-8 text-zinc-600 text-xs font-bold uppercase tracking-tighter">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Return Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}