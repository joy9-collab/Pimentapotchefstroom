import { useEffect, useRef, useState } from "react";
import heroBanner from "@/assets/banner.jpg";
import logoImg from "@/assets/logo.jpg";
import chickenImg from "@/assets/chicken.png";
import g1 from "@/assets/food-1.jpg";
import g2 from "@/assets/food-2.jpg";
import g3 from "@/assets/food-3.jpg";
import g4 from "@/assets/food-4.jpg";
import g5 from "@/assets/food-5.jpg";
import g6 from "@/assets/food-6.jpg";
import g7 from "@/assets/food-7.jpg";
import g8 from "@/assets/food-8.jpg";
import { menuTabs, type MenuItem, type MenuTab } from "@/lib/menu-data";

/* ============ Helpers ============ */

function useFadeIn() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in-section");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ============ Logo Stamp ============ */

function LogoStamp({ size = 72 }: { size?: number }) {
  return (
    <img
      src={logoImg}
      alt="Pimenta Potchefstroom"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="rounded-full object-cover"
    />
  );
}

/* ============ Chicken Mark ============ */

function ChickenMark({ size = 56, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src={chickenImg}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`mx-auto mb-3 object-contain ${className}`}
    />
  );
}

/* ============ Chicken Divider ============ */

function ChickenDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-8">
      <span className="h-px w-16 bg-gold" />
      <svg viewBox="0 0 60 60" width="36" height="36" className="text-crimson">
        <g fill="currentColor">
          <path d="M 15,30 Q 12,15 25,12 Q 32,8 40,14 Q 50,18 50,30 Q 52,40 46,46 Q 40,52 28,50 Q 14,48 12,38 Q 10,32 15,30 Z" />
          <path d="M 40,8 Q 46,2 50,8 Q 52,12 46,12 Z" />
          <circle cx="44" cy="14" r="1.5" fill="var(--cream)" />
        </g>
      </svg>
      <span className="h-px w-16 bg-gold" />
    </div>
  );
}

/* ============ Navbar ============ */

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Home", href: "#home" },
    { label: "Our Story", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-navy text-cream shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 bg-red-900">
        <a href="#home" className="flex items-center gap-3 text-cream">
          <LogoStamp size={48} />
          <div className="hidden sm:block">
            <div className="font-display text-xl font-black tracking-[0.3em]">PIMENTA</div>
            <div className="font-script text-sm text-gold leading-none">Potchefstroom</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-sm uppercase tracking-widest text-cream hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-cream"
          aria-label="Toggle menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-cream/20 bg-navy px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display text-sm uppercase tracking-widest text-cream hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ============ Hero ============ */

function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] overflow-hidden">
      <img
        src={heroBanner}
        alt="Pimenta — Hand Crafted Portuguese Cuisine"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ backgroundColor: "rgba(26,39,68,0.65)" }} />
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-center px-6 py-32 text-center min-h-[90vh]">
        <div className="text-cream mb-8">
          <LogoStamp size={120} />
        </div>
        <ChickenMark size={72} />
        <p className="font-script text-3xl md:text-4xl text-gold mb-3">authentic portuguese</p>
        <h1 className="font-display text-5xl md:text-7xl font-black text-cream leading-tight tracking-wide">
          Hand Crafted<br />Portuguese Cuisine
        </h1>
        <p className="mt-6 font-body text-lg md:text-xl text-cream/90 font-light max-w-2xl">
          Potchefstroom's home of authentic flame-grilled flavour, family recipes, and warm hospitality.
        </p>
      </div>
    </section>
  );
}

/* ============ About ============ */

function About() {
  return (
    <section id="about" className="fade-in-section bg-offwhite py-24">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <ChickenMark size={56} className="!mx-0" />
          <p className="font-display text-xs uppercase tracking-[0.4em] text-navy mb-2">A história</p>
          <p className="font-script text-5xl text-crimson mb-4">our story</p>
          <h2 className="font-display text-4xl font-black text-navy mb-6">Our Story</h2>
          <div className="space-y-4 font-body text-charcoal leading-relaxed">
            <p>
              Pimenta began in 2021 with a simple yet heartfelt idea: to bring the essence of Portugal to our community through hand crafted cuisine and a welcoming atmosphere.
            </p>
            <p>
              Our family, with deep Portuguese roots, wanted to create a destination where everyone could experience the warmth and richness of our homeland's culinary traditions. Each dish is prepared with the freshest ingredients, using recipes passed down through generations, ensuring every bite is authentically Portuguese.
            </p>
            <p>
              From the moment you walk through our doors, we strive to make you feel at home. The cozy ambiance, filled with the aromas of our kitchen, is designed to transport you straight to the heart of Portugal.
            </p>
            <p className="font-display italic text-navy">
              Welcome to our family's table, where every meal is a celebration of heritage and love.
            </p>
          </div>
        </div>
        <AzulejoPanel />
      </div>
      <ChickenDivider />
    </section>
  );
}

function AzulejoPanel() {
  const tile = (
    <svg viewBox="0 0 60 60" className="h-full w-full">
      <rect width="60" height="60" fill="#FAF7F2" />
      <g stroke="#1a2744" strokeWidth="1.2" fill="none">
        <path d="M0,30 L30,0 L60,30 L30,60 Z" />
        <circle cx="30" cy="30" r="10" />
        <circle cx="30" cy="30" r="4" fill="#C0392B" stroke="none" />
        <path d="M0,0 L10,10 M60,0 L50,10 M0,60 L10,50 M60,60 L50,50" />
      </g>
      <g fill="#C8962A">
        <circle cx="0" cy="0" r="3" />
        <circle cx="60" cy="0" r="3" />
        <circle cx="0" cy="60" r="3" />
        <circle cx="60" cy="60" r="3" />
      </g>
    </svg>
  );
  return (
    <div className="relative aspect-square rounded-lg overflow-hidden border-4 border-gold shadow-2xl bg-cream">
      <div className="grid grid-cols-5 grid-rows-5 h-full w-full">
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i}>{tile}</div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-navy/90 text-cream px-8 py-6 rounded text-center backdrop-blur-sm bg-red-900">
          <p className="font-script text-3xl text-gold">tradição</p>
          <p className="font-display text-sm uppercase tracking-[0.3em] mt-1">Tradition · Family · Flame</p>
        </div>
      </div>
    </div>
  );
}

/* ============ Menu ============ */

function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <div className="border-b border-gold/40 py-4">
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <h4 className="font-display font-bold uppercase text-charcoal tracking-wide text-base md:text-lg">
          {item.veg && <span className="text-crimson mr-2">●</span>}
          {item.pt}
          {item.en && (
            <>
              <span className="text-charcoal/40 mx-2 font-normal">/</span>
              <span className="text-crimson">{item.en}</span>
            </>
          )}
        </h4>
        <span className="font-display font-bold text-navy whitespace-nowrap">{item.price}</span>
      </div>
      {item.desc && (
        <p className="font-body text-sm text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
      )}
    </div>
  );
}

function MenuTabContent({ tab }: { tab: MenuTab }) {
  if (tab.isLunch) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-crimson text-cream text-center py-6 px-8 rounded-t-lg shadow-lg">
          <p className="font-script text-3xl text-gold">{tab.scriptName}</p>
          <h3 className="font-display text-2xl md:text-3xl font-black tracking-[0.2em] uppercase">{tab.portugueseName}</h3>
        </div>
        <div className="bg-cream px-8 py-6 text-center border-x border-gold">
          <p className="font-display text-charcoal text-sm uppercase tracking-widest">{tab.hours}</p>
          <div className="inline-block mt-3 bg-gold text-navy px-6 py-2 rounded font-display text-xl font-black">
            {tab.price}
          </div>
        </div>
        <div className="bg-offwhite px-8 py-8 border border-gold rounded-b-lg">
          {tab.lunchItems?.map((item, i) => (
            <div key={i} className="text-center py-3 border-b border-gold/30 last:border-0">
              <h4 className="font-display font-bold uppercase text-navy tracking-wide">{item.name}</h4>
              {item.desc && <p className="font-body text-sm text-muted-foreground mt-1">{item.desc}</p>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <p className="font-display text-xs md:text-sm uppercase tracking-[0.4em] text-navy">{tab.portugueseName}</p>
        <p className="font-script text-5xl md:text-6xl text-crimson leading-tight">{tab.scriptName}</p>
        {tab.note && <p className="font-body text-sm italic text-muted-foreground mt-2">{tab.note}</p>}
      </div>

      {tab.items && (
        <div>
          {tab.items.map((item, i) => (
            <MenuItemRow key={i} item={item} />
          ))}
        </div>
      )}

      {tab.subSections?.map((sub, idx) => (
        <div key={idx} className={idx > 0 ? "mt-12" : ""}>
          <div className="text-center mb-4">
            <p className="font-script text-4xl text-navy">{sub.scriptName}</p>
          </div>
          <div className="azulejo-divider mb-4" />
          {sub.items.map((item, i) => (
            <MenuItemRow key={i} item={item} />
          ))}
        </div>
      ))}

      {tab.sections?.map((sec, idx) => (
        <div key={idx} className={idx > 0 ? "mt-12" : ""}>
          <div className="text-center mb-4">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-navy">{sec.portugueseName}</p>
            <p className="font-script text-4xl text-crimson">{sec.scriptName}</p>
          </div>
          <div className="azulejo-divider mb-4" />
          {sec.items.map((item, i) => (
            <MenuItemRow key={i} item={item} />
          ))}
        </div>
      ))}
    </div>
  );
}

function Menu() {
  const [active, setActive] = useState(menuTabs[0].id);
  const activeTab = menuTabs.find((t) => t.id === active)!;
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="menu" className="fade-in-section bg-offwhite py-24">
      <div className="text-center mb-12 px-6">
        <ChickenMark size={56} />
        <p className="font-display text-xs uppercase tracking-[0.4em] text-navy">PRATO PRINCIPAL</p>
        <p className="font-script text-6xl md:text-7xl text-crimson mt-2">Our Menu</p>
        <p className="font-body text-muted-foreground mt-4 max-w-xl mx-auto">
          A taste of Portugal — flame-grilled, slow-simmered, and made with love.
        </p>
      </div>

      <div className="azulejo-divider mb-8" />

      <div className="max-w-6xl mx-auto px-6 mb-12">
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto pb-3 justify-start md:justify-center scrollbar-thin"
        >
          {menuTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`whitespace-nowrap px-5 py-2.5 font-display text-xs uppercase tracking-widest rounded-full border-2 transition-all ${
                active === tab.id
                  ? "bg-navy text-cream border-navy shadow-md"
                  : "bg-cream text-navy border-gold/60 hover:bg-gold/20"
              }`}
            >
              {tab.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6">
        <MenuTabContent tab={activeTab} />
      </div>
    </section>
  );
}

/* ============ Gallery ============ */

function Gallery() {
  const imgs = [g1, g2, g3, g4, g5, g6, g7, g8];
  return (
    <section id="gallery" className="fade-in-section bg-navy py-24 is-visible bg-red-900">
      <div className="text-center mb-12 px-6">
        <ChickenMark size={56} />
        <p className="font-display text-xs uppercase tracking-[0.4em] text-cream/80">FROM OUR KITCHEN</p>
        <p className="font-script text-6xl text-gold mt-2">From Our Kitchen</p>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 z-10 bg-gradient-to-r from-navy to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 z-10 bg-gradient-to-l from-navy to-transparent" />
        <div className="marquee-track gap-4 py-2">
          {[...imgs, ...imgs].map((src, i) => (
            <div
              key={i}
              className="group relative h-64 md:h-80 w-64 md:w-80 flex-shrink-0 overflow-hidden rounded-lg border-2 border-transparent hover:border-gold transition-all duration-300"
            >
              <img
                src={src}
                alt={`Pimenta dish ${(i % imgs.length) + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Reviews ============ */

function Reviews() {
  const reviews = [
    {
      name: "Sarah M.",
      text: "Authentic Portuguese flavours that took us straight to Lisbon. The peri-peri chicken is unmatched — every bite full of soul.",
    },
    {
      name: "James K.",
      text: "Best garlic prawns in Potchefstroom. Warm service, beautiful food, and a vibe that makes you want to stay all night.",
    },
    {
      name: "Lerato P.",
      text: "Trinchado, espetada, pastel de nata — every dish was perfect. A family-run gem that treats every guest like family.",
    },
  ];
  return (
    <section className="fade-in-section py-24" style={{ backgroundColor: "var(--cream)" }}>
      <div className="text-center mb-12 px-6">
        <ChickenMark size={56} />
        <p className="font-display text-xs uppercase tracking-[0.4em] text-navy">TESTEMUNHOS</p>
        <p className="font-script text-6xl text-crimson mt-2">What Our Guests Say</p>
      </div>
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <div key={i} className="bg-offwhite border border-gold rounded-lg p-6 shadow-md flex flex-col">
            <div className="flex gap-1 text-gold mb-3 text-xl">{"★★★★★"}</div>
            <p className="font-body text-charcoal leading-relaxed flex-1">"{r.text}"</p>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gold/30">
              <span className="font-display font-bold text-navy">{r.name}</span>
              <span className="font-display text-xs text-muted-foreground uppercase tracking-wider">Google</span>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <a
          href="https://www.google.com/search?q=Pimenta+Potchefstroom"
          target="_blank"
          rel="noopener noreferrer"
          className="font-display text-sm uppercase tracking-widest text-gold underline underline-offset-4 hover:text-crimson"
        >
          See All Reviews on Google →
        </a>
      </div>
    </section>
  );
}

/* ============ Contact ============ */

function Contact() {
  return (
    <section id="contact" className="fade-in-section bg-offwhite py-24">
      <div className="text-center mb-12 px-6">
        <ChickenMark size={56} />
        <p className="font-display text-xs uppercase tracking-[0.4em] text-navy">ENCONTRE-NOS</p>
        <p className="font-script text-6xl text-crimson mt-2">Find Us</p>
      </div>
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <span className="text-2xl">📍</span>
            <div>
              <p className="font-display font-bold uppercase tracking-wider text-navy text-sm">Address</p>
              <p className="font-body text-charcoal mt-1">69 Dr James Moroka Ave, Potchefstroom, 2531</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-2xl">📞</span>
            <div>
              <p className="font-display font-bold uppercase tracking-wider text-navy text-sm">Phone</p>
              <a href="tel:0750269451" className="font-body text-crimson font-bold mt-1 inline-block hover:text-navy">
                075 026 9451
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-2xl">🕐</span>
            <div>
              <p className="font-display font-bold uppercase tracking-wider text-navy text-sm">Hours</p>
              <p className="font-body text-charcoal mt-1">Mon–Sat: 12:00 – 22:00</p>
              <p className="font-body text-xs text-muted-foreground italic">Please confirm with restaurant</p>
            </div>
          </div>
          <div className="pt-4 border-t border-gold/40">
            <p className="font-script text-3xl text-crimson">obrigado</p>
            <p className="font-body text-sm text-muted-foreground">Thank you — we look forward to welcoming you.</p>
          </div>
        </div>
        <div className="rounded-lg overflow-hidden border-2 border-gold shadow-xl aspect-[4/3]">
          <iframe
            title="Pimenta location"
            src="https://www.google.com/maps?q=69+Dr+James+Moroka+Ave,+Potchefstroom,+2531&output=embed"
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

/* ============ Footer ============ */

function Footer() {
  return (
    <footer className="bg-navy text-cream py-12 bg-red-900">
      <div className="mx-auto max-w-4xl px-6 text-center flex flex-col items-center gap-4">
        <div className="text-cream">
          <LogoStamp size={80} />
        </div>
        <p className="font-script text-2xl text-gold">hand crafted with love</p>
        <p className="font-body font-light text-cream/90">
          Hand Crafted Portuguese Cuisine · Potchefstroom
        </p>
        <div className="flex gap-5 mt-2">
          <a href="#" aria-label="Facebook" className="text-cream hover:text-gold transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
            </svg>
          </a>
          <a href="#" aria-label="Instagram" className="text-cream hover:text-gold transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
          </a>
        </div>
        <p className="font-body text-xs text-cream/60 mt-4">© 2025 Pimenta. All rights reserved.</p>
      </div>
    </footer>
  );
}

/* ============ App ============ */

export default function App() {
  useFadeIn();
  return (
    <div className="min-h-screen bg-offwhite text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
