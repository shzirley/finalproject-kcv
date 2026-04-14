import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';
import InputDomain from './components/InputDomain';
import ScanningProgress from './components/ScanningProgress';
import ScanResults from './components/ScanResults';
import Recommendations from './components/Recommendations';
import ExportReport from './components/ExportReport';
import type { GradeData } from './utils/gradeData';

export type Screen = 'landing' | 'input' | 'scanning' | 'results' | 'recommendations' | 'export';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [domain, setDomain] = useState('');
  const [scanData, setScanData] = useState<GradeData | null>(null);

  const navigateTo = useCallback((screen: Screen, domainValue?: string) => {
    if (domainValue) {
      setDomain(domainValue);
      setScanData(null);
    }
    setCurrentScreen(screen);
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0A0A0A' }}>
      <AnimatePresence mode="wait">
        {currentScreen === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingPage onNavigate={navigateTo} />
          </motion.div>
        )}
        {currentScreen === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <InputDomain onNavigate={navigateTo} />
          </motion.div>
        )}
        {currentScreen === 'scanning' && (
          <motion.div
            key="scanning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ScanningProgress domain={domain} onNavigate={navigateTo} onScanComplete={setScanData} />
          </motion.div>
        )}
        {currentScreen === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ScanResults domain={domain} onNavigate={navigateTo} scanData={scanData} />
          </motion.div>
        )}
        {currentScreen === 'recommendations' && (
          <motion.div
            key="recommendations"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Recommendations domain={domain} onNavigate={navigateTo} scanData={scanData} />
          </motion.div>
        )}
        {currentScreen === 'export' && (
          <motion.div
            key="export"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ExportReport domain={domain} onNavigate={navigateTo} scanData={scanData} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
