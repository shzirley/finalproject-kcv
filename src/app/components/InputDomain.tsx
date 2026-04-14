import { useState } from 'react';
import { CheckCircle, AlertTriangle, Upload } from 'lucide-react';
import Topbar from './Topbar';
import StepIndicator from './StepIndicator';
import type { Screen } from '../App';

interface InputDomainProps {
  onNavigate: (screen: Screen, domain?: string) => void;
}

export default function InputDomain({ onNavigate }: InputDomainProps) {
  const [domain, setDomain] = useState('');

  const handleScan = () => {
    if (domain.trim()) {
      onNavigate('scanning', domain);
    }
  };

  const exampleDomains = [
    'diskominfo.surabaya.go.id',
    'bkd.jatimprov.go.id',
    'sipd.kemendagri.go.id',
    'kemenkeu.go.id'
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0A0A0A' }}>
      <Topbar onNavigate={onNavigate} />
      <StepIndicator activeStep={1} onNavigate={onNavigate} />

      <div className="px-20 py-12 flex gap-12 max-w-[1080px] mx-auto">
        <div className="w-[580px]">
          <div style={{
            fontSize: '11px',
            color: '#555552',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '12px'
          }}>
            DOMAIN TUNGGAL
          </div>

          <input
            type="text"
            placeholder="https://diskominfo.surabaya.go.id"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleScan()}
            className="w-full h-12 px-4 rounded-md outline-none mb-4 transition-all"
            style={{
              backgroundColor: '#111111',
              border: '0.5px solid #3D3D3D',
              color: '#F0F0EE',
              fontSize: '14px',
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
            className="w-full h-11 rounded-md transition-all mb-5"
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
            Mulai scan →
          </button>

          <div className="relative flex items-center justify-center my-5">
            <div className="absolute inset-0 flex items-center">
              <div style={{ width: '100%', borderTop: '0.5px solid #1A1A1A' }} />
            </div>
            <div style={{
              position: 'relative',
              backgroundColor: '#0A0A0A',
              padding: '0 12px',
              fontSize: '11px',
              color: '#555552'
            }}>
              atau
            </div>
          </div>

          <div
            className="h-[100px] rounded-[10px] flex flex-col items-center justify-center cursor-pointer transition-all"
            style={{
              backgroundColor: '#0D0D0D',
              border: '0.5px dashed #2A2A2A'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.border = '0.5px dashed #CC2222';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.border = '0.5px dashed #2A2A2A';
            }}
          >
            <Upload size={24} style={{ color: '#2A2A2A', marginBottom: '8px' }} />
            <div style={{ fontSize: '13px', color: '#888884' }}>Seret file .csv</div>
            <div style={{ fontSize: '11px', color: '#555552' }}>
              satu domain per baris · maks. 100 domain
            </div>
          </div>

          <div className="mt-6">
            <div style={{ fontSize: '11px', color: '#555552', marginBottom: '8px' }}>
              CONTOH DOMAIN E-GOV
            </div>
            <div className="flex flex-wrap gap-2">
              {exampleDomains.map((d) => (
                <button
                  key={d}
                  onClick={() => setDomain(`https://${d}`)}
                  className="px-2.5 py-1 rounded transition-all"
                  style={{
                    backgroundColor: '#111111',
                    border: '0.5px solid #2A2A2A',
                    color: '#888884',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.border = '0.5px solid #3D3D3D';
                    e.currentTarget.style.color = '#F0F0EE';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.border = '0.5px solid #2A2A2A';
                    e.currentTarget.style.color = '#888884';
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="w-[360px]">
          <div
            className="p-5 rounded-[10px]"
            style={{
              backgroundColor: '#111111',
              border: '0.5px solid #2A2A2A'
            }}
          >
            <div style={{ fontSize: '14px', fontWeight: 500, color: '#F0F0EE', marginBottom: '12px' }}>
              Yang akan dianalisis:
            </div>

            <div className="space-y-2.5">
              <InfoRow text="HTTP response headers (HSTS, CSP, X-Frame-Options, dll)" />
              <InfoRow text="TLS certificate dan versi protokol" />
              <InfoRow text="URL structure, entropy, lexical features" />
              <InfoRow text="Server banner dan informasi versi software" />
            </div>

            <div style={{ borderTop: '0.5px solid #1A1A1A', margin: '14px 0' }} />

            <div
              className="p-3 rounded-md flex gap-2"
              style={{
                backgroundColor: '#0D0808',
                border: '0.5px solid #5C1515'
              }}
            >
              <AlertTriangle size={14} style={{ color: '#F87171', flexShrink: 0, marginTop: '2px' }} />
              <p style={{ fontSize: '12px', color: '#F87171', lineHeight: '1.6' }}>
                Hanya HTTP GET standar. Tidak ada payload berbahaya, tidak ada autentikasi, tidak ada modifikasi server target.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ text }: { text: string }) {
  return (
    <div className="flex gap-2">
      <CheckCircle size={16} style={{ color: '#4ADE80', flexShrink: 0, marginTop: '2px' }} />
      <span style={{ fontSize: '13px', color: '#888884', lineHeight: '1.5' }}>
        {text}
      </span>
    </div>
  );
}
