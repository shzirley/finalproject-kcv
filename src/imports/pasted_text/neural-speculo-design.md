================================================================
NEURALSPECULO — FIGMA UI/UX PROMPT KIT
Web Security Assessment untuk E-Government Indonesia
Tema: Cybersecurity · Hitam / Merah
================================================================


================================================================
BAGIAN 1 — DESIGN SYSTEM GLOBAL
================================================================

Paste prompt ini pertama kali sebelum membuat screen apapun.

---

Create a complete design system for NeuralSpeculo, a non-intrusive
web vulnerability scoring tool for Indonesian government websites.

VISUAL DIRECTION:
Dark cybersecurity aesthetic. Think terminal meets government
intelligence dashboard. Serious, technical, high-contrast.
References: VirusTotal, Shodan, dark SIEM dashboards.
NOT: startup SaaS, colorful, playful, or light-themed.

COLOR PALETTE:
- Page background:    #0A0A0A  (near black)
- Surface/card:       #111111
- Card elevated:      #1A1A1A
- Border default:     #2A2A2A
- Border emphasis:    #3D3D3D

- Primary text:       #F0F0EE
- Secondary text:     #888884
- Tertiary/hint:      #555552

- Brand accent:       #CC2222  (deep red — danger/alert feel)
- Accent hover:       #E63030
- Accent subtle bg:   #1F0808

- Success:  text #4ADE80  bg #0A1F0F  border #1A4A1A
- Warning:  text #FACC15  bg #1A1500  border #3D3500
- Danger:   text #F87171  bg #1F0808  border #5C1515
- Info:     text #60A5FA  bg #080F1F  border #1A2A4A
- Muted:    text #888884  bg #141414  border #2A2A2A

TYPOGRAPHY:
- Display/heading: "Space Grotesk" weight 500, 400
  fallback: "DM Sans", system-ui
- Body/UI:         "Inter" weight 400, 500
  fallback: system-ui
- Monospace:       "JetBrains Mono" weight 400
  fallback: "Fira Code", monospace
  (wajib dipakai untuk: URL, domain, code, nilai teknis)

FONT SIZES:
- H1: 28px / H2: 22px / H3: 18px / H4: 15px — semua weight 500
- Body: 14px line-height 1.65
- Label/caption: 12px
- Micro: 11px

SPACING (8px base grid):
4 · 8 · 16 · 24 · 32 · 48 · 64 · 96

BORDER RADIUS:
- Tag/badge:    4px
- Input/button: 6px
- Card:         10px
- Modal/panel:  14px

SHADOWS:
- Card:     0 0 0 0.5px #2A2A2A, 0 2px 8px rgba(0,0,0,0.5)
- Elevated: 0 0 0 0.5px #3D3D3D, 0 8px 24px rgba(0,0,0,0.7)
- Red glow (critical only): 0 0 12px rgba(204,34,34,0.25)
No bright glow effects on non-critical elements.

COMPONENT TOKENS:
- Topbar height:     52px
- Button height:     36px default / 44px CTA
- Input height:      40px
- Badge height:      22px
- Sidebar width:     260px (if used)

ICONS:
Phosphor Icons, outline style, 16px in UI / 20px in headers.
Filled only for active/selected state.

CANVAS:
Desktop frame: 1440px wide, content max-width 1080px centered.
12-column grid, 24px gutter, 80px margin.


================================================================
BAGIAN 2 — USER FLOW (simpel, 6 langkah linear)
================================================================

[LANDING] → [INPUT DOMAIN] → [SCANNING] → [HASIL SCAN]
         → [REKOMENDASI]   → [EXPORT LAPORAN]

Tidak ada login. Tidak ada sidebar kompleks.
User masuk → input URL → lihat hasil → download laporan.
Semua flow satu arah, tidak ada dead end.


================================================================
BAGIAN 3 — SCREEN PROMPTS
================================================================


----------------------------------------------------------------
SCREEN 1 — LANDING PAGE
----------------------------------------------------------------

Design the NeuralSpeculo landing page. Frame: 1440×900px.

TOPBAR (52px, bg #111111, border-bottom 0.5px #2A2A2A):
- Left: wordmark "NeuralSpeculo" Space Grotesk 500 16px white.
  "Speculo" portion in #CC2222.
- Right: "v1.0 · Non-intrusive Security Assessment" 11px #555552

HERO SECTION (bg #0A0A0A, padding 96px 80px, center-left aligned):

  Small tag pill above headline:
  text "e-Government Indonesia", bg #1F0808, color #F87171,
  border 0.5px #5C1515, radius 20px, 11px JetBrains Mono

  Headline H1 (28px 500 #F0F0EE, max-width 580px):
  "Deteksi celah keamanan website pemerintah
  secara non-intrusive"

  Red underline accent under "non-intrusive":
  2px solid #CC2222, width fit-content

  Subtext (14px #888884, max-width 500px, margin-top 12px):
  "Analisis HTTP headers, URL features, dan konfigurasi TLS
  dari luar — tanpa menyerang, tanpa merusak sistem target."

  URL input row (margin-top 32px, display flex, gap 10px):
  - Input: 400px wide, 44px height, bg #111111, border 0.5px #3D3D3D,
    radius 6px, font JetBrains Mono 13px #F0F0EE,
    placeholder "domain.go.id" color #555552
  - Button: "Scan →" 44px height, bg #CC2222, text white 14px 500,
    radius 6px, padding 0 28px
    hover: bg #E63030, red glow shadow

  Disclaimer (11px #555552, margin-top 10px):
  "Read-only · Tidak merusak · Sesuai NIST SP 800-115"

THREE FEATURE CARDS (margin-top 64px, 3 col, gap 16px,
each card bg #111111, border 0.5px #2A2A2A, radius 10px, padding 20px):

  Card 1 — HTTP Headers:
  Icon area: 32×32 bg #1F0808, radius 6px, icon ShieldCheck #CC2222 18px
  Title: "Analisis HTTP Headers" 14px 500 #F0F0EE
  Desc: "HSTS, CSP, X-Frame-Options, cookie flags,
  server banner, TLS version, dan 10+ indikator" 13px #888884

  Card 2 — URL Risk:
  Icon area: bg #0A1F0F, icon ChartLineUp #4ADE80 18px
  Title: "URL Risk Scoring"
  Desc: "Model ML transformer menilai pola URL, entropy,
  struktur domain. Output: skor 0–100 + level risiko."

  Card 3 — Rekomendasi:
  Icon area: bg #1A1500, icon ListChecks #FACC15 18px
  Title: "Rekomendasi OWASP"
  Desc: "Tindakan perbaikan terurut prioritas dalam
  Bahasa Indonesia lengkap dengan contoh konfigurasi."

FOOTER STRIP (border-top 0.5px #1A1A1A, padding 20px 80px):
"NeuralSpeculo · Final Project KCV · ITS 2026" 11px #555552


----------------------------------------------------------------
SCREEN 2 — INPUT DOMAIN
----------------------------------------------------------------

Design the Input Domain screen. Frame: 1440×900px.

TOPBAR: same as landing.

STEP INDICATOR BAR (36px, bg #111111, border-bottom 0.5px #2A2A2A,
padding 0 80px, display flex align-items center gap 8px):
  Step 1: "01 Input domain" — active: bg #CC2222 text white radius 4px
    padding 4px 12px 11px JetBrains Mono
  Arrow "→" #555552
  Step 2: "02 Scanning" — inactive: text #555552
  Arrow "→" #555552
  Step 3: "03 Hasil" — inactive: text #555552

PAGE CONTENT (2-col, 80px margin, gap 48px, padding-top 48px):

LEFT COLUMN (580px):
  Label "DOMAIN TUNGGAL" 11px #555552 uppercase letter-spacing 0.08em

  Input field (full width, 48px, bg #111111, border 0.5px #3D3D3D,
  radius 6px, font JetBrains Mono 14px):
  placeholder "https://diskominfo.surabaya.go.id" color #555552
  focus state: border #CC2222, box-shadow 0 0 0 3px rgba(204,34,34,0.15)

  Button below (full width, 44px, bg #CC2222, white 14px 500 radius 6px):
  "Mulai scan →"

  Divider (margin 20px 0, border-top 0.5px #1A1A1A,
  centered text "atau" 11px #555552 bg #0A0A0A padding 0 12px)

  Upload zone (dashed border 0.5px #2A2A2A, radius 10px, height 100px,
  bg #0D0D0D, center: "Seret file .csv" 13px #888884 +
  "satu domain per baris · maks. 100 domain" 11px #555552,
  icon Upload 24px #2A2A2A):
  hover: border #CC2222

  Label "CONTOH DOMAIN E-GOV" + 4 chip buttons (JetBrains Mono 11px,
  bg #111111, border 0.5px #2A2A2A, radius 4px, padding 4px 10px,
  color #888884, hover color #F0F0EE border #3D3D3D):
  diskominfo.surabaya.go.id · bkd.jatimprov.go.id
  sipd.kemendagri.go.id · kemenkeu.go.id

RIGHT COLUMN (360px, sticky):
  Info card (bg #111111, border 0.5px #2A2A2A, radius 10px, padding 20px):
  Title "Yang akan dianalisis:" 14px 500 #F0F0EE
  4 rows (icon CheckCircle #4ADE80 16px + text 13px #888884):
  - HTTP response headers (HSTS, CSP, X-Frame-Options, dll)
  - TLS certificate dan versi protokol
  - URL structure, entropy, lexical features
  - Server banner dan informasi versi software

  Divider 0.5px #1A1A1A margin 14px 0

  Warning box (bg #0D0808, border 0.5px #5C1515, radius 6px, padding 12px):
  icon Warning 14px #F87171 + text 12px #F87171 line-height 1.6:
  "Hanya HTTP GET standar. Tidak ada payload berbahaya,
  tidak ada autentikasi, tidak ada modifikasi server target."


----------------------------------------------------------------
SCREEN 3 — SCANNING PROGRESS
----------------------------------------------------------------

Design the Scanning Progress screen. Frame: 1440×900px.

TOPBAR + STEP INDICATOR: step 2 "02 Scanning" now active.

CENTER CONTENT (max-width 640px, centered, padding-top 64px):

  H2 "Memindai domain..." 22px 500 #F0F0EE
  Sub "Non-intrusive · estimasi 15–30 detik" 14px #888884 margin-top 6px

  Main card (bg #111111, border 0.5px #2A2A2A, radius 10px,
  padding 24px, margin-top 28px):

    Domain (JetBrains Mono 15px 500 #CC2222):
    "diskominfo.surabaya.go.id"

    Progress bar (margin-top 14px):
    track 4px bg #1A1A1A radius 4px full width
    fill 70% bg #CC2222 radius 4px
    "70%" right-aligned 11px #888884 below

    Checklist (margin-top 18px, gap 10px):
    Each row: icon (16px) + text (13px)

    DONE   — icon CheckCircle filled #4ADE80 — "DNS lookup selesai"
    DONE   — icon CheckCircle filled #4ADE80 — "TLS certificate — versi 1.2 terdeteksi"
    DONE   — icon CheckCircle filled #4ADE80 — "HTTP headers diterima"
    ACTIVE — icon CircleNotch spinning #CC2222 — "Menganalisis URL features & entropy..."
             row bg #1F0808, radius 6px, padding 6px 10px, text #F0F0EE
    WAIT   — icon Circle outline #2A2A2A — "Menghitung risk score (model ML)" #555552
    WAIT   — icon Circle outline #2A2A2A — "Memetakan ke OWASP Top 10" #555552

  Disclaimer (margin-top 14px, bg #0D0D0D, border 0.5px #1A1A1A,
  radius 6px, padding 10px 14px, text 12px #555552):
  "Tidak ada data dikirim ke server target selain request GET standar."

  "Batalkan scan" link — 12px #555552 underline-on-hover centered below

ANIMATION NOTES:
- Row active icon: spin 1s linear infinite
- Progress bar: transition width 0.4s ease
- Scanning card: border pulse #CC2222 ↔ #2A2A2A 2s ease infinite


----------------------------------------------------------------
SCREEN 4 — HASIL SCAN
----------------------------------------------------------------

Design the Scan Results screen. Frame: 1440×900px.

TOPBAR + STEP: step 3 "03 Hasil" active.

LAYOUT: 2-col, 80px margin, gap 40px.

LEFT COLUMN (300px sticky top 52px):

  Grade card (radius 10px padding 20px 24px):
  Grade F: bg #1F0808, border 0.5px #5C1515
  Grade letter "F" 72px 500 #CC2222
  Domain (JetBrains Mono 13px #F87171 margin-top 4px):
  "diskominfo.surabaya.go.id"
  Timestamp 11px #555552: "11 Apr 2026 · 14:32 WIB"

  3 metric cards (margin-top 12px, bg #111111,
  border 0.5px #2A2A2A, radius 8px, padding 12px 16px, gap 8px):
  label 11px #555552 uppercase / value 20px 500:
  "Header hadir"   → "3 / 10" white
  "URL risk level" → "High"   #F87171
  "TLS version"    → "1.2"    #FACC15 + "→ 1.3 direkomendasikan" 11px #555552

  Buttons (full width, gap 8px, margin-top 16px):
  Primary "Lihat rekomendasi →" bg #CC2222 white 36px radius 6px
  Secondary "Export laporan" bg transparent border 0.5px #3D3D3D
    text #888884 36px radius 6px hover bg #1A1A1A

RIGHT COLUMN (flex 1):

  Section header: "Detail indikator keamanan" 15px 500 #F0F0EE
  Badge "10 diperiksa" bg #080F1F text #60A5FA border 0.5px #1A2A4A

  INDICATOR ROWS (gap 6px):
  Each: bg #111111 border 0.5px #2A2A2A radius 8px padding 12px 16px
  flex space-between, LEFT BORDER ACCENT 2px:

  1.  HSTS             Tidak ditemukan — rentan downgrade      FAIL  border #5C1515
  2.  CSP              Tidak ditemukan — risiko XSS            FAIL  border #5C1515
  3.  X-Frame-Options  DENY aktif — terlindungi clickjacking   PASS  border #1A4A1A
  4.  X-Content-Type   nosniff tidak diset                     FAIL  border #5C1515
  5.  Server banner    Apache/2.4.29 bocor (mono red)          WARN  border #3D3500
  6.  Cookie Secure    Tidak diset pada session cookie          FAIL  border #5C1515
  7.  Cookie HttpOnly  Tidak diset — rentan XSS theft          FAIL  border #5C1515
  8.  TLS version      1.2 aktif — 1.3 direkomendasikan        WARN  border #3D3500
  9.  Referrer-Policy  Tidak ditemukan                         FAIL  border #5C1515
  10. Permissions-Pol  Tidak ditemukan                         FAIL  border #5C1515

  STATUS BADGES (22px, radius 4px, 11px JetBrains Mono):
  PASS: bg #0A1F0F  text #4ADE80  "Ada & aktif"
  FAIL: bg #1F0808  text #F87171  "Tidak ada"
  WARN: bg #1A1500  text #FACC15  "Perlu perbaikan"

  Indicator row left content:
  Name 13px 500 #F0F0EE + description 12px #888884 margin-top 2px

  URL ANALYSIS CARD (margin-top 24px, bg #111111,
  border 0.5px #2A2A2A, radius 10px, padding 16px 20px):
  Title "Analisis URL — model ML" 14px 500 #F0F0EE
  4 rows (label 12px #888884 / value 13px):
  URL entropy  → "3.42"           + mini bar 60% amber fill
  Klasifikasi  → "Benign"         #4ADE80
  Confidence   → "94.2%"          #4ADE80
  Pola curiga  → "Tidak ditemukan" #4ADE80


----------------------------------------------------------------
SCREEN 5 — REKOMENDASI PERBAIKAN
----------------------------------------------------------------

Design the Recommendations screen. Frame: 1440×900px.

LAYOUT: single column, max-width 760px, centered, padding 48px 80px.

Breadcrumb "Hasil scan / Rekomendasi" 12px #555552 margin-bottom 20px

H2 "Rekomendasi perbaikan keamanan" 22px 500 #F0F0EE
Sub "4 tindakan · diskominfo.surabaya.go.id · urut prioritas" 14px #888884

RECOMMENDATION CARDS (gap 12px, margin-top 28px):

Each card: bg #111111 border 0.5px #2A2A2A radius 10px overflow hidden

LEFT ACCENT BORDER (3px solid):
Kritis: #CC2222  |  Sedang: #FACC15  |  Rendah: #60A5FA

TOP SECTION (padding 14px 20px, border-bottom 0.5px #1A1A1A):
  Priority badge (radius 4px, 11px JetBrains Mono, padding 2px 9px):
  Kritis: bg #1F0808 text #F87171
  Sedang: bg #1A1500 text #FACC15
  Rendah: bg #080F1F text #60A5FA
  Title 15px 500 #F0F0EE margin-top 6px
  OWASP pill (border 0.5px #1A2A4A, radius 4px, 11px #60A5FA, padding 2px 8px)

BODY SECTION (padding 16px 20px):
  Explanation 13px #888884 line-height 1.7

  Code block (margin-top 12px):
  label "Tambahkan ke konfigurasi:" 11px #555552
  code area: bg #0A0A0A border 0.5px #1A1A1A radius 6px padding 12px 16px
  font JetBrains Mono 12px color #4ADE80 (green terminal text)
  Copy button top-right: "Salin" 11px #555552 icon Copy 12px
  hover: bg #1A1A1A text #F0F0EE

THE 4 CARDS:

Card 1 — KRITIS — border #CC2222:
Title: "Aktifkan HSTS (Strict-Transport-Security)"
OWASP: "A05: Security Misconfiguration"
Explanation: "Website tidak mengirimkan header HSTS. Pengguna rentan
terhadap serangan SSL stripping di jaringan publik."
Code: Strict-Transport-Security: max-age=31536000; includeSubDomains; preload

Card 2 — KRITIS — border #CC2222:
Title: "Pasang Content Security Policy (CSP)"
OWASP: "A03: Injection"
Explanation: "Tidak ada header CSP. Website rentan terhadap serangan
Cross-Site Scripting (XSS) — salah satu ancaman tertinggi di OWASP Top 10."
Code: Content-Security-Policy: default-src 'self'; script-src 'self'

Card 3 — SEDANG — border #FACC15:
Title: "Sembunyikan versi server dari header"
OWASP: "A05: Security Misconfiguration"
Explanation: "Header Server menampilkan Apache/2.4.29 (Ubuntu) ke publik.
Informasi ini membantu penyerang memilih exploit yang tepat."
Code: ServerTokens Prod
      ServerSignature Off

Card 4 — RENDAH — border #60A5FA:
Title: "Tambahkan flag Secure & HttpOnly pada cookie"
OWASP: "A02: Cryptographic Failures"
Explanation: "Session cookie tidak memiliki flag Secure (bisa dikirim via HTTP)
dan HttpOnly (bisa dibaca JavaScript). Atur keduanya di konfigurasi aplikasi."
No code block.

STICKY BOTTOM BAR (border-top 0.5px #1A1A1A, bg #0A0A0A,
padding 14px 80px, flex space-between):
Left: "4 rekomendasi · estimasi perbaikan: 2–4 jam" 13px #888884
Right: "Export PDF" bg #CC2222 white 36px radius 6px
       "Kembali" border 0.5px #2A2A2A text #888884 36px radius 6px


----------------------------------------------------------------
SCREEN 6 — EXPORT LAPORAN
----------------------------------------------------------------

Design the Export Report screen. Frame: 1440×900px.

LAYOUT: single column, max-width 680px, centered, padding 48px 80px.

Breadcrumb "Hasil scan / Export laporan" 12px #555552

H2 "Export laporan keamanan" 22px 500 #F0F0EE
Sub "Pilih format sesuai kebutuhan instansi" 14px #888884

SCAN SUMMARY BOX (bg #111111, border 0.5px #2A2A2A, radius 10px,
padding 16px 20px, margin-bottom 28px):
2-column rows (label 12px #555552 / value 13px #F0F0EE):
Domain:      diskominfo.surabaya.go.id  (JetBrains Mono #CC2222)
Tanggal:     11 April 2026, 14:32 WIB
Metode:      Non-intrusive · NIST SP 800-115
Grade:       F · Skor 78/100  (color #CC2222 weight 500)

EXPORT GRID (2×2, gap 12px):
Each card: bg #111111 border 0.5px #2A2A2A radius 10px padding 20px
hover: border #CC2222

Card 1 — "Laporan PDF lengkap":
Icon FilePdf 24px #F87171 on bg #1F0808 circle 40px radius 50%
Desc: "Skor, semua indikator, rekomendasi + contoh konfigurasi.
Cocok untuk dokumen resmi dan lampiran surat dinas."
Tag: "Tim teknis + pejabat" muted
Button "Unduh PDF" full width 36px border 0.5px #CC2222
text #CC2222 radius 6px hover bg #CC2222 text white

Card 2 — "Ringkasan eksekutif":
Icon FileText #60A5FA on #080F1F circle
Desc: "1 halaman: grade, 3 temuan utama, langkah tindak lanjut.
Untuk Kepala Dinas dan pejabat non-teknis."
Tag: "Kepala Dinas / Pejabat"

Card 3 — "Data CSV teknis":
Icon Table #4ADE80 on #0A1F0F circle
Desc: "Semua nilai indikator dalam format CSV.
Untuk tim teknis yang ingin memproses data lebih lanjut."
Tag: "Developer / Admin server"

Card 4 — "Template responsible disclosure":
Icon Envelope #FACC15 on #1A1500 circle
Desc: "Draf surat pemberitahuan temuan ke pengelola website
sesuai panduan BSSN dan kebijakan vulnerability disclosure."
Tag: "Manajer / CSIRT"

INFO STRIP (margin-top 20px, bg #080F1F, border 0.5px #1A2A4A,
radius 6px, padding 12px 16px):
Icon Info 14px #60A5FA + text 12px #60A5FA:
"Laporan tidak mengandung informasi yang dapat disalahgunakan.
Dirancang sesuai prinsip responsible disclosure."


================================================================
BAGIAN 4 — KOMPONEN REUSABLE
================================================================


----------------------------------------------------------------
KOMPONEN A — Security Grade Badge
----------------------------------------------------------------

5 variants: A+ / A / B / C / F
Size: 180×110px, radius 10px, padding 16px 20px
Auto layout: vertical center, gap 4px.
Create as Figma component set, property "Grade".

Grade letter: 52px 500 Space Grotesk
Domain: 11px JetBrains Mono below
Score: 11px secondary below domain
Label strip: 10px uppercase letter-spacing 0.08em

A+: bg #0A1F0F  border #1A4A1A  text #4ADE80  label "Sangat aman"
A:  bg #0A1F0F  border #1A4A1A  text #86EFAC  label "Aman"
B:  bg #080F1F  border #1A2A4A  text #93C5FD  label "Cukup aman"
C:  bg #1A1500  border #3D3500  text #FDE047  label "Perlu perhatian"
F:  bg #1F0808  border #5C1515  text #CC2222  label "Kritis"
    + red glow shadow: 0 0 16px rgba(204,34,34,0.3)


----------------------------------------------------------------
KOMPONEN B — Indicator Row
----------------------------------------------------------------

3 states: Pass / Fail / Warn
Full width, min-height 52px, padding 12px 16px, radius 8px.
bg #111111, border 0.5px #2A2A2A.
LEFT ACCENT BORDER 2px.
Figma component set, property "State".

Pass: left-border #4ADE80 · badge bg #0A1F0F text #4ADE80  "Ada & aktif"
Fail: left-border #CC2222 · badge bg #1F0808 text #F87171  "Tidak ada"
Warn: left-border #FACC15 · badge bg #1A1500 text #FACC15  "Perlu perbaikan"

Left content (auto layout vertical gap 2px):
  Name: 13px 500 #F0F0EE
  Description: 12px #888884

Right content: status badge 22px radius 4px JetBrains Mono 11px


----------------------------------------------------------------
KOMPONEN C — Recommendation Card
----------------------------------------------------------------

3 priority × 2 sub-variant (with/without code) = 6 total.
Figma component: property "Priority" + boolean "HasCode".
Full width, radius 10px, bg #111111, border 0.5px #2A2A2A,
overflow hidden.

LEFT BORDER ACCENT 3px:
Kritis: #CC2222  |  Sedang: #FACC15  |  Rendah: #60A5FA

TOP SECTION (padding 14px 20px, border-bottom 0.5px #1A1A1A):
  Priority badge + title 15px 500 + OWASP pill

BODY SECTION (padding 16px 20px):
  Explanation 13px #888884 line-height 1.7
  Code block (when HasCode = true):
    bg #0A0A0A border 0.5px #1A1A1A radius 6px padding 12px 16px
    font JetBrains Mono 12px color #4ADE80
    "Salin" button top-right 11px #555552


----------------------------------------------------------------
KOMPONEN D — Step Indicator
----------------------------------------------------------------

Reusable top step bar used on screens 2, 3, 4.
Height 36px, bg #111111, border-bottom 0.5px #2A2A2A.
Auto layout horizontal, gap 8px, padding 0 80px, align center.

3 steps + 2 arrows between them.
Each step: JetBrains Mono 11px, radius 4px, padding 4px 12px.

Active: bg #CC2222 text #FFFFFF
Inactive: bg transparent text #555552
Arrow "→": 12px #2A2A2A between steps

Figma: create component set, property "ActiveStep" (1/2/3).


================================================================
BAGIAN 5 — CHECKLIST SEBELUM EXPORT KE DEVELOPER
================================================================

Pastikan semua ini sudah ada sebelum handoff:

[ ] Color styles tersimpan sebagai Figma Local Variables
[ ] Text styles (H1–H4, Body, Caption, Mono) tersimpan
[ ] Semua komponen (A–D) ada di halaman "Components"
[ ] Tiap komponen punya variant lengkap + auto layout
[ ] Semua screen pakai komponen dari library (bukan manual)
[ ] Frame tiap screen: 1440px, grid 12-col aktif
[ ] Prototype connections antar screen sudah dibuat
[ ] Hover states dibuat sebagai variant "State=Hover"
[ ] Exported assets (icon, logo) tersedia di halaman "Assets"
[ ] Semua teks memenuhi WCAG AA (contrast ratio min 4.5:1)


================================================================
END OF PROMPT KIT — NeuralSpeculo Figma UI/UX
================================================================