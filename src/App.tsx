import { useState } from 'react';
import {
  Atom,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  ExternalLink,
  Eye,
  Globe,
  Layers,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageSquare,
  MonitorSmartphone,
  Palette,
  Phone,
  Rocket,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Store,
  Wind,
  Zap,
} from 'lucide-react';
import {
  ADVANTAGES,
  FAQ_ITEMS,
  NAV_ITEMS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PRICING_PLANS,
  PROCESS_STEPS,
  SERVICES,
  TECH_STACK,
  TESTIMONIALS,
  WHATSAPP_BASE_URL,
  type AdvantageItem,
  type PortfolioCategory,
  type PortfolioProject,
  type ProcessStep,
  type ServiceItem,
} from './data/content';
import { Navbar } from './components/Navbar';
import { PortfolioPreview } from './components/PortfolioPreview';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ConsultationModal } from './components/ConsultationModal';

function renderServiceIcon(icon: ServiceItem['icon']) {
  const cls = 'h-5 w-5 text-[#142634]';
  switch (icon) {
    case 'building':
      return <Building2 className={cls} />;
    case 'megaphone':
      return <Megaphone className={cls} />;
    case 'store':
      return <Store className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
  }
}

function renderAdvantageIcon(icon: AdvantageItem['icon']) {
  const cls = 'h-4 w-4 text-[#142634]';
  switch (icon) {
    case 'palette':
      return <Palette className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'sliders':
      return <SlidersHorizontal className={cls} />;
  }
}

function renderProcessIcon(icon: ProcessStep['icon']) {
  const cls = 'h-4 w-4 text-[#6B7680]';
  switch (icon) {
    case 'message':
      return <MessageSquare className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
    case 'check':
      return <Eye className={cls} />;
    case 'rocket':
      return <Rocket className={cls} />;
  }
}

function renderTechIcon(name: string) {
  const cls = 'h-4 w-4 text-[#3A4650]';
  switch (name) {
    case 'React':
      return <Atom className={cls} />;
    case 'Laravel':
      return <Server className={cls} />;
    case 'Next.js':
      return <Code2 className={cls} />;
    case 'Tailwind CSS':
      return <Wind className={cls} />;
    default:
      return <Globe className={cls} />;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('Semua');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [consultPreset, setConsultPreset] = useState<string | undefined>(undefined);

  const filteredProjects =
    activeCategory === 'Semua'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  const handleOpenConsult = (presetPackage?: string) => {
    setConsultPreset(presetPackage);
    setConsultModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#142634]">
      {/* Sticky Navbar */}
      <Navbar onOpenConsult={handleOpenConsult} />

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD7C8] bg-[#ECE6DA] px-3.5 py-1.5 text-xs font-semibold text-[#3A4650]">
                <Sparkles className="h-3.5 w-3.5 text-[#142634]" />
                <span>Dipercaya 180+ Bisnis &amp; UMKM Indonesia</span>
              </div>

              <h1 className="mt-5 text-[32px] font-extrabold leading-[1.14] tracking-tight text-[#142634] sm:text-4xl lg:text-[44px]">
                Bantu Bisnis Anda Tampil Profesional &amp; Banjir Pelanggan Lewat Website
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#3A4650] sm:text-base">
                Nexora Web merancang website cepat, responsif, dan terstruktur untuk mengubah
                pengunjung menjadi calon pembeli yang siap menghubungi bisnis Anda.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => handleOpenConsult()}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#142634] px-5 py-3 text-sm font-semibold text-[#FBF9F5] shadow-xs transition-all hover:bg-[#1E364A] active:scale-[0.98] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Konsultasi via WhatsApp
                </button>
                <a
                  href="#portofolio"
                  className="inline-flex items-center justify-center rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] px-5 py-3 text-sm font-semibold text-[#142634] transition-colors hover:bg-[#EDE8DE]"
                >
                  Lihat Portofolio
                </a>
              </div>
            </div>

            {/* Right Mockup Frame (Visible on both Mobile & Desktop) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E5DFD5] bg-[#FBF9F5] p-3 shadow-sm sm:p-4">
                <div className="overflow-hidden rounded-xl border border-[#E5DFD5] bg-[#EAE3D7]">
                  <img
                    src="/images/hero-mockup.jpg"
                    alt="Mockup website bisnis responsif Nexora Web di laptop dan smartphone"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#3A4650]">
                    <MonitorSmartphone className="h-4 w-4 shrink-0 text-[#142634]" />
                    <span>Tampilan Desktop &amp; Mobile Responsif</span>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#E5DFD5] bg-[#F3ECE0] px-2.5 py-1 text-[11px] font-bold text-[#142634]">
                    98/100 Speed Score
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Bar */}
        <section
          aria-label="Teknologi yang digunakan"
          className="border-y border-[#E5DFD5] bg-[#FBF9F5]/80 py-5"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
            <p className="text-xs font-medium text-[#6B7680]">
              Dibangun dengan teknologi web teruji:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 sm:gap-x-8">
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#142634] sm:text-sm"
                >
                  {renderTechIcon(tech.name)}
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Layanan Section */}
        <section id="layanan" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#142634] sm:text-3xl">
              Layanan Pembuatan Website Sesuai Kebutuhan Bisnis
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3A4650] sm:text-base">
              Setiap solusi dirancang dari nol agar sesuai dengan karakter merek dan tujuan
              penjualan Anda.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col rounded-2xl border border-[#E5DFD5] bg-[#FBF9F5] p-5 transition-all hover:-translate-y-0.5 hover:border-[#D3C9BA] hover:shadow-sm sm:p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E1D5] bg-[#F3EDE3]">
                  {renderServiceIcon(service.icon)}
                </div>
                <h3 className="mt-4 text-base font-bold text-[#142634]">{service.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#3A4650] sm:text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Portofolio Proyek Pilihan */}
        <section
          id="portofolio"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-lg">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#142634] sm:text-3xl">
                Portofolio Proyek Pilihan
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3A4650] sm:text-base">
                Lihat hasil karya nyata kami untuk berbagai sektor industri di Indonesia.
              </p>
            </div>

            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter kategori portofolio"
              className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#E5DFD5] bg-[#FBF9F5] p-1.5 sm:inline-flex sm:flex-wrap"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#142634] text-[#FBF9F5] shadow-xs'
                        : 'text-[#3A4650] hover:bg-[#F3EDE3] hover:text-[#142634]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DFD5] bg-[#FBF9F5] transition-all hover:border-[#D3C9BA] hover:shadow-md"
              >
                {/* Preview Box (Always visible on mobile & desktop) */}
                <div className="border-b border-[#E5DFD5]">
                  <PortfolioPreview project={project} />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div>
                    <span className="inline-flex rounded-full border border-[#E5DFD5] bg-[#F3EDE3] px-2.5 py-1 text-[11px] font-semibold text-[#3A4650]">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#142634]">{project.title}</h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#3A4650] sm:text-sm">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E5DFD5] bg-white px-4 py-2.5 text-xs font-semibold text-[#142634] transition-colors hover:bg-[#142634] hover:text-[#FBF9F5] sm:flex-initial cursor-pointer"
                    >
                      <span>Detail Proyek</span>
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#142634] px-4 py-2.5 text-xs font-semibold text-[#FBF9F5] transition-colors hover:bg-[#1E364A] sm:flex-initial sm:bg-transparent sm:px-3 sm:py-2 sm:text-[#3A4650] sm:hover:bg-[#F3EDE3] sm:hover:text-[#142634]"
                    >
                      <span>Live Preview</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Mengapa Memilih Nexora Web? */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#142634] sm:text-3xl">
              Mengapa Memilih Nexora Web?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3A4650] sm:text-base">
              Kami memastikan website Anda bukan sekadar pajangan, melainkan aset digital yang
              bekerja nyata untuk bisnis.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {ADVANTAGES.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E5DFD5] bg-[#F5EDE2] p-5 sm:p-6"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DFD5] bg-[#FBF9F5]">
                  {renderAdvantageIcon(item.icon)}
                </div>
                <h3 className="mt-4 text-sm font-bold text-[#142634] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3A4650] sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Paket Harga Transparan */}
        <section
          id="paket-harga"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-left sm:text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#142634] sm:text-3xl">
              Paket Harga Transparan
              <span className="hidden sm:inline">
                <br />
                Tanpa Biaya Tersembunyi
              </span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3A4650] sm:text-base">
              Pilih paket yang paling sesuai dengan skala dan target bisnis Anda saat ini.
            </p>
          </div>

          <div className="mt-8 grid items-stretch gap-5 lg:mt-10 lg:grid-cols-3 lg:gap-6">
            {PRICING_PLANS.map((plan) => {
              const isFeatured = Boolean(plan.featured);
              return (
                <div
                  key={plan.id}
                  className={`flex flex-col rounded-2xl border p-6 sm:p-7 transition-all ${
                    isFeatured
                      ? 'border-[#142634] bg-[#142634] text-[#FBF9F5] shadow-xl lg:-my-2'
                      : 'border-[#E5DFD5] bg-[#FBF9F5] text-[#142634]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className={`text-xl font-extrabold ${
                        isFeatured ? 'text-[#FBF9F5]' : 'text-[#142634]'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="shrink-0 rounded-full bg-[#DFD3C3] px-3 py-1 text-[11px] font-bold text-[#142634]">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isFeatured ? 'text-[#C8D3DC]' : 'text-[#3A4650]'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-6">
                    <div
                      className={`text-2xl font-extrabold tracking-tight sm:text-[28px] ${
                        isFeatured ? 'text-white' : 'text-[#142634]'
                      }`}
                    >
                      {plan.price}
                    </div>
                    <div
                      className={`mt-1 text-xs ${
                        isFeatured ? 'text-[#A9B7C4]' : 'text-[#6B7680]'
                      }`}
                    >
                      {plan.priceNote}
                    </div>
                  </div>

                  <div
                    className={`my-6 h-px w-full ${
                      isFeatured ? 'bg-white/15' : 'bg-[#E5DFD5]'
                    }`}
                  />

                  <ul className="flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-[#DFD3C3]' : 'text-[#1E6B43]'
                          }`}
                        />
                        <span className={isFeatured ? 'text-[#E7EDF2]' : 'text-[#3A4650]'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() =>
                      handleOpenConsult(
                        plan.id === 'starter'
                          ? 'Paket Starter (Rp 1.500.000)'
                          : plan.id === 'business'
                          ? 'Paket Business (Rp 3.500.000)'
                          : 'Paket Custom / E-Commerce (Mulai Rp 6.500.000)'
                      )
                    }
                    className={`mt-7 inline-flex w-full items-center justify-center rounded-lg px-4 py-3 text-sm font-bold transition-all active:scale-[0.99] cursor-pointer ${
                      isFeatured
                        ? 'bg-[#DFD3C3] text-[#142634] hover:bg-[#EAE0D2]'
                        : 'border border-[#E5DFD5] bg-white text-[#142634] hover:bg-[#142634] hover:text-[#FBF9F5]'
                    }`}
                  >
                    Pilih Paket
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Alur Kerja 4 Langkah */}
        <section
          id="proses-kerja"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#142634] sm:text-3xl">
              Alur Kerja Jelas dari Awal Hingga Go Live
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3A4650] sm:text-base">
              Proses terstruktur yang memudahkan Anda memantau setiap tahapan tanpa ribet.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#E5DFD5] bg-[#FBF9F5] p-5 sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#142634] text-xs font-bold text-[#FBF9F5]">
                    {step.number}
                  </span>
                  {renderProcessIcon(step.icon)}
                </div>
                <h3 className="mt-4 text-sm font-bold text-[#142634] sm:text-base">
                  {step.number}. {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3A4650] sm:text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Apa Kata Klien Kami */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#142634] sm:text-3xl">
              Apa Kata Klien Kami
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3A4650] sm:text-base">
              Cerita nyata dari pemilik bisnis yang telah mempercayakan kehadiran digitalnya kepada
              Nexora Web.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-5">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-[#FBF9F5] p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center gap-1" aria-label={`Rating ${item.rating} dari 5`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-500 text-amber-500"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#3A4650] sm:text-sm">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-[#ECE6DA] pt-4">
                  <div className="text-sm font-bold text-[#142634]">{item.author}</div>
                  <div className="text-xs text-[#6B7680]">{item.role}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section
          id="faq"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#142634] sm:text-3xl">
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3A4650]">
                Jawaban singkat seputar estimasi waktu, kepemilikan domain, dan layanan dukungan
                pasca-peluncuran.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-xl border border-[#E5DFD5] bg-[#FBF9F5]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#142634] transition-colors hover:bg-[#F5EFE5] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#3A4650] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#ECE6DA] px-5 py-4 text-xs leading-relaxed text-[#3A4650] sm:text-sm">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing CTA Banner */}
        <section className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#142634] p-7 text-[#FBF9F5] shadow-lg sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                Siap Membawa Bisnis Anda Naik Kelas dengan Website Profesional?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C8D3DC]">
                Konsultasikan ide dan kebutuhan website Anda sekarang bersama tim Nexora Web.
                Gratis estimasi biaya dan rekomendasi struktur halaman.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenConsult()}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#DFD3C3] px-6 py-3.5 text-sm font-bold text-[#142634] shadow-xs transition-all hover:bg-[#ECE2D4] active:scale-[0.98] sm:w-auto cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi via WhatsApp
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5DFD5] bg-[#FBF9F5]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <a href="#" className="inline-flex items-center gap-2.5">
                <img
                  src="/images/logo.png"
                  alt="Logo Nexora Web"
                  className="h-8 w-auto object-contain sm:h-9 rounded-md"
                />
                <span className="text-lg font-bold tracking-tight text-[#142634]">
                  Nexora Web
                </span>
              </a>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#3A4650] sm:text-sm">
                Agensi pembuatan website profesional yang membantu UMKM dan perusahaan Indonesia
                membangun kepercayaan serta meningkatkan konversi pelanggan.
              </p>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#142634]">
                Navigasi
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-xs font-medium text-[#3A4650] transition-colors hover:text-[#142634] sm:text-sm"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#142634]">
                Detail Kontak
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#3A4650] sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#142634]" />
                  <span>Jakarta, DKI Jakarta</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#142634]" />
                  <a
                    href="mailto:halo@nexoraweb.id"
                    className="transition-colors hover:text-[#142634] hover:underline"
                  >
                    nexoraweb213@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#142634]" />
                  <a
                    href={WHATSAPP_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#142634] hover:underline"
                  >
                    +62 851-8310-3489
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#142634]" />
                  <span>Senin – Minggu , 09.00 – 21.00 WIB</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E5DFD5] pt-6 text-xs text-[#6B7680] sm:flex-row sm:items-center">
            <p>&copy; 2026 Nexora Web. Seluruh hak cipta dilindungi.</p>
            <p>Dirancang dengan fokus pada konversi dan kenyamanan pengguna.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_BASE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp Nexora Web"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#1E6B43] px-4 py-3 text-xs font-semibold text-white shadow-lg transition-all hover:bg-[#175535] hover:shadow-xl active:scale-95 sm:right-6 sm:bottom-6 sm:px-5 sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 fill-white/15" />
        <span>Chat WhatsApp</span>
      </a>

      {/* Interactive Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ConsultationModal
        isOpen={consultModalOpen}
        presetPackage={consultPreset}
        onClose={() => setConsultModalOpen(false)}
      />
    </div>
  );
}
