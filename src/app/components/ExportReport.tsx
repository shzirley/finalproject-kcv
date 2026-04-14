import { useState } from 'react';
import { File, FileText, Table, Mail, Info } from 'lucide-react';
import Topbar from './Topbar';
import type { Screen } from '../App';
import { getGradeData, gradeConfigs, type GradeData } from '../utils/gradeData';

interface ExportReportProps {
  domain: string;
  onNavigate: (screen: Screen, domain?: string) => void;
  scanData: GradeData | null;
}

interface ExportOption {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
  tag: string;
  buttonText: string;
}

export default function ExportReport({ domain, onNavigate, scanData }: ExportReportProps) {
  const displayDomain = domain || 'diskominfo.surabaya.go.id';
  const gradeData = scanData || getGradeData(displayDomain);
  const gradeConfig = gradeConfigs[gradeData.grade];

  const exportOptions: ExportOption[] = [
    {
      icon: <File size={24} />,
      iconBg: '#1F0808',
      iconColor: '#F87171',
      title: 'Laporan PDF lengkap',
      description: 'Skor, semua indikator, rekomendasi + contoh konfigurasi. Cocok untuk dokumen resmi dan lampiran surat dinas.',
      tag: 'Tim teknis + pejabat',
      buttonText: 'Unduh PDF'
    },
    {
      icon: <FileText size={24} />,
      iconBg: '#080F1F',
      iconColor: '#60A5FA',
      title: 'Ringkasan eksekutif',
      description: '1 halaman: grade, 3 temuan utama, langkah tindak lanjut. Untuk Kepala Dinas dan pejabat non-teknis.',
      tag: 'Kepala Dinas / Pejabat',
      buttonText: 'Unduh PDF'
    },
    {
      icon: <Table size={24} />,
      iconBg: '#0A1F0F',
      iconColor: '#4ADE80',
      title: 'Data CSV teknis',
      description: 'Semua nilai indikator dalam format CSV. Untuk tim teknis yang ingin memproses data lebih lanjut.',
      tag: 'Developer / Admin server',
      buttonText: 'Unduh CSV'
    },
    {
      icon: <Mail size={24} />,
      iconBg: '#1A1500',
      iconColor: '#FACC15',
      title: 'Template responsible disclosure',
      description: 'Draf surat pemberitahuan temuan ke pengelola website sesuai panduan BSSN dan kebijakan vulnerability disclosure.',
      tag: 'Manajer / CSIRT',
      buttonText: 'Unduh Template'
    }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0A0A0A' }}>
      <Topbar onNavigate={onNavigate} />

      <div className="max-w-[680px] mx-auto px-20 py-12">
        <div style={{ fontSize: '12px', color: '#555552', marginBottom: '20px' }}>
          Hasil scan / Export laporan
        </div>

        <h2 style={{ color: '#F0F0EE', marginBottom: '6px' }}>
          Export laporan keamanan
        </h2>
        <p style={{ fontSize: '14px', color: '#888884', marginBottom: '28px' }}>
          Pilih format sesuai kebutuhan instansi
        </p>

        <div
          className="px-5 py-4 rounded-[10px] mb-7"
          style={{
            backgroundColor: '#111111',
            border: '0.5px solid #2A2A2A'
          }}
        >
          <div className="grid grid-cols-2 gap-x-8 gap-y-2">
            <SummaryRow label="Domain" value={displayDomain} mono />
            <SummaryRow label="Tanggal" value="11 April 2026, 14:32 WIB" />
            <SummaryRow label="Metode" value="Non-intrusive · NIST SP 800-115" />
            <SummaryRow label="Grade" value={`${gradeData.grade} · Skor ${gradeData.score}/100`} valueColor={gradeConfig.text} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-5">
          {exportOptions.map((option, idx) => (
            <ExportCard key={idx} {...option} />
          ))}
        </div>

        <div
          className="px-4 py-3 rounded-md flex gap-2"
          style={{
            backgroundColor: '#080F1F',
            border: '0.5px solid #1A2A4A'
          }}
        >
          <Info size={14} style={{ color: '#60A5FA', flexShrink: 0, marginTop: '2px' }} />
          <p style={{ fontSize: '12px', color: '#60A5FA', lineHeight: '1.6' }}>
            Laporan tidak mengandung informasi yang dapat disalahgunakan. Dirancang sesuai prinsip responsible disclosure.
          </p>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={() => onNavigate('results')}
            className="px-6 py-2 rounded-md transition-all"
            style={{
              backgroundColor: 'transparent',
              border: '0.5px solid #2A2A2A',
              color: '#888884',
              fontSize: '13px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1A1A1A';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            ← Kembali ke hasil scan
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, mono, valueColor }: { label: string; value: string; mono?: boolean; valueColor?: string }) {
  return (
    <div>
      <div style={{ fontSize: '12px', color: '#555552', marginBottom: '4px' }}>
        {label}:
      </div>
      <div style={{
        fontSize: '13px',
        color: valueColor || '#F0F0EE',
        fontFamily: mono ? 'var(--font-mono)' : 'inherit',
        fontWeight: valueColor ? 500 : 400
      }}>
        {value}
      </div>
    </div>
  );
}

function ExportCard({ icon, iconBg, iconColor, title, description, tag, buttonText }: ExportOption) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="p-5 rounded-[10px] transition-all cursor-pointer"
      style={{
        backgroundColor: '#111111',
        border: isHovered ? '0.5px solid #CC2222' : '0.5px solid #2A2A2A'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
        style={{ backgroundColor: iconBg, color: iconColor }}
      >
        {icon}
      </div>

      <div style={{ fontSize: '14px', fontWeight: 500, color: '#F0F0EE', marginBottom: '8px' }}>
        {title}
      </div>

      <p style={{ fontSize: '12px', color: '#888884', lineHeight: '1.6', marginBottom: '10px' }}>
        {description}
      </p>

      <div
        className="px-2 py-1 rounded inline-block mb-3"
        style={{
          backgroundColor: '#141414',
          border: '0.5px solid #2A2A2A',
          fontSize: '11px',
          color: '#888884'
        }}
      >
        {tag}
      </div>

      <button
        className="w-full h-9 rounded-md transition-all"
        style={{
          backgroundColor: 'transparent',
          border: `0.5px solid ${isHovered ? '#CC2222' : '#3D3D3D'}`,
          color: isHovered ? '#CC2222' : '#888884',
          fontSize: '13px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#CC2222';
          e.currentTarget.style.color = '#FFFFFF';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = isHovered ? '#CC2222' : '#888884';
        }}
      >
        {buttonText}
      </button>
    </div>
  );
}
