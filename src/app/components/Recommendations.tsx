import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import Topbar from './Topbar';
import type { Screen } from '../App';
import { getGradeData, type GradeData } from '../utils/gradeData';

interface RecommendationsProps {
  domain: string;
  onNavigate: (screen: Screen, domain?: string) => void;
  scanData: GradeData | null;
}

interface Recommendation {
  priority: 'kritis' | 'sedang' | 'rendah';
  title: string;
  owasp: string;
  explanation: string;
  code?: string;
}

export default function Recommendations({ domain, onNavigate, scanData }: RecommendationsProps) {
  const displayDomain = domain || 'diskominfo.surabaya.go.id';
  const gradeData = scanData || getGradeData(displayDomain);
  const recommendations = gradeData.recommendations;

  return (
    <div className="min-h-screen pb-20" style={{ backgroundColor: '#0A0A0A' }}>
      <Topbar onNavigate={onNavigate} />

      <div className="max-w-[760px] mx-auto px-20 py-12">
        <div style={{ fontSize: '12px', color: '#555552', marginBottom: '20px' }}>
          Hasil scan / Rekomendasi
        </div>

        <h2 style={{ color: '#F0F0EE', marginBottom: '6px' }}>
          Rekomendasi perbaikan keamanan
        </h2>
        <p style={{ fontSize: '14px', color: '#888884', marginBottom: '28px' }}>
          {recommendations.length} tindakan · {displayDomain} · urut prioritas
        </p>

        <div className="space-y-3">
          {recommendations.map((rec, idx) => (
            <RecommendationCard key={idx} {...rec} />
          ))}
        </div>
      </div>

      <div
        className="fixed bottom-0 left-0 right-0 px-20 py-3.5 flex items-center justify-between"
        style={{
          backgroundColor: '#0A0A0A',
          borderTop: '0.5px solid #1A1A1A'
        }}
      >
        <div style={{ fontSize: '13px', color: '#888884' }}>
          {recommendations.length} rekomendasi · estimasi perbaikan: {recommendations.length <= 1 ? '1–2' : recommendations.length === 2 ? '2–3' : recommendations.length === 3 ? '2–4' : '3–5'} jam
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onNavigate('results')}
            className="h-9 px-6 rounded-md transition-all"
            style={{
              backgroundColor: 'transparent',
              border: '0.5px solid #2A2A2A',
              color: '#888884',
              fontSize: '14px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1A1A1A';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            Kembali
          </button>
          <button
            onClick={() => onNavigate('export')}
            className="h-9 px-6 rounded-md transition-all"
            style={{
              backgroundColor: '#CC2222',
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: 500
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#E63030';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#CC2222';
            }}
          >
            Export PDF
          </button>
        </div>
      </div>
    </div>
  );
}

function RecommendationCard({ priority, title, owasp, explanation, code }: Recommendation) {
  const [copied, setCopied] = useState(false);

  const priorityConfig = {
    kritis: { bg: '#1F0808', text: '#F87171', border: '#CC2222', label: 'Kritis' },
    sedang: { bg: '#1A1500', text: '#FACC15', border: '#FACC15', label: 'Sedang' },
    rendah: { bg: '#080F1F', text: '#60A5FA', border: '#60A5FA', label: 'Rendah' }
  };

  const config = priorityConfig[priority];

  const handleCopy = () => {
    if (code) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="rounded-[10px] overflow-hidden"
      style={{
        backgroundColor: '#111111',
        border: '0.5px solid #2A2A2A',
        borderLeft: `3px solid ${config.border}`
      }}
    >
      <div
        className="px-5 py-3.5"
        style={{ borderBottom: '0.5px solid #1A1A1A' }}
      >
        <div
          className="inline-block px-2.5 py-0.5 rounded mb-1.5"
          style={{
            backgroundColor: config.bg,
            color: config.text,
            fontSize: '11px',
            fontFamily: 'var(--font-mono)'
          }}
        >
          {config.label}
        </div>
        <div style={{ fontSize: '15px', fontWeight: 500, color: '#F0F0EE', marginBottom: '6px' }}>
          {title}
        </div>
        <div
          className="inline-block px-2 py-0.5 rounded"
          style={{
            border: '0.5px solid #1A2A4A',
            color: '#60A5FA',
            fontSize: '11px'
          }}
        >
          {owasp}
        </div>
      </div>

      <div className="px-5 py-4">
        <p style={{ fontSize: '13px', color: '#888884', lineHeight: '1.7' }}>
          {explanation}
        </p>

        {code && (
          <div className="mt-3">
            <div style={{ fontSize: '11px', color: '#555552', marginBottom: '6px' }}>
              Tambahkan ke konfigurasi:
            </div>
            <div
              className="relative px-4 py-3 rounded-md"
              style={{
                backgroundColor: '#0A0A0A',
                border: '0.5px solid #1A1A1A'
              }}
            >
              <pre style={{
                fontSize: '12px',
                color: '#4ADE80',
                fontFamily: 'var(--font-mono)',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}>
                {code}
              </pre>
              <button
                onClick={handleCopy}
                className="absolute top-2 right-2 px-2 py-1 rounded flex items-center gap-1.5 transition-all"
                style={{
                  fontSize: '11px',
                  color: copied ? '#4ADE80' : '#555552',
                  backgroundColor: 'transparent'
                }}
                onMouseEnter={(e) => {
                  if (!copied) {
                    e.currentTarget.style.backgroundColor = '#1A1A1A';
                    e.currentTarget.style.color = '#F0F0EE';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!copied) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#555552';
                  }
                }}
              >
                {copied ? (
                  <>
                    <Check size={12} /> Tersalin
                  </>
                ) : (
                  <>
                    <Copy size={12} /> Salin
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
