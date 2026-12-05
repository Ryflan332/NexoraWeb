import { useEffect } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  MessageCircle,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, type PortfolioProject } from '../data/content';
import { PortfolioPreview } from './PortfolioPreview';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const waOrderUrl = buildWhatsAppUrl(
    `Halo Nexora Web, saya baru melihat portofolio "${project.title}" (${project.category}). Saya tertarik membuat website serupa untuk bisnis saya.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#142634]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5DFD5] bg-[#F5F2EB] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5DFD5] bg-[#F5F2EB]/95 px-5 py-4 backdrop-blur-md sm:px-6">
          <span className="inline-flex items-center rounded-full border border-[#DFD7C8] bg-[#ECE6DA] px-3 py-1 text-xs font-semibold text-[#3A4650]">
            {project.categoryDetail}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] text-[#142634] transition-colors hover:bg-[#EDE8DE] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3
                id="project-modal-title"
                className="text-2xl font-extrabold tracking-tight text-[#142634]"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3A4650]">
                {project.fullSummary}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] px-4 py-2.5 text-sm font-semibold text-[#142634] transition-colors hover:bg-[#EDE8DE]"
              >
                <ExternalLink className="h-4 w-4" />
                Live Preview
              </a>
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#142634] px-4 py-2.5 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#1E364A]"
              >
                <MessageCircle className="h-4 w-4" />
                Pesan Website Serupa
              </a>
            </div>
          </div>

          {/* Meta Bar */}
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#E5DFD5] bg-[#FBF9F5] p-4 sm:grid-cols-4">
            <div>
              <div className="text-[11px] font-medium text-[#6B7680]">Klien</div>
              <div className="mt-0.5 text-xs font-bold text-[#142634]">{project.client}</div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-[#6B7680]">Kategori</div>
              <div className="mt-0.5 text-xs font-bold text-[#142634]">{project.category}</div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-[#6B7680]">Waktu Pengerjaan</div>
              <div className="mt-0.5 text-xs font-bold text-[#142634]">{project.duration}</div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-[#6B7680]">Teknologi</div>
              <div className="mt-0.5 text-xs font-bold text-[#142634]">{project.techStack}</div>
            </div>
          </div>

          {/* Showcase Preview */}
          <div className="overflow-hidden rounded-xl border border-[#E5DFD5] bg-[#FBF9F5] p-2">
            <div className="overflow-hidden rounded-lg">
              <PortfolioPreview project={project} />
            </div>
          </div>

          {/* Metrics */}
          <div className="grid gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[#E5DFD5] bg-[#FBF9F5] p-4"
              >
                <div className="text-xl font-extrabold text-[#142634]">{metric.value}</div>
                <div className="mt-1 text-xs font-bold text-[#142634]">{metric.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#3A4650]">{metric.detail}</p>
              </div>
            ))}
          </div>

          {/* Challenge & Solution */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E5DFD5] bg-[#FBF9F5] p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#142634]">
                <AlertTriangle className="h-4 w-4 text-amber-700" />
                Tantangan Awal
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#3A4650]">{project.challenge}</p>
            </div>
            <div className="rounded-xl border border-[#E5DFD5] bg-[#F7F1E7] p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#142634]">
                <Lightbulb className="h-4 w-4 text-[#1E6B43]" />
                Solusi Nexora Web
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#3A4650]">{project.solution}</p>
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm font-bold text-[#142634]">Fitur Utama yang Dibangun</h4>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2 rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#142634]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E6B43]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
