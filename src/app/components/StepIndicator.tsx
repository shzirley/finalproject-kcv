import type { Screen } from '../App';

interface StepIndicatorProps {
  activeStep: 1 | 2 | 3;
  onNavigate?: (screen: Screen) => void;
}

export default function StepIndicator({ activeStep, onNavigate }: StepIndicatorProps) {
  return (
    <div
      className="h-9 px-20 flex items-center gap-2"
      style={{
        backgroundColor: '#111111',
        borderBottom: '0.5px solid #2A2A2A'
      }}
    >
      <Step number={1} label="Input domain" active={activeStep === 1} onClick={() => onNavigate?.('input')} />
      <Arrow />
      <Step number={2} label="Scanning" active={activeStep === 2} onClick={() => onNavigate?.('scanning')} />
      <Arrow />
      <Step number={3} label="Hasil" active={activeStep === 3} onClick={() => onNavigate?.('results')} />
    </div>
  );
}

function Step({ number, label, active, onClick }: { number: number; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1 rounded transition-all cursor-pointer"
      style={{
        backgroundColor: active ? '#CC2222' : 'transparent',
        color: active ? '#FFFFFF' : '#555552',
        fontSize: '11px',
        fontFamily: 'var(--font-mono)',
        border: 'none'
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.backgroundColor = '#1A1A1A';
          e.currentTarget.style.color = '#888884';
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#555552';
        }
      }}
    >
      0{number} {label}
    </button>
  );
}

function Arrow() {
  return <span style={{ color: '#555552', fontSize: '12px' }}>→</span>;
}
