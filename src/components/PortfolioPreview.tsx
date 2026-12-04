import { Calendar, Coffee, MapPin, Stethoscope } from 'lucide-react';
import type { PortfolioProject } from '../data/content';

interface PortfolioPreviewProps {
  project: PortfolioProject;
  compact?: boolean;
}

export function PortfolioPreview({ project, compact = false }: PortfolioPreviewProps) {
  void compact;

if (
  project.id === 'rolling-door-jabodetabek' ||
  project.id === 'sistem-informasi-seni-budaya' ||
  project.id === 'gado-gado-prapatan' ||
  project.id === 'mytask-sisfor'
) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE4D9]">
      <img
        src={project.image}
        alt={`Preview website ${project.title}`}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        loading="lazy"
      />
    </div>
  );
}

  if (project.id === 'kopi-nusantara-roastery') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE2D6] p-3 sm:p-4 flex items-center justify-center">
        <div className="w-full h-full rounded-lg bg-[#FBF7F0] shadow-md border border-[#DFD5C5] overflow-hidden flex flex-col">
          {/* Browser bar */}
          <div className="flex items-center justify-between bg-[#F3ECE1] px-2.5 py-1.5 border-b border-[#E5DAC8]">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D98276]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#E5C170]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#7FB086]" />
            </div>
            <div className="rounded bg-[#FBF7F0] px-3 py-0.5 text-[8px] text-[#7A6B58] border border-[#E5DAC8]">
              kopinusantara.co.id
            </div>
            <div className="w-4" />
          </div>

          {/* Nav */}
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#EFE6D8]">
            <div className="flex items-center gap-1">
              <Coffee className="h-3 w-3 text-[#5A3A22]" />
              <span className="text-[8.5px] font-bold tracking-wide text-[#3B2616]">
                KOPI NUSANTARA
              </span>
            </div>
            <div className="flex items-center gap-2 text-[6.5px] text-[#7A6B58]">
              <span>Origin</span>
              <span>Roasting</span>
              <span>Kemitraan</span>
            </div>
          </div>

          {/* Split Hero */}
          <div className="grid grid-cols-12 gap-2 px-3 pt-2.5 pb-2 items-center">
            <div className="col-span-5 h-16 sm:h-20 rounded-md bg-gradient-to-br from-[#3E2723] via-[#5D4037] to-[#2E4A2D] p-2 flex flex-col justify-end">
              <span className="text-[6.5px] text-amber-200/90 font-medium">Aceh Gayo • Kintamani</span>
              <span className="text-[7.5px] text-white font-semibold">Freshly Roasted</span>
            </div>
            <div className="col-span-7">
              <div className="text-[6.5px] uppercase tracking-wider text-[#8C6239] font-semibold">
                Specialty Grade 100% Arabica
              </div>
              <div className="text-[10px] sm:text-[11px] font-extrabold leading-tight text-[#2C1A0E] mt-0.5">
                Single Origin Indonesian Coffee, Roasted to Perfection
              </div>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="rounded bg-[#3B2616] px-2 py-0.5 text-[6.5px] font-semibold text-[#FBF7F0]">
                  Pesan Sampel
                </span>
                <span className="rounded border border-[#C8B8A2] px-2 py-0.5 text-[6.5px] text-[#5A3A22]">
                  Katalog B2B
                </span>
              </div>
            </div>
          </div>

          {/* Featured Bags */}
          <div className="px-3 pb-2 mt-auto">
            <div className="grid grid-cols-3 gap-2 border-t border-[#E8DEC9] pt-2">
              {[
                { name: 'Gayo Highland', color: 'bg-[#2E4D3B]' },
                { name: 'Toraja Sapan', color: 'bg-[#7A3528]' },
                { name: 'Bali Kintamani', color: 'bg-[#3D4E68]' },
              ].map((bag) => (
                <div
                  key={bag.name}
                  className="rounded bg-white border border-[#EAE0D0] p-1.5 flex flex-col items-center text-center"
                >
                  <div className={`h-7 w-5 rounded-sm ${bag.color} mb-1 shadow-xs`} />
                  <div className="text-[6.5px] font-bold text-[#2C1A0E] truncate w-full">
                    {bag.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Klinik Sehat Sentosa
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#D9E5EA] p-3 sm:p-4 flex items-center justify-center">
      <div className="w-full h-full rounded-lg bg-white shadow-md border border-[#C8D8DF] overflow-hidden flex flex-col">
        {/* Browser bar */}
        <div className="flex items-center justify-between bg-[#F0F5F7] px-2.5 py-1.5 border-b border-[#DCE7EC]">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E57373]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFD54F]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#81C784]" />
          </div>
          <div className="rounded bg-white px-3 py-0.5 text-[8px] text-[#5C7380] border border-[#DCE7EC]">
            kliniksehatsentosa.id
          </div>
          <div className="w-4" />
        </div>

        {/* Nav */}
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-100">
          <div className="flex items-center gap-1.5">
            <div className="h-3.5 w-3.5 rounded-full bg-[#1C6E7D] flex items-center justify-center">
              <Stethoscope className="h-2 w-2 text-white" />
            </div>
            <span className="text-[8.5px] font-bold text-[#142634]">Klinik Sehat Sentosa</span>
          </div>
          <div className="flex items-center gap-2 text-[6.5px] text-slate-500">
            <span>Poli</span>
            <span>Dokter</span>
            <span>Jadwal</span>
          </div>
          <span className="rounded-full bg-[#1C6E7D] px-2 py-0.5 text-[6.5px] font-semibold text-white">
            Booking
          </span>
        </div>

        {/* Hero */}
        <div className="mx-3 mt-2 rounded-md bg-gradient-to-r from-[#EEF6F8] to-[#DCECF0] p-2.5 flex items-center justify-between border border-[#D4E6EC]">
          <div className="max-w-[64%]">
            <div className="text-[6.5px] font-semibold text-[#1C6E7D]">
              Layanan Kesehatan Keluarga Terpadu
            </div>
            <div className="text-[10px] sm:text-[11px] font-extrabold text-[#142634] leading-tight mt-0.5">
              Kesehatan Anda Prioritas Utama Kami
            </div>
            <div className="mt-1.5 flex items-center gap-1.5">
              <span className="rounded bg-[#142634] px-2 py-0.5 text-[6.5px] font-semibold text-white">
                Reservasi Online
              </span>
              <span className="text-[6.5px] text-[#3A4650] flex items-center gap-0.5">
                <MapPin className="h-2 w-2" /> Jakarta
              </span>
            </div>
          </div>
          <div className="h-14 w-16 rounded-md bg-gradient-to-br from-[#1C6E7D] to-[#142634] flex flex-col items-center justify-center text-white p-1 text-center">
            <Calendar className="h-4 w-4 mb-0.5 text-teal-200" />
            <span className="text-[6px] font-semibold leading-tight">Buka Setiap Hari</span>
          </div>
        </div>

        {/* Doctor cards */}
        <div className="px-3 py-2 mt-auto grid grid-cols-3 gap-1.5">
          {[
            { name: 'dr. Andini, Sp.A', role: 'Poli Anak' },
            { name: 'dr. Reza, Sp.PD', role: 'Penyakit Dalam' },
            { name: 'drg. Clarissa', role: 'Poli Gigi' },
          ].map((doc) => (
            <div
              key={doc.name}
              className="rounded border border-slate-200 bg-slate-50/80 p-1.5"
            >
              <div className="text-[7px] font-bold text-[#142634] truncate">{doc.name}</div>
              <div className="text-[6px] text-[#1C6E7D] font-medium">{doc.role}</div>
              <div className="mt-1 h-1 w-10 rounded-full bg-[#1C6E7D]/30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}