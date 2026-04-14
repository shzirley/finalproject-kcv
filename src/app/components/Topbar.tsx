import type { Screen } from '../App';

interface TopbarProps {
  onNavigate?: (screen: Screen) => void;
}

export default function Topbar({ onNavigate }: TopbarProps) {
  return (
    <div
      className="h-[52px] flex items-center justify-between px-20"
      style={{
        backgroundColor: '#111111',
        borderBottom: '0.5px solid #2A2A2A'
      }}
    >
      <button
        onClick={() => onNavigate?.('landing')}
        className="transition-opacity hover:opacity-80"
        style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 500, cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
      >
        <span style={{ color: '#FFFFFF' }}>Neural</span>
        <span style={{ color: '#CC2222' }}>Speculo</span>
      </button>
      <div style={{ fontSize: '11px', color: '#555552' }}>
        v1.0 · Non-intrusive Security Assessment
      </div>
    </div>
  );
}
