import { useState } from 'react';
import { ShieldCheck, TrendingUp, ListChecks, ArrowRight } from 'lucide-react';
import Topbar from './Topbar';
import type { Screen } from '../App';

interface LandingPageProps {
  onNavigate: (screen: Screen, domain?: string) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const [domain, setDomain] = useState('');

  const handleScan = () => {
    if (domain.trim()) {
      onNavigate('scanning', domain);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0A0A0A' }}>
      <Topbar onNavigate={onNavigate} />

      <div className="px-20 py-24">
        <div className="inline-block px-4 py-1.5 mb-8 rounded-full"
          style={{
            backgroundColor: '#1F0808',
            border: '0.5px solid #5C1515',
            color: '#F87171',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)'
          }}
        >
          e-Government Indonesia
        </div>

        <div className="max-w-[580px]">
          <h1 style={{ color: '#F0F0EE', marginBottom: '12px' }}>
            Deteksi celah keamanan website pemerintah{' '}
            <span style={{
              borderBottom: '2px solid #CC2222',
              paddingBottom: '2px'
            }}>
              secara non-intrusive
            </span>
          </h1>

          <p style={{
            fontSize: '14px',
            color: '#888884',
            maxWidth: '500px',
            lineHeight: '1.65',
            marginBottom: '32px'
          }}>
            Analisis HTTP headers, URL features, dan konfigurasi TLS dari luar — tanpa menyerang, tanpa merusak sistem target.
          </p>

          <div className="flex gap-2.5 mb-2.5">
            <input
              type="text"
              placeholder="domain.go.id"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleScan()}
              className="h-11 px-4 rounded-md outline-none transition-all"
              style={{
                width: '400px',
                backgroundColor: '#111111',
                border: '0.5px solid #3D3D3D',
                color: '#F0F0EE',
                fontSize: '13px',
                fontFamily: 'var(--font-mono)'
              }}
              onFocus={(e) => {
                e.target.style.border = '0.5px solid #CC2222';
                e.target.style.boxShadow = '0 0 0 3px rgba(204, 34, 34, 0.15)';
              }}
              onBlur={(e) => {
                e.target.style.border = '0.5px solid #3D3D3D';
                e.target.style.boxShadow = 'none';
              }}
            />
            <button
              onClick={handleScan}
              className="h-11 px-7 rounded-md transition-all flex items-center gap-2"
              style={{
                backgroundColor: '#CC2222',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: 500
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#E63030';
                e.currentTarget.style.boxShadow = '0 0 12px rgba(204, 34, 34, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#CC2222';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Scan <ArrowRight size={16} />
            </button>
          </div>

          <p style={{ fontSize: '11px', color: '#555552' }}>
            Read-only · Tidak merusak · Sesuai NIST SP 800-115
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-16 max-w-[1080px]">
          <FeatureCard
            icon={<ShieldCheck size={18} />}
            iconBg="#1F0808"
            iconColor="#CC2222"
            title="Analisis HTTP Headers"
            description="HSTS, CSP, X-Frame-Options, cookie flags, server banner, TLS version, dan 10+ indikator"
          />
          <FeatureCard
            icon={<TrendingUp size={18} />}
            iconBg="#0A1F0F"
            iconColor="#4ADE80"
            title="URL Risk Scoring"
            description="Model ML transformer menilai pola URL, entropy, struktur domain. Output: skor 0–100 + level risiko."
          />
          <FeatureCard
            icon={<ListChecks size={18} />}
            iconBg="#1A1500"
            iconColor="#FACC15"
            title="Rekomendasi OWASP"
            description="Tindakan perbaikan terurut prioritas dalam Bahasa Indonesia lengkap dengan contoh konfigurasi."
          />
        </div>
      </div>

      <div
        className="fixed bottom-0 left-0 right-0 px-20 py-5 text-center"
        style={{
          borderTop: '0.5px solid #1A1A1A',
          fontSize: '11px',
          color: '#555552'
        }}
      >
        NeuralSpeculo · Final Project KCV · ITS 2026
      </div>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
}

function FeatureCard({ icon, iconBg, iconColor, title, description }: FeatureCardProps) {
  return (
    <div
      className="p-5 rounded-[10px]"
      style={{
        backgroundColor: '#111111',
        border: '0.5px solid #2A2A2A'
      }}
    >
      <div
        className="w-8 h-8 rounded-md flex items-center justify-center mb-3"
        style={{ backgroundColor: iconBg, color: iconColor }}
      >
        {icon}
      </div>
      <div style={{ fontSize: '14px', fontWeight: 500, color: '#F0F0EE', marginBottom: '6px' }}>
        {title}
      </div>
      <p style={{ fontSize: '13px', color: '#888884', lineHeight: '1.6' }}>
        {description}
      </p>
    </div>
  );
}
