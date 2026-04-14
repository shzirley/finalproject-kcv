export type Grade = 'A+' | 'A' | 'B' | 'C' | 'F';

export interface GradeData {
  grade: Grade;
  score: number;
  headersPassed: string;
  riskLevel: string;
  riskColor: string;
  tlsVersion: string;
  tlsNote: string;
  tlsColor: string;
  indicators: Array<{
    name: string;
    description: string;
    status: 'pass' | 'fail' | 'warn';
    statusText: string;
  }>;
  urlAnalysis: {
    entropy: string;
    entropyPercent: number;
    classification: string;
    classColor: string;
    confidence: string;
    confColor: string;
    suspiciousPattern: string;
    patternColor: string;
  };
  recommendations: Array<{
    priority: 'kritis' | 'sedang' | 'rendah';
    title: string;
    owasp: string;
    explanation: string;
    code?: string;
  }>;
}

export interface GradeConfig {
  bg: string;
  border: string;
  text: string;
  label: string;
  shadow?: string;
}

export const gradeConfigs: Record<Grade, GradeConfig> = {
  'A+': { bg: '#0A1F0F', border: '#1A4A1A', text: '#4ADE80', label: 'Sangat aman' },
  'A': { bg: '#0A1F0F', border: '#1A4A1A', text: '#86EFAC', label: 'Aman' },
  'B': { bg: '#080F1F', border: '#1A2A4A', text: '#93C5FD', label: 'Cukup aman' },
  'C': { bg: '#1A1500', border: '#3D3500', text: '#FDE047', label: 'Perlu perhatian' },
  'F': { bg: '#1F0808', border: '#5C1515', text: '#CC2222', label: 'Kritis', shadow: '0 0 16px rgba(204, 34, 34, 0.3)' }
};

export const gradeDataMap: Record<string, GradeData> = {
  'kemenkeu.go.id': {
    grade: 'A',
    score: 95,
    headersPassed: '9 / 10',
    riskLevel: 'Low',
    riskColor: '#4ADE80',
    tlsVersion: '1.3',
    tlsNote: 'Optimal',
    tlsColor: '#4ADE80',
    indicators: [
      { name: 'HSTS', description: 'Aktif dengan preload — optimal', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'CSP', description: 'Policy ketat aktif — terlindungi XSS', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'X-Frame-Options', description: 'DENY aktif — terlindungi clickjacking', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'X-Content-Type', description: 'nosniff aktif', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Server banner', description: 'Disembunyikan', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Cookie Secure', description: 'Flag Secure aktif', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Cookie HttpOnly', description: 'Flag HttpOnly aktif', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'TLS version', description: '1.3 aktif — optimal', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Referrer-Policy', description: 'strict-origin-when-cross-origin aktif', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Permissions-Policy', description: 'Belum diset', status: 'warn', statusText: 'Perlu perbaikan' },
    ],
    urlAnalysis: {
      entropy: '2.81',
      entropyPercent: 28,
      classification: 'Benign',
      classColor: '#4ADE80',
      confidence: '98.7%',
      confColor: '#4ADE80',
      suspiciousPattern: 'Tidak ditemukan',
      patternColor: '#4ADE80'
    },
    recommendations: [
      {
        priority: 'rendah',
        title: 'Tambahkan Permissions-Policy header',
        owasp: 'A05: Security Misconfiguration',
        explanation: 'Header Permissions-Policy membantu mengontrol fitur browser yang dapat digunakan oleh website. Ini adalah layer keamanan tambahan yang direkomendasikan.',
        code: "Permissions-Policy: geolocation=(), microphone=(), camera=()"
      }
    ]
  },
  'bkd.jatimprov.go.id': {
    grade: 'B',
    score: 78,
    headersPassed: '6 / 10',
    riskLevel: 'Medium',
    riskColor: '#60A5FA',
    tlsVersion: '1.3',
    tlsNote: 'Optimal',
    tlsColor: '#4ADE80',
    indicators: [
      { name: 'HSTS', description: 'Aktif tanpa preload', status: 'warn', statusText: 'Perlu perbaikan' },
      { name: 'CSP', description: 'Policy dasar aktif', status: 'warn', statusText: 'Perlu perbaikan' },
      { name: 'X-Frame-Options', description: 'DENY aktif — terlindungi clickjacking', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'X-Content-Type', description: 'nosniff aktif', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Server banner', description: 'Disembunyikan', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Cookie Secure', description: 'Flag Secure aktif', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Cookie HttpOnly', description: 'Tidak diset — rentan XSS theft', status: 'fail', statusText: 'Tidak ada' },
      { name: 'TLS version', description: '1.3 aktif — optimal', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Referrer-Policy', description: 'Tidak ditemukan', status: 'fail', statusText: 'Tidak ada' },
      { name: 'Permissions-Policy', description: 'Tidak ditemukan', status: 'fail', statusText: 'Tidak ada' },
    ],
    urlAnalysis: {
      entropy: '3.12',
      entropyPercent: 48,
      classification: 'Benign',
      classColor: '#4ADE80',
      confidence: '92.4%',
      confColor: '#4ADE80',
      suspiciousPattern: 'Tidak ditemukan',
      patternColor: '#4ADE80'
    },
    recommendations: [
      {
        priority: 'sedang',
        title: 'Tambahkan flag HttpOnly pada cookie',
        owasp: 'A02: Cryptographic Failures',
        explanation: 'Session cookie tidak memiliki flag HttpOnly (bisa dibaca JavaScript). Atur di konfigurasi aplikasi untuk mencegah XSS theft.',
      },
      {
        priority: 'sedang',
        title: 'Perketat Content Security Policy',
        owasp: 'A03: Injection',
        explanation: 'CSP saat ini terlalu permisif. Perketat policy untuk mencegah inline script dan sumber tidak tepercaya.',
        code: "Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'"
      },
      {
        priority: 'rendah',
        title: 'Tambahkan Referrer-Policy',
        owasp: 'A05: Security Misconfiguration',
        explanation: 'Kontrol informasi referrer yang dikirim untuk melindungi privasi pengguna.',
        code: 'Referrer-Policy: strict-origin-when-cross-origin'
      }
    ]
  },
  'sipd.kemendagri.go.id': {
    grade: 'C',
    score: 62,
    headersPassed: '4 / 10',
    riskLevel: 'Medium',
    riskColor: '#FACC15',
    tlsVersion: '1.2',
    tlsNote: '→ 1.3 direkomendasikan',
    tlsColor: '#FACC15',
    indicators: [
      { name: 'HSTS', description: 'Tidak ditemukan — rentan downgrade', status: 'fail', statusText: 'Tidak ada' },
      { name: 'CSP', description: 'Tidak ditemukan — risiko XSS', status: 'fail', statusText: 'Tidak ada' },
      { name: 'X-Frame-Options', description: 'DENY aktif — terlindungi clickjacking', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'X-Content-Type', description: 'nosniff aktif', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Server banner', description: 'nginx/1.18 bocor', status: 'warn', statusText: 'Perlu perbaikan' },
      { name: 'Cookie Secure', description: 'Flag Secure aktif', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'Cookie HttpOnly', description: 'Tidak diset — rentan XSS theft', status: 'fail', statusText: 'Tidak ada' },
      { name: 'TLS version', description: '1.2 aktif — 1.3 direkomendasikan', status: 'warn', statusText: 'Perlu perbaikan' },
      { name: 'Referrer-Policy', description: 'Tidak ditemukan', status: 'fail', statusText: 'Tidak ada' },
      { name: 'Permissions-Policy', description: 'Tidak ditemukan', status: 'fail', statusText: 'Tidak ada' },
    ],
    urlAnalysis: {
      entropy: '3.28',
      entropyPercent: 52,
      classification: 'Benign',
      classColor: '#4ADE80',
      confidence: '89.3%',
      confColor: '#FACC15',
      suspiciousPattern: 'Tidak ditemukan',
      patternColor: '#4ADE80'
    },
    recommendations: [
      {
        priority: 'kritis',
        title: 'Aktifkan HSTS (Strict-Transport-Security)',
        owasp: 'A05: Security Misconfiguration',
        explanation: 'Website tidak mengirimkan header HSTS. Pengguna rentan terhadap serangan SSL stripping di jaringan publik.',
        code: 'Strict-Transport-Security: max-age=31536000; includeSubDomains; preload'
      },
      {
        priority: 'kritis',
        title: 'Pasang Content Security Policy (CSP)',
        owasp: 'A03: Injection',
        explanation: 'Tidak ada header CSP. Website rentan terhadap serangan Cross-Site Scripting (XSS) — salah satu ancaman tertinggi di OWASP Top 10.',
        code: "Content-Security-Policy: default-src 'self'; script-src 'self'"
      },
      {
        priority: 'sedang',
        title: 'Upgrade TLS ke versi 1.3',
        owasp: 'A02: Cryptographic Failures',
        explanation: 'TLS 1.2 masih aman tetapi TLS 1.3 menawarkan performa lebih baik dan keamanan yang ditingkatkan.',
      },
      {
        priority: 'sedang',
        title: 'Sembunyikan versi server dari header',
        owasp: 'A05: Security Misconfiguration',
        explanation: 'Header Server menampilkan nginx/1.18 ke publik. Informasi ini membantu penyerang memilih exploit yang tepat.',
        code: 'server_tokens off;'
      }
    ]
  },
  'diskominfo.surabaya.go.id': {
    grade: 'F',
    score: 35,
    headersPassed: '3 / 10',
    riskLevel: 'High',
    riskColor: '#F87171',
    tlsVersion: '1.2',
    tlsNote: '→ 1.3 direkomendasikan',
    tlsColor: '#FACC15',
    indicators: [
      { name: 'HSTS', description: 'Tidak ditemukan — rentan downgrade', status: 'fail', statusText: 'Tidak ada' },
      { name: 'CSP', description: 'Tidak ditemukan — risiko XSS', status: 'fail', statusText: 'Tidak ada' },
      { name: 'X-Frame-Options', description: 'DENY aktif — terlindungi clickjacking', status: 'pass', statusText: 'Ada & aktif' },
      { name: 'X-Content-Type', description: 'nosniff tidak diset', status: 'fail', statusText: 'Tidak ada' },
      { name: 'Server banner', description: 'Apache/2.4.29 bocor', status: 'warn', statusText: 'Perlu perbaikan' },
      { name: 'Cookie Secure', description: 'Tidak diset pada session cookie', status: 'fail', statusText: 'Tidak ada' },
      { name: 'Cookie HttpOnly', description: 'Tidak diset — rentan XSS theft', status: 'fail', statusText: 'Tidak ada' },
      { name: 'TLS version', description: '1.2 aktif — 1.3 direkomendasikan', status: 'warn', statusText: 'Perlu perbaikan' },
      { name: 'Referrer-Policy', description: 'Tidak ditemukan', status: 'fail', statusText: 'Tidak ada' },
      { name: 'Permissions-Policy', description: 'Tidak ditemukan', status: 'fail', statusText: 'Tidak ada' },
    ],
    urlAnalysis: {
      entropy: '3.42',
      entropyPercent: 60,
      classification: 'Benign',
      classColor: '#4ADE80',
      confidence: '94.2%',
      confColor: '#4ADE80',
      suspiciousPattern: 'Tidak ditemukan',
      patternColor: '#4ADE80'
    },
    recommendations: [
      {
        priority: 'kritis',
        title: 'Aktifkan HSTS (Strict-Transport-Security)',
        owasp: 'A05: Security Misconfiguration',
        explanation: 'Website tidak mengirimkan header HSTS. Pengguna rentan terhadap serangan SSL stripping di jaringan publik.',
        code: 'Strict-Transport-Security: max-age=31536000; includeSubDomains; preload'
      },
      {
        priority: 'kritis',
        title: 'Pasang Content Security Policy (CSP)',
        owasp: 'A03: Injection',
        explanation: 'Tidak ada header CSP. Website rentan terhadap serangan Cross-Site Scripting (XSS) — salah satu ancaman tertinggi di OWASP Top 10.',
        code: "Content-Security-Policy: default-src 'self'; script-src 'self'"
      },
      {
        priority: 'sedang',
        title: 'Sembunyikan versi server dari header',
        owasp: 'A05: Security Misconfiguration',
        explanation: 'Header Server menampilkan Apache/2.4.29 (Ubuntu) ke publik. Informasi ini membantu penyerang memilih exploit yang tepat.',
        code: 'ServerTokens Prod\nServerSignature Off'
      },
      {
        priority: 'rendah',
        title: 'Tambahkan flag Secure & HttpOnly pada cookie',
        owasp: 'A02: Cryptographic Failures',
        explanation: 'Session cookie tidak memiliki flag Secure (bisa dikirim via HTTP) dan HttpOnly (bisa dibaca JavaScript). Atur keduanya di konfigurasi aplikasi.'
      }
    ]
  }
};

export function getGradeData(domain: string): GradeData {
  const normalizedDomain = domain.replace(/^https?:\/\//, '').replace(/\/$/, '').toLowerCase();

  return gradeDataMap[normalizedDomain] || gradeDataMap['diskominfo.surabaya.go.id'];
}
