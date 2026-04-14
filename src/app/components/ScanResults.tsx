import Topbar from './Topbar';
import StepIndicator from './StepIndicator';
import type { Screen } from '../App';
import { getGradeData, gradeConfigs, type GradeData } from '../utils/gradeData';

interface ScanResultsProps {
  domain: string;
  onNavigate: (screen: Screen, domain?: string) => void;
  scanData: GradeData | null;
}

interface Indicator {
  name: string;
  description: string;
  status: 'pass' | 'fail' | 'warn';
  statusText: string;
}

export default function ScanResults({ domain, onNavigate, scanData }: ScanResultsProps) {
  const displayDomain = domain || 'diskominfo.surabaya.go.id';
  const gradeData = scanData || getGradeData(displayDomain);
  const gradeConfig = gradeConfigs[gradeData.grade];

  const indicators = gradeData.indicators;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0A0A0A' }}>
      <Topbar onNavigate={onNavigate} />
      <StepIndicator activeStep={3} onNavigate={onNavigate} />

      <div className="px-20 py-12 flex gap-10 max-w-[1080px] mx-auto">
        <div className="w-[300px] shrink-0">
          <div
            className="p-6 rounded-[10px] mb-3"
            style={{
              backgroundColor: gradeConfig.bg,
              border: `0.5px solid ${gradeConfig.border}`,
              boxShadow: gradeConfig.shadow || 'none'
            }}
          >
            <div style={{
              fontSize: '72px',
              fontWeight: 500,
              color: gradeConfig.text,
              fontFamily: 'var(--font-heading)',
              lineHeight: 1,
              marginBottom: '6px'
            }}>
              {gradeData.grade}
            </div>
            <div style={{
              fontSize: '13px',
              color: gradeConfig.text,
              fontFamily: 'var(--font-mono)',
              marginBottom: '2px'
            }}>
              {displayDomain}
            </div>
            <div style={{ fontSize: '11px', color: '#555552' }}>
              11 Apr 2026 · 14:32 WIB
            </div>
          </div>

          <div className="space-y-2">
            <MetricCard label="Header hadir" value={gradeData.headersPassed} valueColor="#F0F0EE" />
            <MetricCard label="URL risk level" value={gradeData.riskLevel} valueColor={gradeData.riskColor} />
            <div
              className="px-4 py-3 rounded-lg"
              style={{
                backgroundColor: '#111111',
                border: '0.5px solid #2A2A2A'
              }}
            >
              <div style={{
                fontSize: '11px',
                color: '#555552',
                textTransform: 'uppercase',
                marginBottom: '6px'
              }}>
                TLS VERSION
              </div>
              <div style={{ fontSize: '20px', fontWeight: 500, color: gradeData.tlsColor }}>
                {gradeData.tlsVersion}
              </div>
              <div style={{ fontSize: '11px', color: '#555552', marginTop: '2px' }}>
                {gradeData.tlsNote}
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-4">
            <button
              onClick={() => onNavigate('recommendations')}
              className="w-full h-9 rounded-md transition-all"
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
              Lihat rekomendasi →
            </button>
            <button
              onClick={() => onNavigate('export')}
              className="w-full h-9 rounded-md transition-all"
              style={{
                backgroundColor: 'transparent',
                border: '0.5px solid #3D3D3D',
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
              Export laporan
            </button>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h3 style={{ fontSize: '15px', fontWeight: 500, color: '#F0F0EE' }}>
              Detail indikator keamanan
            </h3>
            <span
              className="px-2 py-1 rounded"
              style={{
                backgroundColor: '#080F1F',
                color: '#60A5FA',
                border: '0.5px solid #1A2A4A',
                fontSize: '11px'
              }}
            >
              10 diperiksa
            </span>
          </div>

          <div className="space-y-1.5">
            {indicators.map((indicator, idx) => (
              <IndicatorRow key={idx} {...indicator} />
            ))}
          </div>

          <div
            className="mt-6 p-5 rounded-[10px]"
            style={{
              backgroundColor: '#111111',
              border: '0.5px solid #2A2A2A'
            }}
          >
            <div style={{ fontSize: '14px', fontWeight: 500, color: '#F0F0EE', marginBottom: '12px' }}>
              Analisis URL — model ML
            </div>
            <div className="space-y-3">
              <URLMetric label="URL entropy" value={gradeData.urlAnalysis.entropy} percent={gradeData.urlAnalysis.entropyPercent} />
              <URLMetric label="Klasifikasi" value={gradeData.urlAnalysis.classification} valueColor={gradeData.urlAnalysis.classColor} />
              <URLMetric label="Confidence" value={gradeData.urlAnalysis.confidence} valueColor={gradeData.urlAnalysis.confColor} />
              <URLMetric label="Pola curiga" value={gradeData.urlAnalysis.suspiciousPattern} valueColor={gradeData.urlAnalysis.patternColor} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, valueColor }: { label: string; value: string; valueColor: string }) {
  return (
    <div
      className="px-4 py-3 rounded-lg"
      style={{
        backgroundColor: '#111111',
        border: '0.5px solid #2A2A2A'
      }}
    >
      <div style={{
        fontSize: '11px',
        color: '#555552',
        textTransform: 'uppercase',
        marginBottom: '6px'
      }}>
        {label}
      </div>
      <div style={{ fontSize: '20px', fontWeight: 500, color: valueColor }}>
        {value}
      </div>
    </div>
  );
}

function IndicatorRow({ name, description, status, statusText }: Indicator) {
  const statusConfig = {
    pass: { bg: '#0A1F0F', text: '#4ADE80', border: '#1A4A1A' },
    fail: { bg: '#1F0808', text: '#F87171', border: '#5C1515' },
    warn: { bg: '#1A1500', text: '#FACC15', border: '#3D3500' }
  };

  const config = statusConfig[status];

  return (
    <div
      className="px-4 py-3 rounded-lg flex items-center justify-between"
      style={{
        backgroundColor: '#111111',
        border: '0.5px solid #2A2A2A',
        borderLeft: `2px solid ${config.border}`
      }}
    >
      <div>
        <div style={{ fontSize: '13px', fontWeight: 500, color: '#F0F0EE' }}>
          {name}
        </div>
        <div style={{ fontSize: '12px', color: '#888884', marginTop: '2px' }}>
          {description}
        </div>
      </div>
      <div
        className="px-2.5 py-1 rounded shrink-0"
        style={{
          backgroundColor: config.bg,
          color: config.text,
          fontSize: '11px',
          fontFamily: 'var(--font-mono)',
          marginLeft: '16px'
        }}
      >
        {statusText}
      </div>
    </div>
  );
}

function URLMetric({ label, value, percent, valueColor }: { label: string; value: string; percent?: number; valueColor?: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span style={{ fontSize: '12px', color: '#888884' }}>{label}</span>
        <span style={{ fontSize: '13px', color: valueColor || '#F0F0EE' }}>{value}</span>
      </div>
      {percent !== undefined && (
        <div
          className="h-1.5 rounded-full overflow-hidden"
          style={{ backgroundColor: '#1A1A1A' }}
        >
          <div
            className="h-full rounded-full"
            style={{ backgroundColor: '#FACC15', width: `${percent}%` }}
          />
        </div>
      )}
    </div>
  );
}
