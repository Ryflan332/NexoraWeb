import { useEffect, useState, type FormEvent } from 'react';
import { ExternalLink, MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_BASE_URL } from '../data/content';

interface ConsultationModalProps {
  isOpen: boolean;
  presetPackage?: string;
  onClose: () => void;
}

const PACKAGE_OPTIONS = [
  'Konsultasi Umum / Belum Yakin',
  'Paket Starter (Rp 1.500.000)',
  'Paket Business (Rp 3.500.000)',
  'Paket Custom / E-Commerce (Mulai Rp 6.500.000)',
];

export function ConsultationModal({
  isOpen,
  presetPackage,
  onClose,
}: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(PACKAGE_OPTIONS[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSelectedPackage(presetPackage || PACKAGE_OPTIONS[0]);
    }
  }, [isOpen, presetPackage]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Halo Nexora Web, saya ingin konsultasi pembuatan website.',
      name.trim() ? `• Nama: ${name.trim()}` : null,
      businessName.trim() ? `• Nama Bisnis: ${businessName.trim()}` : null,
      `• Pilihan Paket: ${selectedPackage}`,
      notes.trim() ? `• Kebutuhan: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#142634]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#E5DFD5] bg-[#FBF9F5] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-1 text-[11px] font-semibold text-[#1E6B43]">
              <MessageCircle className="h-3.5 w-3.5" />
              Respon Cepat via WhatsApp
            </span>
            <h3
              id="consult-modal-title"
              className="mt-2 text-xl font-extrabold tracking-tight text-[#142634]"
            >
              Konsultasi Gratis
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#3A4650]">
              Isi detail singkat di bawah ini agar tim kami bisa menyiapkan estimasi &amp; rekomendasi struktur website Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form konsultasi"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD5] bg-[#F5F2EB] text-[#142634] transition-colors hover:bg-[#EAE4D9] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="consult-name" className="block text-xs font-semibold text-[#142634]">
              Nama Anda
            </label>
            <input
              id="consult-name"
              type="text"
              required
              placeholder="Contoh: Hendra Wijaya"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E5DFD5] bg-white px-3.5 py-2.5 text-sm text-[#142634] placeholder:text-[#8A949E] focus:border-[#142634] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="consult-business" className="block text-xs font-semibold text-[#142634]">
              Nama Usaha / Perusahaan
            </label>
            <input
              id="consult-business"
              type="text"
              placeholder="Contoh: CV Karya Mandiri / Kedai Kopi"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E5DFD5] bg-white px-3.5 py-2.5 text-sm text-[#142634] placeholder:text-[#8A949E] focus:border-[#142634] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="consult-package" className="block text-xs font-semibold text-[#142634]">
              Paket yang Diminati
            </label>
            <select
              id="consult-package"
              value={selectedPackage}
              onChange={(e) => setSelectedPackage(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E5DFD5] bg-white px-3.5 py-2.5 text-sm text-[#142634] focus:border-[#142634] focus:outline-none"
            >
              {PACKAGE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="consult-notes" className="block text-xs font-semibold text-[#142634]">
              Gambaran Singkat Kebutuhan (Opsional)
            </label>
            <textarea
              id="consult-notes"
              rows={3}
              placeholder="Ceritakan singkat produk/jasa Anda atau fitur yang diinginkan..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1.5 w-full resize-none rounded-lg border border-[#E5DFD5] bg-white px-3.5 py-2.5 text-sm text-[#142634] placeholder:text-[#8A949E] focus:border-[#142634] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E6B43] px-4 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#175535] active:scale-[0.99] cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Lanjut ke WhatsApp
          </button>

          <div className="text-center">
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#3A4650] underline-offset-4 hover:text-[#142634] hover:underline"
            >
              Atau langsung buka chat WhatsApp tanpa isi form
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
