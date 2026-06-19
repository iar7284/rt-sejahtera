import { useState } from "react";

type PageId = "beranda" | "login" | "dashboard-warga" | "laporan-keuangan" | "panel-admin" | "rekap-admin";

const pageLabels: Record<PageId, string> = {
  beranda: "Beranda",
  login: "Login",
  "dashboard-warga": "Dashboard Warga",
  "laporan-keuangan": "Keuangan RT",
  "panel-admin": "Panel Admin",
  "rekap-admin": "Rekap Admin",
};

export default function App() {
  const [page, setPage] = useState<PageId>("beranda");

  return (
    <div>
      {/* PROTO BAR */}
      <div className="proto-bar">
        <div className="proto-bar-title">🏘️ RT Sejahtera</div>
        <span>· Mockup Interaktif</span>
        <div className="nav-pills">
          {(Object.entries(pageLabels) as [PageId, string][]).map(([id, label]) => (
            <div
              key={id}
              className={`pill${page === id ? " active" : ""}`}
              onClick={() => setPage(id)}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      <div className="frame-wrap">
        {/* PAGE 1: BERANDA */}
        <div className={`page${page === "beranda" ? " active" : ""}`}>
          <BerandaPage onNavigate={setPage} />
        </div>

        {/* PAGE 2: LOGIN */}
        <div className={`page${page === "login" ? " active" : ""}`}>
          <LoginPage onNavigate={setPage} />
        </div>

        {/* PAGE 3: DASHBOARD WARGA */}
        <div className={`page${page === "dashboard-warga" ? " active" : ""}`}>
          <DashboardWargaPage onNavigate={setPage} />
        </div>

        {/* PAGE 4: LAPORAN KEUANGAN */}
        <div className={`page${page === "laporan-keuangan" ? " active" : ""}`}>
          <KeuanganPage onNavigate={setPage} />
        </div>

        {/* PAGE 5: PANEL ADMIN */}
        <div className={`page${page === "panel-admin" ? " active" : ""}`}>
          <PanelAdminPage onNavigate={setPage} />
        </div>

        {/* PAGE 6: REKAP ADMIN */}
        <div className={`page${page === "rekap-admin" ? " active" : ""}`}>
          <RekapAdminPage onNavigate={setPage} />
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   BERANDA PAGE
   ============================================================ */
function BerandaPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      <div className="device-label">Halaman 1 · Beranda Publik (Desktop)</div>
      <div className="device desktop">
        <div className="topnav">
          <div className="logo">
            <div className="logo-dot"></div>RT Sejahtera
          </div>
          <div className="nav-links">
            <div className="nav-link cur">Beranda</div>
            <div className="nav-link">Keuangan RT</div>
            <div className="nav-link">Pengumuman</div>
          </div>
          <button className="nav-btn" onClick={() => onNavigate("login")}>
            Masuk →
          </button>
        </div>

        <div className="hero">
          <div className="hero-tag">RT 05 / RW 03 · Kelurahan Bintaro</div>
          <div className="hero-title">
            Selamat Datang di Portal
            <br />
            Warga RT Sejahtera
          </div>
          <div className="hero-sub">
            Informasi lingkungan, pengumuman penting, dan laporan keuangan RT — transparan untuk
            semua warga.
          </div>
          <div className="info-chips">
            <div className="info-chip">
              🏠 <strong>48</strong> Unit Rumah
            </div>
            <div className="info-chip">
              ✅ <strong>82%</strong> Iuran Terkumpul Bulan Ini
            </div>
            <div className="info-chip">
              📅 Iuran: <strong>Rp 50.000 / bln</strong>
            </div>
          </div>
        </div>

        <div
          style={{
            padding: 24,
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: 20,
          }}
        >
          {/* LEFT: PENGUMUMAN */}
          <div>
            <div className="pg-title" style={{ fontSize: 15, marginBottom: 14 }}>
              📢 Pengumuman Terbaru
            </div>
            <div className="anc-card penting">
              <div className="anc-tag" style={{ color: "var(--color-red)" }}>
                🔴 Penting
              </div>
              <div className="anc-title">
                Kerja Bakti Bersih Lingkungan – Minggu 23 Juni 2025
              </div>
              <div className="anc-body">
                Seluruh warga diharapkan hadir pukul 07.00 WIB. Bawa perlengkapan kebersihan
                masing-masing. Konsumsi disediakan RT.
              </div>
              <div className="anc-date">Diposting 15 Jun 2025 oleh Admin RT</div>
            </div>
            <div className="anc-card">
              <div className="anc-tag" style={{ color: "var(--color-teal)" }}>
                🟢 Informasi
              </div>
              <div className="anc-title">
                Jadwal Pemadaman Listrik PLN – 18 Jun 2025
              </div>
              <div className="anc-body">
                PLN akan melakukan pemeliharaan jaringan. Pemadaman berlangsung pukul 09.00–13.00
                WIB untuk blok A–D.
              </div>
              <div className="anc-date">Diposting 14 Jun 2025</div>
            </div>
            <div className="anc-card">
              <div className="anc-tag" style={{ color: "var(--color-amber)" }}>
                🟡 Kegiatan
              </div>
              <div className="anc-title">
                Arisan PKK – Kamis, 20 Juni 2025
              </div>
              <div className="anc-body">
                Arisan rutin PKK RT 05 akan diadakan di rumah Ibu Sari, No. 12. Dimulai pukul 15.00
                WIB.
              </div>
              <div className="anc-date">Diposting 12 Jun 2025</div>
            </div>
          </div>

          {/* RIGHT: QUICK INFO */}
          <div>
            <div className="pg-title" style={{ fontSize: 15, marginBottom: 14 }}>
              💰 Ringkasan Keuangan Bulan Ini
            </div>
            <div className="card" style={{ marginBottom: 14 }}>
              <div className="stat-label">Total Pemasukan</div>
              <div className="stat-val" style={{ color: "var(--color-green)" }}>
                Rp 2.400.000
              </div>
              <div className="stat-sub">dari target Rp 2.400.000</div>
              <div className="section-divider"></div>
              <div className="stat-label">Total Pengeluaran</div>
              <div className="stat-val" style={{ color: "var(--color-red)" }}>
                Rp 1.850.000
              </div>
              <div className="stat-sub">Kebersihan, keamanan, operasional</div>
              <div className="section-divider"></div>
              <div className="stat-label">Saldo Kas</div>
              <div className="stat-val" style={{ color: "var(--color-teal)" }}>
                Rp 3.750.000
              </div>
              <div className="stat-sub">Akumulasi s/d Juni 2025</div>
            </div>
            <div className="card">
              <div className="stat-label" style={{ marginBottom: 10 }}>
                Kontak Pengurus RT
              </div>
              <div style={{ fontSize: 13, color: "var(--color-text)", marginBottom: 6 }}>
                👤 <strong>Bapak Ahmad Subandi</strong>
              </div>
              <div style={{ fontSize: 12, color: "var(--color-gray4)", marginBottom: 3 }}>
                📞 Ketua RT · 0812-3456-7890
              </div>
              <div style={{ fontSize: 13, color: "var(--color-text)", marginTop: 10, marginBottom: 6 }}>
                👤 <strong>Ibu Sri Wahyuni</strong>
              </div>
              <div style={{ fontSize: 12, color: "var(--color-gray4)" }}>
                📞 Sekretaris · 0813-9876-5432
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   LOGIN PAGE
   ============================================================ */
function LoginPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      <div className="device-label">Halaman 2 · Login Warga / Admin</div>
      <div className="device desktop" style={{ display: "flex", alignItems: "stretch", minHeight: 580 }}>
        {/* LEFT PANEL */}
        <div
          style={{
            flex: 1,
            background: "linear-gradient(160deg,var(--color-navy),#1A4A6E)",
            padding: "48px 40px",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-teal-l)",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            RT 05 / RW 03
          </div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: 28,
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: 14,
            }}
          >
            Portal Warga
            <br />
            RT Sejahtera
          </div>
          <div
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,.6)",
              lineHeight: 1.6,
            }}
          >
            Masuk untuk melaporkan pembayaran iuran, melihat riwayat, dan mendapatkan informasi
            terbaru lingkungan Anda.
          </div>
          <div
            style={{
              marginTop: 32,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 12.5,
                color: "rgba(255,255,255,.7)",
              }}
            >
              <span style={{ color: "var(--color-teal-l)" }}>✓</span> Lapor pembayaran iuran kapan
              saja
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 12.5,
                color: "rgba(255,255,255,.7)",
              }}
            >
              <span style={{ color: "var(--color-teal-l)" }}>✓</span> Lihat riwayat dan status
              pembayaran
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 12.5,
                color: "rgba(255,255,255,.7)",
              }}
            >
              <span style={{ color: "var(--color-teal-l)" }}>✓</span> Pantau keuangan RT secara
              transparan
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div
          style={{
            flex: 1,
            padding: "48px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            background: "var(--color-white)",
          }}
        >
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: 20,
              fontWeight: 800,
              color: "var(--color-navy)",
              marginBottom: 4,
            }}
          >
            Masuk ke Akun
          </div>
          <div style={{ fontSize: 13, color: "var(--color-gray4)", marginBottom: 28 }}>
            Gunakan nomor rumah dan password Anda
          </div>

          <div className="form-group">
            <label className="form-label">Nomor Rumah</label>
            <input className="form-control" type="text" value="No. 07" readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" defaultValue="••••••••" readOnly />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12.5,
                color: "var(--color-gray4)",
                cursor: "pointer",
              }}
            >
              <input type="checkbox" defaultChecked /> Ingat saya
            </label>
            <span
              style={{
                fontSize: 12.5,
                color: "var(--color-teal)",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Lupa password?
            </span>
          </div>

          <button
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: 11 }}
            onClick={() => onNavigate("dashboard-warga")}
          >
            Masuk →
          </button>

          <div
            style={{
              textAlign: "center",
              marginTop: 16,
              fontSize: 12,
              color: "var(--color-gray4)",
            }}
          >
            Admin RT?{" "}
            <span
              style={{ color: "var(--color-teal)", fontWeight: 600, cursor: "pointer" }}
              onClick={() => onNavigate("panel-admin")}
            >
              Masuk sebagai Admin
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   DASHBOARD WARGA PAGE
   ============================================================ */
function DashboardWargaPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      <div className="device-label">Halaman 3 · Dashboard Warga (setelah login)</div>
      <div className="device desktop">
        <div className="topnav">
          <div className="logo">
            <div className="logo-dot"></div>RT Sejahtera
          </div>
          <div className="nav-links">
            <div className="nav-link">Beranda</div>
            <div className="nav-link">Keuangan RT</div>
            <div className="nav-link">Pengumuman</div>
          </div>
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span style={{ fontSize: 13, color: "var(--color-gray4)" }}>
              🏠 No. 07 · Budi Santoso
            </span>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => onNavigate("beranda")}
            >
              Keluar
            </button>
          </div>
        </div>

        <div className="app-layout">
          <div className="sidebar">
            <div className="sidebar-logo">
              RT <span>Sejahtera</span>
            </div>
            <div className="s-link cur">
              <span className="s-icon">📊</span> Dashboard
            </div>
            <div className="s-link">
              <span className="s-icon">💳</span> Lapor Bayar
            </div>
            <div className="s-link">
              <span className="s-icon">📋</span> Riwayat
            </div>
            <div className="s-link" onClick={() => onNavigate("laporan-keuangan")}>
              <span className="s-icon">💰</span> Keuangan RT
            </div>
            <div className="s-link">
              <span className="s-icon">📢</span> Pengumuman
            </div>
            <div
              style={{
                marginTop: "auto",
                paddingTop: 16,
                borderTop: "1px solid rgba(255,255,255,.1)",
              }}
            >
              <div className="s-link" onClick={() => onNavigate("beranda")}>
                <span className="s-icon">🚪</span> Keluar
              </div>
            </div>
          </div>

          <div className="main-content">
            {/* GREETING */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 20,
              }}
            >
              <div>
                <div className="pg-title">Selamat datang, Budi 👋</div>
                <div className="pg-sub">No. 07 · Iuran bulanan: Rp 50.000</div>
              </div>
              <button className="btn btn-primary">+ Lapor Pembayaran</button>
            </div>

            {/* STAT CARDS */}
            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-label">Status Bulan Ini</div>
                <div className="stat-val" style={{ fontSize: 18, color: "var(--color-green)" }}>
                  ✅ Lunas
                </div>
                <div className="stat-sub">Juni 2025</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Sudah Bayar (2025)</div>
                <div className="stat-val">5 bln</div>
                <div className="stat-sub">Jan – Mei sudah lunas</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Tunggakan</div>
                <div className="stat-val" style={{ color: "var(--color-green)" }}>
                  Rp 0
                </div>
                <div className="stat-sub">Tidak ada tunggakan</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Total Dibayar 2025</div>
                <div className="stat-val">Rp 300rb</div>
                <div className="stat-sub">6 bulan × Rp 50.000</div>
              </div>
            </div>

            {/* MONTH GRID + HISTORY */}
            <div className="row">
              <div className="col">
                <div className="card">
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>
                    Status Iuran 2025
                  </div>
                  <div className="month-grid">
                    {["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"].map((m) => (
                      <div key={m} className="month-cell mc-lunas">
                        {m}
                        <br />✓
                      </div>
                    ))}
                    {["Jul", "Agu", "Sep", "Okt", "Nov", "Des"].map((m) => (
                      <div key={m} className="month-cell mc-belum">
                        {m}
                        <br />–
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 12, fontSize: 11, color: "var(--color-gray4)" }}>
                    <span>
                      <span style={{ color: "var(--color-green)" }}>■</span> Lunas
                    </span>
                    <span>
                      <span style={{ color: "var(--color-amber)" }}>■</span> Menunggu
                    </span>
                    <span>
                      <span style={{ color: "var(--color-gray3)" }}>■</span> Belum
                    </span>
                  </div>
                </div>
              </div>
              <div className="col">
                <div className="card">
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>
                    Riwayat Pembayaran
                  </div>
                  <div className="timeline">
                    <div className="tl-item">
                      <div className="tl-dot tl-dot-green">✓</div>
                      <div className="tl-body">
                        <div className="tl-title">Juni 2025 – Rp 50.000</div>
                        <div className="tl-sub">Dikonfirmasi Admin · 3 Jun 2025</div>
                      </div>
                    </div>
                    <div className="tl-item">
                      <div className="tl-dot tl-dot-green">✓</div>
                      <div className="tl-body">
                        <div className="tl-title">Mei 2025 – Rp 50.000</div>
                        <div className="tl-sub">Dikonfirmasi Admin · 2 Mei 2025</div>
                      </div>
                    </div>
                    <div className="tl-item">
                      <div className="tl-dot tl-dot-green">✓</div>
                      <div className="tl-body">
                        <div className="tl-title">Apr 2025 – Rp 50.000</div>
                        <div className="tl-sub">Dikonfirmasi Admin · 1 Apr 2025</div>
                      </div>
                    </div>
                    <div className="tl-item">
                      <div className="tl-dot tl-dot-gray">·</div>
                      <div className="tl-body">
                        <div className="tl-title" style={{ color: "var(--color-gray4)" }}>
                          Mar 2025 – Rp 50.000
                        </div>
                        <div className="tl-sub">Dikonfirmasi Admin · 4 Mar 2025</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* LAPOR BAYAR FORM */}
            <div className="card" style={{ marginTop: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
                💳 Lapor Pembayaran Baru
              </div>
              <div className="row">
                <div className="col">
                  <div className="form-group">
                    <label className="form-label">Bulan yang dibayar</label>
                    <select className="form-control">
                      <option>Juli 2025</option>
                      <option>Agustus 2025</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Jumlah Dibayar</label>
                    <input className="form-control" type="text" value="Rp 50.000" readOnly />
                  </div>
                </div>
                <div className="col">
                  <div className="form-group">
                    <label className="form-label">Upload Bukti Transfer</label>
                    <div className="upload-area">
                      📎 Klik untuk upload foto / screenshot
                      <br />
                      <span style={{ fontSize: 11 }}>JPG, PNG, PDF · Maks 5 MB</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Catatan (opsional)</label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="cth: transfer via BCA, 3 Jul 2025"
                />
              </div>
              <button className="btn btn-primary">Kirim Laporan</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   KEUANGAN PAGE
   ============================================================ */
function KeuanganPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      <div className="device-label">Halaman 4 · Laporan Keuangan RT (Warga & Publik)</div>
      <div className="device desktop">
        <div className="topnav">
          <div className="logo">
            <div className="logo-dot"></div>RT Sejahtera
          </div>
          <div className="nav-links">
            <div className="nav-link" onClick={() => onNavigate("beranda")}>
              Beranda
            </div>
            <div className="nav-link cur">Keuangan RT</div>
            <div className="nav-link">Pengumuman</div>
          </div>
          <button
            className="nav-btn"
            style={{ marginLeft: "auto" }}
            onClick={() => onNavigate("login")}
          >
            Masuk →
          </button>
        </div>

        <div style={{ padding: 28 }}>
          <div className="pg-title">📊 Laporan Keuangan RT</div>
          <div className="pg-sub">
            Transparansi pemasukan dan pengeluaran kas RT 05 — dipublish setiap akhir bulan oleh
            pengurus.
          </div>

          {/* FILTER BULAN */}
          <div className="filter-row">
            {["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu"].map((m, i) => (
              <div key={m} className={`filter-chip${i === 5 ? " on" : ""}`}>
                {m}
              </div>
            ))}
          </div>

          {/* SUMMARY TOP */}
          <div className="stat-grid" style={{ gridTemplateColumns: "repeat(3,1fr)", marginBottom: 20 }}>
            <div className="stat-card">
              <div className="stat-label">Pemasukan Juni</div>
              <div className="stat-val" style={{ color: "var(--color-green)" }}>
                Rp 2.400.000
              </div>
              <div className="stat-sub">48 rumah × Rp 50.000</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Pengeluaran Juni</div>
              <div className="stat-val" style={{ color: "var(--color-red)" }}>
                Rp 1.850.000
              </div>
              <div className="stat-sub">5 pos pengeluaran</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Saldo Akhir Bulan</div>
              <div className="stat-val" style={{ color: "var(--color-teal)" }}>
                Rp 3.750.000
              </div>
              <div className="stat-sub">Termasuk saldo bulan lalu</div>
            </div>
          </div>

          <div className="row">
            {/* CHART MOCK */}
            <div className="col" style={{ flex: 1.5 }}>
              <div className="card">
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                  Grafik 6 Bulan Terakhir
                </div>
                <div style={{ fontSize: 11, color: "var(--color-gray4)", marginBottom: 10 }}>
                  Pemasukan vs Pengeluaran (× Rp 1.000)
                </div>
                <div className="chart-mock">
                  {["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"].map((m, i) => (
                    <div key={m} className="bar-wrap">
                      <div
                        className="bar bar-in"
                        style={{ height: `${[62, 70, 58, 80, 75, 100][i]}%` }}
                      ></div>
                      <div className="bar-lbl">{m}</div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    marginTop: 10,
                    fontSize: 11,
                    color: "var(--color-gray4)",
                  }}
                >
                  <span>
                    <span style={{ color: "var(--color-teal)" }}>■</span> Pemasukan
                  </span>
                  <span>
                    <span style={{ color: "var(--color-amber)" }}>■</span> Pengeluaran
                  </span>
                </div>
              </div>
            </div>

            {/* RINCIAN PENGELUARAN */}
            <div className="col">
              <div className="card">
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
                  Rincian Pengeluaran Juni
                </div>
                {[
                  { label: "Keamanan (Satpam)", amount: "Rp 800rb", pct: 80, color: "var(--color-teal)" },
                  { label: "Kebersihan", amount: "Rp 500rb", pct: 50, color: "var(--color-amber)" },
                  { label: "Operasional", amount: "Rp 300rb", pct: 30, color: "var(--color-navy)" },
                  { label: "Perbaikan Fasilitas", amount: "Rp 250rb", pct: 25, color: "var(--color-red)" },
                ].map((item) => (
                  <div className="keu-bar-row" key={item.label}>
                    <div className="keu-bar-label">
                      <span>{item.label}</span>
                      <span style={{ fontWeight: 700 }}>{item.amount}</span>
                    </div>
                    <div className="keu-bar-track">
                      <div
                        className="keu-bar-fill"
                        style={{ width: `${item.pct}%`, background: item.color }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DETAIL TABLE */}
          <div className="card" style={{ marginTop: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
              Detail Transaksi Juni 2025
            </div>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Keterangan</th>
                  <th>Jenis</th>
                  <th style={{ textAlign: "right" }}>Jumlah</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2 Jun</td>
                  <td>Iuran Warga – Blok A (20 rumah)</td>
                  <td>
                    <span className="badge badge-green">Pemasukan</span>
                  </td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: "var(--color-green)" }}>
                    + Rp 1.000.000
                  </td>
                </tr>
                <tr>
                  <td>3 Jun</td>
                  <td>Iuran Warga – Blok B (16 rumah)</td>
                  <td>
                    <span className="badge badge-green">Pemasukan</span>
                  </td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: "var(--color-green)" }}>
                    + Rp 800.000
                  </td>
                </tr>
                <tr>
                  <td>5 Jun</td>
                  <td>Bayar Gaji Satpam</td>
                  <td>
                    <span className="badge badge-red">Pengeluaran</span>
                  </td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: "var(--color-red)" }}>
                    – Rp 800.000
                  </td>
                </tr>
                <tr>
                  <td>7 Jun</td>
                  <td>Iuran Warga – Blok C (12 rumah)</td>
                  <td>
                    <span className="badge badge-green">Pemasukan</span>
                  </td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: "var(--color-green)" }}>
                    + Rp 600.000
                  </td>
                </tr>
                <tr>
                  <td>10 Jun</td>
                  <td>Biaya Kebersihan & Angkut Sampah</td>
                  <td>
                    <span className="badge badge-red">Pengeluaran</span>
                  </td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: "var(--color-red)" }}>
                    – Rp 500.000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   PANEL ADMIN PAGE
   ============================================================ */
function PanelAdminPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      <div className="device-label">Halaman 5 · Panel Admin – Verifikasi & Input Keuangan</div>
      <div className="device desktop">
        <div className="app-layout">
          <div className="sidebar">
            <div className="sidebar-logo">
              Admin <span>RT</span>
            </div>
            <div className="s-link cur">
              <span className="s-icon">📊</span> Dashboard
            </div>
            <div className="s-link" onClick={() => onNavigate("rekap-admin")}>
              <span className="s-icon">✅</span> Verifikasi Bayar{" "}
              <span className="s-badge">3</span>
            </div>
            <div className="s-link">
              <span className="s-icon">🏠</span> Data Warga
            </div>
            <div className="s-link">
              <span className="s-icon">💰</span> Input Keuangan
            </div>
            <div className="s-link">
              <span className="s-icon">📢</span> Pengumuman
            </div>
            <div className="s-link">
              <span className="s-icon">🔔</span> Reminder
            </div>
            <div
              style={{
                marginTop: "auto",
                paddingTop: 16,
                borderTop: "1px solid rgba(255,255,255,.1)",
              }}
            >
              <div className="s-link" onClick={() => onNavigate("beranda")}>
                <span className="s-icon">🚪</span> Keluar
              </div>
            </div>
          </div>

          <div className="main-content">
            <div className="pg-title">Dashboard Admin</div>
            <div className="pg-sub">Ringkasan kondisi iuran & keuangan RT bulan ini.</div>

            {/* STAT CARDS */}
            <div className="stat-grid" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
              <div className="stat-card">
                <div className="stat-label">Total Warga</div>
                <div className="stat-val">48</div>
                <div className="stat-sub">Unit hunian aktif</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Sudah Lunas</div>
                <div className="stat-val" style={{ color: "var(--color-green)" }}>
                  39
                </div>
                <div className="stat-sub">81% dari total warga</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Belum Bayar</div>
                <div className="stat-val" style={{ color: "var(--color-red)" }}>
                  6
                </div>
                <div className="stat-sub">Perlu di-reminder</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Menunggu Verifikasi</div>
                <div className="stat-val" style={{ color: "var(--color-amber)" }}>
                  3
                </div>
                <div className="stat-sub">Perlu dikonfirmasi</div>
              </div>
            </div>

            {/* VERIFIKASI MASUK */}
            <div className="card" style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 14 }}>
                  ⏳ Menunggu Verifikasi (3)
                </div>
                <div className="badge badge-amber">Perlu Tindakan</div>
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>No. Rumah</th>
                    <th>Nama Warga</th>
                    <th>Bulan</th>
                    <th>Jumlah</th>
                    <th>Bukti</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { rumah: "No. 12", nama: "Hendra Kusuma", bulan: "Juni 2025" },
                    { rumah: "No. 23", nama: "Dewi Rahayu", bulan: "Juni 2025" },
                    { rumah: "No. 37", nama: "Rudi Hartono", bulan: "Mei 2025" },
                  ].map((w) => (
                    <tr key={w.rumah}>
                      <td>
                        <strong>{w.rumah}</strong>
                      </td>
                      <td>{w.nama}</td>
                      <td>{w.bulan}</td>
                      <td>Rp 50.000</td>
                      <td>
                        <span
                          style={{
                            fontSize: 12,
                            color: "var(--color-teal)",
                            cursor: "pointer",
                          }}
                        >
                          📎 Lihat
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-primary btn-sm"
                          style={{ marginRight: 5 }}
                        >
                          ✓ Konfirmasi
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          style={{ color: "var(--color-red)", borderColor: "var(--color-red)" }}
                        >
                          ✗ Tolak
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* INPUT KEUANGAN */}
            <div className="card">
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
                💰 Input Transaksi Keuangan
              </div>
              <div className="row">
                <div className="col">
                  <div className="form-group">
                    <label className="form-label">Jenis Transaksi</label>
                    <select className="form-control">
                      <option>Pemasukan</option>
                      <option>Pengeluaran</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Keterangan</label>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="cth: Bayar gaji satpam Juni"
                    />
                  </div>
                </div>
                <div className="col">
                  <div className="form-group">
                    <label className="form-label">Bulan & Tahun</label>
                    <input className="form-control" type="text" defaultValue="Juni 2025" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Jumlah (Rp)</label>
                    <input className="form-control" type="text" placeholder="800000" />
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-primary">Simpan Transaksi</button>
                <button
                  className="btn btn-outline"
                  style={{ color: "var(--color-green)", borderColor: "var(--color-green)" }}
                >
                  🌐 Publish Laporan Bulan Ini
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   REKAP ADMIN PAGE
   ============================================================ */
function RekapAdminPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      <div className="device-label">Halaman 6 · Rekap & Tracking Pembayaran (Admin)</div>
      <div className="device desktop">
        <div className="app-layout">
          <div className="sidebar">
            <div className="sidebar-logo">
              Admin <span>RT</span>
            </div>
            <div className="s-link" onClick={() => onNavigate("panel-admin")}>
              <span className="s-icon">📊</span> Dashboard
            </div>
            <div className="s-link cur">
              <span className="s-icon">✅</span> Verifikasi Bayar{" "}
              <span className="s-badge">3</span>
            </div>
            <div className="s-link">
              <span className="s-icon">🏠</span> Data Warga
            </div>
            <div className="s-link">
              <span className="s-icon">💰</span> Input Keuangan
            </div>
            <div className="s-link">
              <span className="s-icon">📢</span> Pengumuman
            </div>
            <div className="s-link">
              <span className="s-icon">🔔</span> Reminder
            </div>
            <div
              style={{
                marginTop: "auto",
                paddingTop: 16,
                borderTop: "1px solid rgba(255,255,255,.1)",
              }}
            >
              <div className="s-link" onClick={() => onNavigate("beranda")}>
                <span className="s-icon">🚪</span> Keluar
              </div>
            </div>
          </div>

          <div className="main-content">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 20,
              }}
            >
              <div>
                <div className="pg-title">Rekap Iuran Semua Warga</div>
                <div className="pg-sub">Status pembayaran per rumah — Juni 2025</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-outline btn-sm">🔔 Kirim Reminder</button>
                <button className="btn btn-primary btn-sm">⬇ Export Excel</button>
              </div>
            </div>

            {/* FILTER */}
            <div className="filter-row">
              <div className="filter-chip on">Semua</div>
              <div className="filter-chip">Lunas</div>
              <div className="filter-chip">Menunggu</div>
              <div className="filter-chip">Belum Bayar</div>
            </div>

            {/* PROGRESS BAR */}
            <div className="card-sm" style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 12,
                  marginBottom: 6,
                }}
              >
                <span style={{ fontWeight: 600 }}>Progres Iuran Juni 2025</span>
                <span style={{ color: "var(--color-green)", fontWeight: 700 }}>
                  39 / 48 lunas (81%)
                </span>
              </div>
              <div className="keu-bar-track" style={{ height: 12 }}>
                <div
                  className="keu-bar-fill"
                  style={{
                    width: "81%",
                    background: "var(--color-teal)",
                    height: "100%",
                    borderRadius: 4,
                  }}
                ></div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  marginTop: 8,
                  fontSize: 11,
                  color: "var(--color-gray4)",
                }}
              >
                <span>
                  ✅ <strong style={{ color: "var(--color-green)" }}>39</strong> Lunas
                </span>
                <span>
                  ⏳ <strong style={{ color: "var(--color-amber)" }}>3</strong> Menunggu
                </span>
                <span>
                  ❌ <strong style={{ color: "var(--color-red)" }}>6</strong> Belum Bayar
                </span>
              </div>
            </div>

            {/* TABLE */}
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>No. Rumah</th>
                    <th>Nama Warga</th>
                    <th>Iuran/bln</th>
                    <th>Jan</th>
                    <th>Feb</th>
                    <th>Mar</th>
                    <th>Apr</th>
                    <th>Mei</th>
                    <th>Jun</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      rumah: "No. 01",
                      nama: "Ahmad Subandi",
                      bulan: ["green","green","green","green","green","green"] as const,
                      aksi: "–",
                    },
                    {
                      rumah: "No. 07",
                      nama: "Budi Santoso",
                      bulan: ["green","green","green","green","green","green"] as const,
                      aksi: "–",
                    },
                    {
                      rumah: "No. 12",
                      nama: "Hendra Kusuma",
                      bulan: ["green","green","green","green","green","amber"] as const,
                      aksi: "verifikasi",
                    },
                    {
                      rumah: "No. 19",
                      nama: "Siti Aminah",
                      bulan: ["green","green","green","red","green","red"] as const,
                      aksi: "reminder",
                    },
                    {
                      rumah: "No. 24",
                      nama: "Joko Widiarso",
                      bulan: ["green","green","red","red","red","red"] as const,
                      aksi: "reminder",
                    },
                    {
                      rumah: "No. 31",
                      nama: "Maya Susanti",
                      bulan: ["green","green","green","green","green","amber"] as const,
                      aksi: "verifikasi",
                    },
                    {
                      rumah: "No. 45",
                      nama: "Bambang Suharto",
                      bulan: ["green","green","green","green","red","red"] as const,
                      aksi: "reminder",
                    },
                  ].map((w) => (
                    <tr key={w.rumah}>
                      <td>
                        <strong>{w.rumah}</strong>
                      </td>
                      <td>{w.nama}</td>
                      <td>Rp 50rb</td>
                      {w.bulan.map((b, i) => (
                        <td key={i}>
                          {b === "green" && <span className="badge badge-green">✓</span>}
                          {b === "amber" && <span className="badge badge-amber">⏳</span>}
                          {b === "red" && <span className="badge badge-red">✗</span>}
                        </td>
                      ))}
                      <td>
                        {w.aksi === "verifikasi" && (
                          <button className="btn btn-primary btn-sm">Verifikasi</button>
                        )}
                        {w.aksi === "reminder" && (
                          <button
                            className="btn btn-outline btn-sm"
                            style={{ color: "var(--color-red)", borderColor: "var(--color-red)" }}
                          >
                            🔔 Reminder
                          </button>
                        )}
                        {w.aksi === "–" && <span>–</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
