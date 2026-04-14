import { useEffect, useState } from 'react';
import { CheckCircle, Circle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import Topbar from './Topbar';
import StepIndicator from './StepIndicator';
import type { Screen } from '../App';
import type { GradeData } from '../utils/gradeData';
import { runScanWithFallback } from '../api/scanClient';

interface ScanningProgressProps {
  domain: string;
  onNavigate: (screen: Screen, domain?: string) => void;
  onScanComplete: (data: GradeData) => void;
}

interface ScanStep {
  label: string;
  status: 'done' | 'active' | 'waiting';
}

export default function ScanningProgress({ domain, onNavigate, onScanComplete }: ScanningProgressProps) {
  const [progress, setProgress] = useState(0);
  const [steps, setSteps] = useState<ScanStep[]>([
    { label: 'DNS lookup selesai', status: 'waiting' },
    { label: 'TLS certificate — versi 1.2 terdeteksi', status: 'waiting' },
    { label: 'HTTP headers diterima', status: 'waiting' },
    { label: 'Menganalisis URL features & entropy...', status: 'waiting' },
    { label: 'Menghitung risk score (model ML)', status: 'waiting' },
    { label: 'Memetakan ke OWASP Top 10', status: 'waiting' },
  ]);

  useEffect(() => {
    let isMounted = true;
    const timeoutIds: Array<ReturnType<typeof setTimeout>> = [];
    const timings = [
      { time: 500, progress: 15, stepIndex: 0 },
      { time: 1200, progress: 30, stepIndex: 1 },
      { time: 2000, progress: 50, stepIndex: 2 },
      { time: 3000, progress: 70, stepIndex: 3 },
      { time: 4200, progress: 85, stepIndex: 4 },
      { time: 5500, progress: 100, stepIndex: 5 },
    ];

    timings.forEach(({ time, progress: prog, stepIndex }) => {
      const timeoutId = setTimeout(() => {
        setProgress(prog);
        setSteps(prev => prev.map((step, idx) => ({
          ...step,
          status: idx < stepIndex ? 'done' : idx === stepIndex ? 'active' : 'waiting'
        })));
      }, time);
      timeoutIds.push(timeoutId);
    });

    runScanWithFallback(domain).then((result) => {
      if (isMounted) {
        onScanComplete(result);
      }
    });

    const navigateTimer = setTimeout(() => {
      onNavigate('results', domain);
    }, 6500);
    timeoutIds.push(navigateTimer);

    return () => {
      isMounted = false;
      timeoutIds.forEach((id) => clearTimeout(id));
    };
  }, [domain, onNavigate, onScanComplete]);

  const displayDomain = domain || 'diskominfo.surabaya.go.id';

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0A0A0A' }}>
      <Topbar onNavigate={onNavigate} />
      <StepIndicator activeStep={2} onNavigate={onNavigate} />

      <div className="max-w-[640px] mx-auto px-20 pt-16">
        <h2 style={{ color: '#F0F0EE', marginBottom: '6px' }}>
          Memindai domain...
        </h2>
        <p style={{ fontSize: '14px', color: '#888884', marginBottom: '28px' }}>
          Non-intrusive · estimasi 15–30 detik
        </p>

        <motion.div
          className="p-6 rounded-[10px]"
          style={{
            backgroundColor: '#111111',
            border: '0.5px solid #2A2A2A'
          }}
          animate={{
            borderColor: ['#2A2A2A', '#CC2222', '#2A2A2A']
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          <div style={{
            fontSize: '15px',
            fontWeight: 500,
            color: '#CC2222',
            fontFamily: 'var(--font-mono)',
            marginBottom: '14px'
          }}>
            {displayDomain}
          </div>

          <div className="mb-3">
            <div
              className="h-1 rounded-full overflow-hidden"
              style={{ backgroundColor: '#1A1A1A' }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: '#CC2222' }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
            <div className="text-right mt-1" style={{ fontSize: '11px', color: '#888884' }}>
              {progress}%
            </div>
          </div>

          <div className="space-y-2.5 mt-4">
            {steps.map((step, idx) => (
              <ScanStepRow key={idx} {...step} />
            ))}
          </div>
        </motion.div>

        <div
          className="mt-3.5 px-3.5 py-2.5 rounded-md"
          style={{
            backgroundColor: '#0D0D0D',
            border: '0.5px solid #1A1A1A',
            fontSize: '12px',
            color: '#555552',
            textAlign: 'center'
          }}
        >
          Tidak ada data dikirim ke server target selain request GET standar.
        </div>

        <button
          onClick={() => onNavigate('input')}
          className="mt-3.5 w-full text-center underline-offset-2 hover:underline"
          style={{ fontSize: '12px', color: '#555552' }}
        >
          Batalkan scan
        </button>
      </div>
    </div>
  );
}

function ScanStepRow({ label, status }: ScanStep) {
  return (
    <motion.div
      className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-md"
      style={{
        backgroundColor: status === 'active' ? '#1F0808' : 'transparent',
      }}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {status === 'done' && (
        <CheckCircle size={16} style={{ color: '#4ADE80' }} />
      )}
      {status === 'active' && (
        <Loader2 size={16} style={{ color: '#CC2222' }} className="animate-spin" />
      )}
      {status === 'waiting' && (
        <Circle size={16} style={{ color: '#2A2A2A', strokeWidth: 1 }} />
      )}
      <span style={{
        fontSize: '13px',
        color: status === 'active' ? '#F0F0EE' : status === 'done' ? '#888884' : '#555552'
      }}>
        {label}
      </span>
    </motion.div>
  );
}
