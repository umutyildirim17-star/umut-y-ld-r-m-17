/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Linkedin, 
  Instagram, 
  GraduationCap, 
  Newspaper, 
  Share2, 
  ArrowRight,
  ExternalLink,
  ChevronDown,
  Sun,
  Moon,
  Languages,
  Twitter
} from "lucide-react";

type Language = "tr" | "en";
type Theme = "dark" | "light";

const translations = {
  tr: {
    nav: {
      about: "Hakkımda",
      education: "Eğitim",
      projects: "Projeler",
      contact: "İletişim",
      cta: "Bana Ulaşın"
    },
    hero: {
      badge: "Yeni Medya & İletişim Uzman Adayı",
      title1: "DİJİTAL DÜNYANIN",
      title2: "YENİ SESİ.",
      desc: "Üsküdar Üniversitesi'nde Yeni Medya ve İletişim öğrencisiyim. Geleneksel medyanın gücünü dijitalin hızıyla birleştirerek hikayeler anlatıyorum.",
      cta: "Portfolyomu İncele"
    },
    about: {
      title: "Hakkımda",
      desc: "Yeni medya ekosisteminde içerik üretimi, dijital pazarlama ve iletişim stratejileri üzerine odaklanıyorum. Üsküdar Üniversitesi'nde aldığım teorik eğitimi, pratik projelerle destekleyerek kendimi geliştiriyorum.",
      edu: "Eğitim",
      eduDesc: "Üsküdar Üniversitesi - Yeni Medya ve İletişim",
      interests: "İlgi Alanları",
      interestsDesc: "Dijital Yayıncılık, Sosyal Medya Yönetimi, Veri Gazeteciliği",
      vision: "Vizyon",
      visionDesc: "Geleceğin iletişim teknolojilerini etik ve yaratıcı bir dille kullanmak."
    },
    projects: {
      badge: "Seçili Çalışmalar",
      title: "Projelerim",
      desc: "Akademik hayatım boyunca ve bireysel olarak üzerinde çalıştığım, iletişim odaklı dijital projeler.",
      items: [
        { title: "Dijital Kampanya", category: "Pazarlama" },
        { title: "Haber Tasarımı", category: "Yayıncılık" },
        { title: "Sosyal Medya Analizi", category: "Veri" }
      ]
    },
    contact: {
      title: "İletişime Geçin",
      desc: "Yeni projeler, iş birlikleri veya sadece tanışmak için bana mesaj atabilirsiniz.",
      name: "Adınız",
      email: "E-posta",
      message: "Mesajınız",
      placeholderName: "Bekir Umut",
      placeholderMessage: "Nelerden bahsetmek istersiniz?",
      send: "Gönder"
    },
    footer: {
      rights: "Tüm hakları saklıdır."
    }
  },
  en: {
    nav: {
      about: "About",
      education: "Education",
      projects: "Projects",
      contact: "Contact",
      cta: "Contact Me"
    },
    hero: {
      badge: "New Media & Communication Specialist Candidate",
      title1: "THE NEW VOICE OF",
      title2: "THE DIGITAL WORLD.",
      desc: "I am a New Media and Communication student at Üsküdar University. I tell stories by combining the power of traditional media with the speed of digital.",
      cta: "View My Portfolio"
    },
    about: {
      title: "About Me",
      desc: "I focus on content production, digital marketing, and communication strategies in the new media ecosystem. I am developing myself by supporting the theoretical education I received at Üsküdar University with practical projects.",
      edu: "Education",
      eduDesc: "Üsküdar University - New Media and Communication",
      interests: "Interests",
      interestsDesc: "Digital Publishing, Social Media Management, Data Journalism",
      vision: "Vision",
      visionDesc: "Using future communication technologies with an ethical and creative language."
    },
    projects: {
      badge: "Selected Works",
      title: "My Projects",
      desc: "Digital communication-oriented projects I have worked on throughout my academic life and individually.",
      items: [
        { title: "Digital Campaign", category: "Marketing" },
        { title: "News Design", category: "Publishing" },
        { title: "Social Media Analysis", category: "Data" }
      ]
    },
    contact: {
      title: "Get In Touch",
      desc: "You can message me for new projects, collaborations, or just to meet.",
      name: "Your Name",
      email: "Email",
      message: "Your Message",
      placeholderName: "Bekir Umut",
      placeholderMessage: "What would you like to talk about?",
      send: "Send"
    },
    footer: {
      rights: "All rights reserved."
    }
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>("tr");
  const [theme, setTheme] = useState<Theme>("dark");

  const t = translations[lang];

  const toggleLang = () => setLang(prev => prev === "tr" ? "en" : "tr");
  const toggleTheme = () => setTheme(prev => prev === "dark" ? "light" : "dark");

  // Apply theme class to body
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      theme === "dark" ? "bg-[#0a0a0a] text-white" : "bg-[#f5f5f5] text-black"
    } font-sans selection:bg-orange-500 selection:text-white`}>
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-500 ${
        theme === "dark" ? "bg-[#0a0a0a]/80 border-white/10" : "bg-white/80 border-black/10"
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter"
          >
            BEKİR UMUT <span className="text-orange-500">YILDIRIM</span>
          </motion.div>
          
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest opacity-60">
            <a href="#about" className="hover:opacity-100 transition-opacity">{t.nav.about}</a>
            <a href="#projects" className="hover:opacity-100 transition-opacity">{t.nav.projects}</a>
            <a href="#contact" className="hover:opacity-100 transition-opacity">{t.nav.contact}</a>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${
                theme === "dark" ? "hover:bg-white/10" : "hover:bg-black/10"
              }`}
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Language Toggle */}
            <button 
              onClick={toggleLang}
              className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${
                theme === "dark" ? "bg-white/10 hover:bg-white/20" : "bg-black/10 hover:bg-black/20"
              }`}
            >
              <Languages className="w-4 h-4" />
              {lang === "tr" ? "EN" : "TR"}
            </button>

            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                theme === "dark" ? "bg-white text-black hover:bg-orange-500 hover:text-white" : "bg-black text-white hover:bg-orange-500"
              }`}
            >
              {t.nav.cta}
            </motion.a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            key={lang} // Re-animate on language change
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className={`inline-block px-4 py-1 mb-6 border rounded-full text-[10px] uppercase tracking-[0.3em] opacity-60 ${
              theme === "dark" ? "border-white/20" : "border-black/20"
            }`}>
              {t.hero.badge}
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8 leading-[0.85]">
              {t.hero.title1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-300">
                {t.hero.title2}
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl opacity-60 mb-12 leading-relaxed">
              {t.hero.desc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                className={`group flex items-center gap-3 px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-colors ${
                  theme === "dark" ? "bg-white text-black" : "bg-black text-white"
                }`}
              >
                {t.hero.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <div className="flex gap-6">
                {[
                  { Icon: Linkedin, href: "#" },
                  { Icon: Instagram, href: "#" },
                  { Icon: Twitter, href: "https://x.com/Umutrxb" },
                  { Icon: Mail, href: "mailto:bekirumutyildirim@gmail.com" }
                ].map((social, i) => (
                  <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className={`p-3 border rounded-full transition-colors ${
                    theme === "dark" ? "border-white/10 hover:bg-white/5" : "border-black/10 hover:bg-black/5"
                  }`}>
                    <social.Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-32 transition-colors duration-500 ${
        theme === "dark" ? "bg-[#0d0d0d]" : "bg-white"
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-square rounded-3xl overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/media/800/800" 
                alt="Bekir Umut Yıldırım" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <motion.div key={lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-4xl font-bold mb-8 tracking-tight">{t.about.title}</h2>
              <p className="opacity-60 text-lg leading-relaxed mb-8">
                {t.about.desc}
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: GraduationCap, title: t.about.edu, desc: t.about.eduDesc, color: "orange" },
                  { icon: Newspaper, title: t.about.interests, desc: t.about.interestsDesc, color: "blue" },
                  { icon: Share2, title: t.about.vision, desc: t.about.visionDesc, color: "purple" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-${item.color}-500/10`}>
                      <item.icon className={`w-6 h-6 text-${item.color}-500`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <p className="opacity-40">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-32 transition-colors duration-500 ${
        theme === "dark" ? "bg-[#0a0a0a]" : "bg-[#f5f5f5]"
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <motion.div key={lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <span className="text-orange-500 font-bold uppercase tracking-widest text-xs">{t.projects.badge}</span>
              <h2 className="text-5xl font-bold mt-4 tracking-tight">{t.projects.title}</h2>
            </motion.div>
            <p className="max-w-md opacity-40">
              {t.projects.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.projects.items.map((project, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={`https://picsum.photos/seed/proj${i}/600/400`} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ExternalLink className="w-8 h-8 text-white" />
                  </div>
                </div>
                <span className="opacity-40 text-xs uppercase tracking-widest">{project.category}</span>
                <h3 className="text-xl font-bold mt-2">{project.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-32 transition-colors duration-500 ${
        theme === "dark" ? "bg-[#0d0d0d]" : "bg-white"
      }`}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div key={lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-5xl font-bold mb-8 tracking-tight">{t.contact.title}</h2>
            <p className="opacity-60 text-lg mb-12">
              {t.contact.desc}
            </p>
          </motion.div>
          
          <form className="space-y-6 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-40">{t.contact.name}</label>
                <input 
                  type="text" 
                  className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors ${
                    theme === "dark" ? "bg-white/5 border-white/10" : "bg-black/5 border-black/10"
                  }`}
                  placeholder={t.contact.placeholderName}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-40">{t.contact.email}</label>
                <input 
                  type="email" 
                  className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors ${
                    theme === "dark" ? "bg-white/5 border-white/10" : "bg-black/5 border-black/10"
                  }`}
                  placeholder="bekir@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold opacity-40">{t.contact.message}</label>
              <textarea 
                rows={5}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors ${
                  theme === "dark" ? "bg-white/5 border-white/10" : "bg-black/5 border-black/10"
                }`}
                placeholder={t.contact.placeholderMessage}
              />
            </div>
            <button className="w-full bg-orange-500 text-white font-bold uppercase tracking-widest py-4 rounded-xl hover:bg-orange-600 transition-colors">
              {t.contact.send}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t transition-colors duration-500 ${
        theme === "dark" ? "bg-[#0a0a0a] border-white/10" : "bg-[#f5f5f5] border-black/10"
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="opacity-40 text-sm">
            © 2026 Bekir Umut Yıldırım. {t.footer.rights}
          </div>
          <div className="flex gap-8 opacity-40 text-sm">
            <a href="#" className="hover:opacity-100 transition-opacity">LinkedIn</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
            <a href="https://x.com/Umutrxb" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Twitter (X)</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


