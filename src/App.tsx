/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Scissors, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft,
  Maximize2,
  Star,
  MessageCircle,
  Calendar,
  User,
  Mail,
  CheckCircle2
} from 'lucide-react';

// --- Types ---

interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
}

const SERVICES: Service[] = [
  { id: '1', name: 'Corte', price: '$18', duration: '45 min', description: 'Corte personalizado adaptado a tu estilo y fisionomía.' },
  { id: '2', name: 'Barba', price: '$12', duration: '30 min', description: 'Perfilado con navaja, toalla caliente y aceites esenciales.' },
  { id: '3', name: 'Cejas', price: '$5', duration: '15 min', description: 'Diseño y limpieza de cejas para un marco facial perfecto.' },
  { id: '4', name: 'Manicura', price: '$7', duration: '30 min', description: 'Cuidado integral de manos y uñas.' },
  { id: '5', name: 'Pedicura', price: '$12', duration: '45 min', description: 'Tratamiento completo para la salud y estética de tus pies.' },
  { id: '6', name: 'Pigmentación de Cejas', price: '$15', duration: '20 min', description: 'Definición y relleno de cejas con pigmentos especializados.' },
  { id: '7', name: 'Pigmentación de Barba', price: '$20', duration: '30 min', description: 'Camuflaje de huecos y definición de la línea de la barba.' },
  { id: '8', name: 'Coloración y Cubrimiento de Canas', price: '$50', duration: '60 min', description: 'Tratamiento de color profesional para un look rejuvenecido.' },
];
const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1622286332618-f2802b9c547a?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1532710093739-9470acff878f?auto=format&fit=crop&q=80&w=800',
];

// --- Components ---

const Navbar = ({ onNavigate }: { onNavigate: (section: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', id: 'home' },
    { name: 'Servicios', id: 'services' },
    { name: 'Galería', id: 'gallery' },
    { name: 'Sobre Nosotros', id: 'about' },
    { name: 'Reservar', id: 'booking' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'}`}>
      {/* Top Bar */}
      <div className={`border-b border-white/5 transition-all duration-500 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-10 opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">
          <div className="flex items-center gap-6">
            <a href="tel:+59322248071" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="w-3 h-3" />
              <span>(02) 224-8071</span>
            </a>
            <div className="hidden sm:flex items-center gap-2">
              <MapPin className="w-3 h-3" />
              <span>Quicentro Norte, Quito</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/barbastudioec?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a href="https://www.facebook.com/share/1CFVaRDt4i/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              <Facebook className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className={`max-w-7xl mx-auto px-6 flex justify-between items-center transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-accent flex items-center justify-center rounded-xl rotate-45">
            <Scissors className="-rotate-45 text-black w-6 h-6" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tighter">BARBA STUDIO</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => onNavigate(link.id)}
              className="text-sm uppercase tracking-widest font-medium hover:text-accent transition-colors"
            >
              {link.name}
            </motion.button>
          ))}
          <div className="flex items-center gap-4">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => onNavigate('booking')}
              className="px-6 py-2 bg-accent text-black text-xs font-bold uppercase tracking-widest hover:bg-white transition-all rounded-full"
            >
              Reservar Cita
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 bg-black border border-white/10 py-8 px-6 md:hidden rounded-3xl mt-2 shadow-2xl"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setIsOpen(false);
                  }}
                  className="text-left text-xl font-serif tracking-wide hover:text-accent"
                >
                  {link.name}
                </button>
              ))}
              <a 
                href="https://www.instagram.com/barbastudioec?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-xl font-serif tracking-wide text-white hover:text-accent"
              >
                <Instagram className="w-6 h-6" />
                <span>Instagram</span>
              </a>
              <a 
                href="https://www.facebook.com/share/1CFVaRDt4i/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-xl font-serif tracking-wide text-white hover:text-accent"
              >
                <Facebook className="w-6 h-6" />
                <span>Facebook</span>
              </a>
              <a 
                href="tel:+59322248071"
                className="flex items-center gap-3 text-xl font-serif tracking-wide text-white hover:text-accent"
              >
                <Phone className="w-6 h-6" />
                <span>Llamar</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onBooking }: { onBooking: () => void }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1920" 
          alt="Barba Studio Hero"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Est. 2016 • Quicentro Norte</span>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold leading-tight mb-6 text-shadow-lg">
            ACTO TRES,<br />
            <span className="italic text-accent">EL CORTE.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Inspirados por la belleza y la precisión técnica. Una experiencia de barbería premium donde el arte y la ingeniería del estilo se encuentran.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onBooking}
              className="group relative px-10 py-4 bg-accent text-black font-bold uppercase tracking-widest overflow-hidden transition-all rounded-xl w-full sm:w-auto"
            >
              <span className="relative z-10">Reservar Cita</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.instagram.com/barbastudioec?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white rounded-xl flex items-center justify-center hover:scale-110 transition-all"
                title="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="https://www.facebook.com/share/1CFVaRDt4i/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 bg-[#1877F2] text-white rounded-xl flex items-center justify-center hover:scale-110 transition-all"
                title="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a 
                href="tel:+59322248071" 
                className="w-14 h-14 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-xl flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition-all"
                title="Llamar"
              >
                <Phone className="w-6 h-6" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-[1px] h-12 bg-white/30" />
      </motion.div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#080808]/95 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1593702295094-ada3550d082c?auto=format&fit=crop&q=80&w=1920" 
          alt="Services Background"
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sticky top-32"
          >
            <h2 className="font-serif text-5xl md:text-7xl font-bold mb-8">NUESTROS<br /><span className="text-accent italic">SERVICIOS</span></h2>
            <p className="text-white/60 text-lg mb-12 max-w-md leading-relaxed">
              Cada servicio es un ritual. Utilizamos técnicas tradicionales combinadas con las tendencias más vanguardistas para asegurar un resultado impecable.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-accent">
                <div className="w-12 h-[1px] bg-accent" />
                <span className="font-mono text-xs tracking-widest uppercase">Calidad Certificada</span>
              </div>
              <div className="flex items-center gap-4 text-white/40">
                <div className="w-12 h-[1px] bg-white/20" />
                <span className="font-mono text-xs tracking-widest uppercase">Productos Premium</span>
              </div>
            </div>
          </motion.div>

          <div className="space-y-4">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 border border-white/5 hover:border-accent/30 transition-all duration-500 bg-white/[0.02] rounded-2xl"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold group-hover:text-accent transition-colors">{service.name}</h3>
                    <span className="text-xs font-mono text-white/40 uppercase tracking-widest">{service.duration}</span>
                  </div>
                  <span className="text-2xl font-serif text-accent">{service.price}</span>
                </div>
                <p className="text-white/50 font-light">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedIndex]);

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % GALLERY_IMAGES.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <section id="gallery" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/95 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1592647425447-182752348258?auto=format&fit=crop&q=80&w=1920" 
          alt="Gallery Background"
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 relative z-20">
        <div>
          <span className="text-accent font-mono text-xs tracking-widest uppercase mb-4 block">Portafolio</span>
          <h2 className="font-serif text-5xl md:text-6xl font-bold">GALERÍA DE <span className="italic">ESTILO</span></h2>
        </div>
        <p className="text-white/50 max-w-xs text-sm leading-relaxed">
          Una muestra de nuestro trabajo diario. Precisión, simetría y atención al detalle en cada cliente.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedIndex(i)}
              className="aspect-[3/4] overflow-hidden relative group cursor-pointer rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-500"
            >
              <img 
                src={img} 
                alt={`Gallery ${i}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-12 h-12 border border-white rounded-full flex items-center justify-center bg-black/20 backdrop-blur-sm">
                  <Maximize2 className="text-white w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-xl"
            onClick={() => setSelectedIndex(null)}
          >
            {/* Close Button */}
            <motion.button
              className="absolute top-6 right-6 text-white hover:text-accent transition-colors z-[110] p-2"
              onClick={() => setSelectedIndex(null)}
              aria-label="Cerrar"
            >
              <X size={40} />
            </motion.button>

            {/* Navigation Buttons */}
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all z-[110] hidden md:flex"
              onClick={handlePrev}
              aria-label="Anterior"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all z-[110] hidden md:flex"
              onClick={handleNext}
              aria-label="Siguiente"
            >
              <ChevronRight size={32} />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={GALLERY_IMAGES[selectedIndex]} 
                alt={`Selected ${selectedIndex}`} 
                className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Mobile Navigation Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 md:hidden">
                <button onClick={handlePrev} className="p-3 bg-white/10 rounded-full"><ChevronLeft /></button>
                <button onClick={handleNext} className="p-3 bg-white/10 rounded-full"><ChevronRight /></button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-[#080808] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative lg:w-1/2"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 border-t-2 border-l-2 border-accent/30 z-0" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b-2 border-r-2 border-accent/30 z-0" />
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1000" 
              alt="Barber at work" 
              className="relative z-10 w-full rounded-3xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-accent font-mono text-xs tracking-widest uppercase mb-4 block">Nuestra Historia</span>
            <h2 className="font-serif text-5xl md:text-6xl font-bold mb-8">LA MEJOR BARBERÍA DE <span className="italic">QUITO</span></h2>
            <div className="space-y-6 text-white/70 text-lg font-light leading-relaxed">
              <p>
                Desde nuestra apertura en 2016 en Quicentro Shopping, Barba Studio ha redefinido el concepto de cuidado masculino en Ecuador. No somos solo una barbería; somos un refugio para el caballero moderno.
              </p>
              <p>
                Nuestro equipo, liderado por expertos como Kervin, se dedica a perfeccionar cada detalle. Creemos que un buen corte puede cambiar tu día, pero una gran experiencia puede cambiar tu perspectiva.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <span className="text-4xl font-serif text-accent block mb-2">4.0</span>
                <div className="flex gap-1 mb-2">
                  {[1,2,3,4].map(s => <Star key={s} size={14} className="fill-accent text-accent" />)}
                  <Star size={14} className="text-accent" />
                </div>
                <span className="text-xs uppercase tracking-widest text-white/40">82 Reseñas en Google</span>
              </div>
              <div>
                <span className="text-4xl font-serif text-accent block mb-2">8+</span>
                <span className="text-xs uppercase tracking-widest text-white/40 block mb-2">Años de Excelencia</span>
                <span className="text-xs uppercase tracking-widest text-white/40">Desde 2016</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Booking = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: '',
    date: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setFormState({ name: '', email: '', service: '', date: '', message: '' });
    }, 1000);
  };

  return (
    <section id="booking" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/90 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1512690196252-741d2fd36ad0?auto=format&fit=crop&q=80&w=1920" 
          alt="Booking Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="text-center mb-20">
          <h2 className="font-serif text-5xl md:text-7xl font-bold mb-6">RESERVA TU <span className="italic text-accent">MOMENTO</span></h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Elige tu servicio y horario preferido. Te confirmaremos tu cita a la brevedad posible.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-stretch">
          <div className="lg:col-span-3 glass-panel p-10 rounded-3xl">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Nombre Completo</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
                        <input 
                          required
                          type="text" 
                          placeholder="Tu nombre"
                          className="w-full bg-white/[0.03] border border-white/10 py-4 pl-12 pr-4 focus:border-accent outline-none transition-colors rounded-xl"
                          value={formState.name}
                          onChange={e => setFormState({...formState, name: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Correo Electrónico</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
                        <input 
                          required
                          type="email" 
                          placeholder="tu@email.com"
                          className="w-full bg-white/[0.03] border border-white/10 py-4 pl-12 pr-4 focus:border-accent outline-none transition-colors rounded-xl"
                          value={formState.email}
                          onChange={e => setFormState({...formState, email: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Servicio</label>
                      <select 
                        required
                        className="w-full bg-white/[0.03] border border-white/10 py-4 px-4 focus:border-accent outline-none transition-colors appearance-none rounded-xl"
                        value={formState.service}
                        onChange={e => setFormState({...formState, service: e.target.value})}
                      >
                        <option value="" className="bg-black">Seleccionar servicio</option>
                        {SERVICES.map(s => <option key={s.id} value={s.name} className="bg-black">{s.name}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Fecha Preferida</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
                        <input 
                          required
                          type="date" 
                          className="w-full bg-white/[0.03] border border-white/10 py-4 pl-12 pr-4 focus:border-accent outline-none transition-colors rounded-xl"
                          value={formState.date}
                          onChange={e => setFormState({...formState, date: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Mensaje Adicional (Opcional)</label>
                    <textarea 
                      rows={4}
                      placeholder="Algún detalle que debamos saber..."
                      className="w-full bg-white/[0.03] border border-white/10 py-4 px-4 focus:border-accent outline-none transition-colors resize-none rounded-xl"
                      value={formState.message}
                      onChange={e => setFormState({...formState, message: e.target.value})}
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-5 bg-accent text-black font-bold uppercase tracking-[0.2em] hover:bg-white transition-all duration-300 rounded-xl"
                  >
                    Confirmar Reserva
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <CheckCircle2 className="text-accent w-20 h-20 mb-6" />
                  <h3 className="text-3xl font-serif font-bold mb-4">¡Reserva Recibida!</h3>
                  <p className="text-white/60 mb-8 max-w-sm">
                    Gracias por elegir Barba Studio. Nos pondremos en contacto contigo pronto para confirmar los detalles.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-accent uppercase tracking-widest text-xs font-bold border-b border-accent pb-1"
                  >
                    Hacer otra reserva
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="glass-panel p-8 rounded-3xl flex-1 flex flex-col justify-center">
              <h3 className="text-2xl font-serif font-bold mb-6">Contacto Directo</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-accent shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Ubicación</span>
                    <p className="text-sm">C.C. Quicentro Norte, Av. Naciones Unidas, Quito 170102</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-accent shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Teléfono</span>
                    <p className="text-sm">(02) 224-8071</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-accent shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Horario</span>
                    <p className="text-sm">Lun - Sáb: 10:00 AM - 8:00 PM<br />Dom: 10:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <a 
                href="https://www.instagram.com/barbastudioec?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white p-6 rounded-3xl flex items-center justify-between group transition-all hover:scale-[1.02]"
              >
                <div>
                  <h3 className="text-xl font-serif font-bold mb-1">Instagram</h3>
                  <p className="text-white/80 text-xs">Síguenos para ver nuestro trabajo</p>
                </div>
                <Instagram className="w-8 h-8 group-hover:rotate-12 transition-transform" />
              </a>

              <a 
                href="https://www.facebook.com/share/1CFVaRDt4i/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#1877F2] text-white p-6 rounded-3xl flex items-center justify-between group transition-all hover:scale-[1.02]"
              >
                <div>
                  <h3 className="text-xl font-serif font-bold mb-1">Facebook</h3>
                  <p className="text-white/80 text-xs">Únete a nuestra comunidad</p>
                </div>
                <Facebook className="w-8 h-8 group-hover:rotate-12 transition-transform" />
              </a>

              <a 
                href="tel:+59322248071" 
                className="bg-accent text-black p-6 rounded-3xl flex items-center justify-between group transition-all hover:scale-[1.02]"
              >
                <div>
                  <h3 className="text-xl font-serif font-bold mb-1">Llamar Ahora</h3>
                  <p className="text-black/80 text-xs">(02) 224-8071</p>
                </div>
                <Phone className="w-8 h-8 group-hover:rotate-12 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="relative bg-[#050505] border-t border-white/5 py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#050505]/95 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=1920" 
          alt="Footer Background"
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent flex items-center justify-center rounded-xl rotate-45">
              <Scissors className="-rotate-45 text-black w-4 h-4" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tighter">BARBA STUDIO</span>
          </div>
          
          <div className="flex gap-8">
            <a href="https://www.instagram.com/barbastudioec?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-accent transition-colors"><Instagram /></a>
            <a href="https://www.facebook.com/share/1CFVaRDt4i/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-accent transition-colors"><Facebook /></a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-8 border-t border-white/5">
          <p className="text-[10px] uppercase tracking-widest text-white/20">
            © 2026 BARBA STUDIO QUITO. TODOS LOS DERECHOS RESERVADOS.
          </p>
          <div className="flex gap-6 text-[10px] uppercase tracking-widest text-white/20">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Créditos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-black text-white selection:bg-accent selection:text-black">
      <Navbar onNavigate={scrollToSection} />
      
      <main>
        <Hero onBooking={() => scrollToSection('booking')} />
        <Services />
        <Gallery />
        <About />
        <Booking />
      </main>

      <Footer />

      {/* Floating Action Button for Mobile */}
      <motion.a
        href="tel:+59322248071"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="fixed bottom-6 right-6 z-40 md:hidden w-14 h-14 bg-accent rounded-full flex items-center justify-center shadow-xl border-2 border-black"
      >
        <Phone className="text-black w-7 h-7" />
      </motion.a>
    </div>
  );
}
