import React, { useState, useEffect } from 'react';
import {
  Flame,
  Download,
  Calendar,
  Trophy,
  Users,
  MapPin,
  Phone,
  X,
  ChevronRight,
  FileText,
  Clock,
  CheckCircle2,
  Compass,
  Menu,
  ShieldCheck,
  Award,
  ExternalLink,
  Tent,
} from 'lucide-react';

// Data lengkap mata lomba LENTERA III 2027
const LOMBA_LIST = [
  {
    id: 1,
    nama: 'Pionering Kreatif',
    kategori: 'Giat Prestasi',
    peserta: '3 Orang / Regu',
    waktu: 'Hari 2 • 08.00 - 11.00 WITA',
    lokasi: 'Arena A (Lapangan Timur)',
    deskripsi:
      'Pembuatan bangunan pionering (menara pandang / tiang bendera kreatif) menggunakan tongkat pramuka dan tali tanpa alat bantu paku, kawat, atau lem.',
    perlengkapan: [
      'Tongkat pramuka ukuran 160 cm (maks. 25 batang)',
      'Tali pramuka secukupnya',
      'Peluit & sarung tangan kerja (opsional)',
    ],
    aturan: [
      'Waktu pengerjaan maksimal 120 menit terhitung sejak peluit tanda mulai.',
      'Dilarang keras memotong tali atau tongkat di dalam arena lomba.',
      'Kriteria penilaian: Kekuatan konstruksi (35%), ketepatan simpul & ikatan (30%), kreativitas bentuk (20%), kerapian & kekompakan (15%).',
    ],
  },
  {
    id: 2,
    nama: 'LKBB Variasi & Formasi',
    kategori: 'Giat Prestasi',
    peserta: '8 Orang / Regu (termasuk Danton)',
    waktu: 'Hari 2 • 14.00 - 17.00 WITA',
    lokasi: 'Lapangan Utama',
    deskripsi:
      'Lomba Ketangkasan Baris-Berbaris dengan gerakan dasar PBB murni dilanjutkan penampilan variasi dan formasi bertema semangat Pramuka Penggalang.',
    perlengkapan: [
      'Seragam Pramuka lengkap sesuai SK Kwarnas',
      'Tanda peserta & nomor urut regu',
      'Aksesoris variasi yang aman dan rapi',
    ],
    aturan: [
      'Durasi tampil maksimal 7 menit per regu (termasuk masuk dan keluar arena).',
      'Danton wajib berada di kotak danton yang telah disediakan panitia.',
      'Menginjak atau melewati garis batas arena dikenakan pengurangan 10 poin per kejadian.',
    ],
  },
  {
    id: 3,
    nama: 'Semaphore & Sandi',
    kategori: 'Giat Wawasan',
    peserta: '2 Orang / Regu',
    waktu: 'Hari 3 • 08.00 - 10.00 WITA',
    lokasi: 'Arena B (Area Pohon Rindang)',
    deskripsi:
      'Ketangkasan menerima, mengirim, dan menerjemahkan berita berantai menggunakan bendera semaphore, sandi kotak, sandi angka, dan sandi rumput.',
    perlengkapan: [
      '2 pasang bendera semaphore standar',
      'Papan jalan (clipboard) & alat tulis hitam/biru',
      'Jam tangan analog (tanpa fitur pintar)',
    ],
    aturan: [
      'Dilarang membawa atau menggunakan alat komunikasi elektronik selama lomba.',
      'Jawaban wajib ditulis menggunakan huruf kapital yang jelas dan dapat dibaca.',
      'Kecepatan pengumpulan menjadi penentu jika terdapat nilai seri antar regu.',
    ],
  },
  {
    id: 4,
    nama: 'Pentas Seni Api Unggun',
    kategori: 'Giat Umum',
    peserta: 'Bebas (Perwakilan Regu)',
    waktu: 'Hari 3 • 20.00 - 22.30 WITA',
    lokasi: 'Panggung Api Unggun Utama',
    deskripsi:
      'Penampilan kreasi seni budaya, drama musikal, musikalisasi puisi, atau tari tradisional Nusantara pada malam puncak perkemahan.',
    perlengkapan: [
      'Kostum atau properti penampilan masing-masing regu',
      'File audio pengiring format MP3 dalam flashdisk',
    ],
    aturan: [
      'Durasi maksimal 5 menit per regu (termasuk persiapan properti panggung).',
      'Penampilan wajib menjunjung tinggi norma kesopanan dan tidak mengandung unsur SARA.',
      'Audio pengiring wajib dikumpulkan kepada panitia saat Technical Meeting.',
    ],
  },
  {
    id: 5,
    nama: 'Peta Pita & Kompas',
    kategori: 'Giat Wawasan',
    peserta: '3 Orang / Regu',
    waktu: 'Hari 2 • 10.30 - 12.00 WITA',
    lokasi: 'Jalur Penjelajahan',
    deskripsi:
      'Mengukur arah sudut kompas (azimuth & back azimuth) serta menuangkan tanda medan di sepanjang rute penjelajahan ke dalam peta pita secara akurat.',
    perlengkapan: [
      'Kompas bidik standar & penggaris busur',
      'Kertas peta pita (disediakan panitia)',
      'Papan jalan (clipboard) & pensil/bolpoin',
    ],
    aturan: [
      'Peserta wajib mengikuti jalur tanda jejak yang telah dipasang panitia.',
      'Penilaian meliputi ketepatan sudut kompas (40%), kelengkapan tanda medan (35%), dan kerapian gambar peta (25%).',
      'Batas waktu tempuh maksimal 60 menit.',
    ],
  },
  {
    id: 6,
    nama: 'Masak Rimba',
    kategori: 'Giat Umum',
    peserta: '4 Orang / Regu',
    waktu: 'Hari 3 • 10.30 - 12.30 WITA',
    lokasi: 'Arena Dapur Umum',
    deskripsi:
      'Tantangan memasak menu sehat bergaya berkemah dengan peralatan lapangan sederhana serta teknik menyalakan api yang aman dan ramah lingkungan.',
    perlengkapan: [
      'Peralatan masak lapangan (nesting/panci kecil)',
      'Bahan makanan mentah & bumbu alami',
      'Alat pemantik api & kantong sampah regu',
    ],
    aturan: [
      'Waktu memasak dan penyajian maksimal 90 menit.',
      'Wajib menjaga kebersihan area memasak sebelum dan sesudah lomba.',
      'Kriteria penilaian: Cita rasa (40%), kreativitas penyajian (25%), nilai gizi (20%), kebersihan (15%).',
    ],
  },
];

// Data rundown kegiatan 4 Hari 3 Malam
const JADWAL_PERKEMAHAN = {
  hari1: {
    judul: 'Kedatangan, Pembukaan & Malam Keakraban',
    tanggal: 'Hari Pertama',
    agenda: [
      { jam: '08.00 - 12.00', kegiatan: 'Registrasi Peserta, Daftar Ulang & Pendirian Tenda', lokasi: 'Sekretariat & Kavling Tenda' },
      { jam: '12.00 - 13.30', kegiatan: 'ISHOMA (Istirahat, Sholat, Makan Siang)', lokasi: 'Bumi Perkemahan' },
      { jam: '14.00 - 15.30', kegiatan: 'Upacara Pembukaan Resmi LENTERA III 2027', lokasi: 'Lapangan Upacara' },
      { jam: '16.00 - 17.30', kegiatan: 'Technical Meeting & Orientasi Arena Lomba', lokasi: 'Pendopo Utama' },
      { jam: '19.30 - 21.30', kegiatan: 'Malam Keakraban & Pengenalan Regu Peserta', lokasi: 'Panggung Utama' },
      { jam: '22.00 - 04.30', kegiatan: 'Istirahat Malam (Jam Malam Perkemahan)', lokasi: 'Tenda Regu' },
    ],
  },
  hari2: {
    judul: 'Giat Prestasi & Ketangkasan',
    tanggal: 'Hari Kedua',
    agenda: [
      { jam: '05.00 - 07.00', kegiatan: 'Ibadah Pagi, Senam Pramuka & Sarapan', lokasi: 'Lapangan Utama' },
      { jam: '07.30 - 08.00', kegiatan: 'Apel Pagi & Pengecekan Kehadiran Regu', lokasi: 'Lapangan Upacara' },
      { jam: '08.00 - 11.00', kegiatan: 'Lomba Pionering Kreatif', lokasi: 'Arena A (Lapangan Timur)' },
      { jam: '10.30 - 12.00', kegiatan: 'Lomba Peta Pita & Kompas', lokasi: 'Jalur Penjelajahan' },
      { jam: '14.00 - 17.00', kegiatan: 'Lomba LKBB Variasi & Formasi', lokasi: 'Lapangan Utama' },
      { jam: '20.00 - 21.30', kegiatan: 'Forum Penggalang & Wawasan Kebangsaan', lokasi: 'Pendopo Utama' },
    ],
  },
  hari3: {
    judul: 'Penjelajahan, Wawasan & Malam Api Unggun',
    tanggal: 'Hari Ketiga',
    agenda: [
      { jam: '05.00 - 07.30', kegiatan: 'Ibadah Pagi, Olahraga & Sarapan Bersama', lokasi: 'Bumi Perkemahan' },
      { jam: '08.00 - 10.00', kegiatan: 'Lomba Semaphore & Sandi', lokasi: 'Arena B (Area Rindang)' },
      { jam: '10.30 - 12.30', kegiatan: 'Lomba Masak Rimba', lokasi: 'Arena Dapur Umum' },
      { jam: '14.00 - 16.30', kegiatan: 'Penjelajahan Alam / Outbound Persaudaraan', lokasi: 'Jalur Bumi Perkemahan' },
      { jam: '17.00 - 19.30', kegiatan: 'Persiapan Kostum & Tata Panggung Malam Puncak', lokasi: 'Tenda Regu' },
      { jam: '20.00 - 22.30', kegiatan: 'Upacara Api Unggun & Pentas Seni Budaya', lokasi: 'Lapangan Utama' },
    ],
  },
  hari4: {
    judul: 'Bakti Sosial, Penutupan & Pengumuman Juara',
    tanggal: 'Hari Keempat',
    agenda: [
      { jam: '05.00 - 06.30', kegiatan: 'Ibadah Pagi & Sarapan Terakhir', lokasi: 'Bumi Perkemahan' },
      { jam: '06.30 - 08.00', kegiatan: 'Bakti Sosial & Operasi Semut (Bersih Area)', lokasi: 'Seluruh Area Kemah' },
      { jam: '08.30 - 10.30', kegiatan: 'Upacara Penutupan & Penyerahan Piala Juara', lokasi: 'Lapangan Upacara' },
      { jam: '10.30 - Selesai', kegiatan: 'Pembongkaran Tenda, Foto Bersama & Sayonara', lokasi: 'Bumi Perkemahan' },
    ],
  },
};

export default function App() {
  const [activeDay, setActiveDay] = useState('hari1');
  const [selectedKategori, setSelectedKategori] = useState('Semua');
  const [selectedLomba, setSelectedLomba] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notif, setNotif] = useState(null);

  // Target hari-H perkemahan LENTERA III 2027 (14 Agustus 2027 - Hari Pramuka)
  const [timeLeft, setTimeLeft] = useState({
    hari: 0,
    jam: 0,
    menit: 0,
    detik: 0,
  });

  useEffect(() => {
    const targetDate = new Date('2027-08-14T08:00:00+08:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        setTimeLeft({ hari: 0, jam: 0, menit: 0, detik: 0 });
        return;
      }

      setTimeLeft({
        hari: Math.floor(distance / (1000 * 60 * 60 * 24)),
        jam: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        menit: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        detik: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const showNotif = (pesan) => {
    setNotif(pesan);
    setTimeout(() => setNotif(null), 3500);
  };

  const kategoriList = ['Semua', 'Giat Prestasi', 'Giat Wawasan', 'Giat Umum'];
  const filteredLomba =
    selectedKategori === 'Semua'
      ? LOMBA_LIST
      : LOMBA_LIST.filter((item) => item.kategori === selectedKategori);

  const tabsHari = [
    { key: 'hari1', label: 'Hari 1' },
    { key: 'hari2', label: 'Hari 2' },
    { key: 'hari3', label: 'Hari 3' },
    { key: 'hari4', label: 'Hari 4' },
  ];

  const getBadgeStyle = (kategori) => {
    switch (kategori) {
      case 'Giat Prestasi':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Giat Wawasan':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      default:
        return 'bg-amber-50 text-amber-800 border-amber-300';
    }
  };

  const handleDownload = (namaBerkas) => {
    showNotif(`Menyiapkan unduhan: ${namaBerkas}. Ganti tautan dengan file PDF resmi panitia.`);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F2] text-stone-900 font-sans selection:bg-amber-300 selection:text-emerald-950 scroll-smooth">
      {/* Notifikasi Toast Resmi */}
      {notif && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-emerald-950 text-white border border-amber-400/60 px-4 py-3 rounded-lg shadow-xl flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-medium leading-relaxed">{notif}</p>
        </div>
      )}

      {/* 1. Navbar Resmi Sticky */}
      <nav className="sticky top-0 z-40 bg-emerald-950 text-white border-b-2 border-amber-500 shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo & Identitas */}
          <a href="#top" className="flex items-center gap-3 group">
            <span className="p-2 rounded-md bg-emerald-900 border border-amber-400/70 text-amber-400">
              <Compass className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <span className="font-extrabold tracking-wide text-base sm:text-lg text-white block">
                LENTERA <span className="text-amber-400">III</span> 2027
              </span>
              <span className="text-[10px] font-semibold text-emerald-200 uppercase tracking-widest hidden sm:block">
                Petunjuk Teknis Resmi
              </span>
            </div>
          </a>

          {/* Menu Navigasi Desktop */}
          <div className="hidden md:flex items-center gap-7 text-xs font-bold uppercase tracking-wider text-emerald-100">
            <a href="#tentang" className="hover:text-amber-400 transition">
              Tentang
            </a>
            <a href="#lomba" className="hover:text-amber-400 transition">
              Mata Lomba
            </a>
            <a href="#jadwal" className="hover:text-amber-400 transition">
              Rundown 4H3M
            </a>
            <a href="#berkas" className="hover:text-amber-400 transition">
              Berkas
            </a>
          </div>

          {/* Tombol CTA & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleDownload('Juknis_LENTERA_III_2027.pdf')}
              className="hidden sm:inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs uppercase tracking-wide px-4 py-2 rounded-md transition"
            >
              <Download className="w-4 h-4" />
              Download Juknis
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md bg-emerald-900 border border-emerald-700 text-emerald-100 hover:text-amber-400 transition"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-emerald-900 border-t border-emerald-800 px-4 py-4 space-y-2">
            {[
              { href: '#tentang', label: 'Tentang Kegiatan' },
              { href: '#lomba', label: 'Mata Lomba' },
              { href: '#jadwal', label: 'Rundown 4H3M' },
              { href: '#berkas', label: 'Unduh Berkas' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-3 rounded-md hover:bg-emerald-800 font-semibold text-sm text-emerald-50"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleDownload('Juknis_LENTERA_III_2027.pdf');
              }}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-amber-400 text-emerald-950 font-bold text-xs uppercase tracking-wide px-4 py-2.5 rounded-md"
            >
              <Download className="w-4 h-4" />
              Download Juknis
            </button>
          </div>
        )}
      </nav>

      {/* 2. Hero Section Gagah & Terstruktur */}
      <header
        id="top"
        className="relative bg-emerald-900 text-white py-20 sm:py-24 px-4 sm:px-6 border-b-4 border-amber-500 overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(135deg, rgba(6, 78, 59, 0.96) 0%, rgba(2, 44, 34, 0.98) 100%)',
        }}
      >
        {/* Aksen Garis Geometri Kepanduan Halus */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(251, 191, 36, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 191, 36, 0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Badge Identitas Edisi & Penggalang */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 bg-red-700 text-white text-[11px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-md border border-red-500">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              Pramuka Penggalang
            </span>
            <span className="inline-flex items-center gap-1.5 bg-emerald-950/80 text-amber-400 text-[11px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-md border border-amber-500/60">
              Edisi Ke-3 • Perkemahan 4 Hari 3 Malam
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase">
            LENTERA <span className="text-amber-400">III</span> 2027
          </h1>
          <p className="mt-2 text-lg sm:text-2xl font-bold text-emerald-100 tracking-wide uppercase">
            Lomba Penggalang Terampil dan Gembira
          </p>

          <div className="w-24 h-1 bg-amber-400 mx-auto my-6" />

          <p className="text-emerald-100/90 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Petunjuk Teknis (Juknis) resmi kegiatan tahunan kepramukaan tingkat Penggalang.
            Disusun sebagai pedoman pelaksanaan lomba, tata tertib perkemahan, serta mekanisme
            administrasi peserta.
          </p>

          {/* Countdown Timer Tegas */}
          <div className="mt-10">
            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-300 mb-3 flex items-center justify-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Hitung Mundur Menuju Upacara Pembukaan (14 Agustus 2027)
            </p>
            <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto">
              {[
                { label: 'Hari', value: timeLeft.hari },
                { label: 'Jam', value: timeLeft.jam },
                { label: 'Menit', value: timeLeft.menit },
                { label: 'Detik', value: timeLeft.detik },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-emerald-950/90 border border-amber-500/50 rounded-md px-2 py-3 sm:px-4 sm:py-4 shadow-lg"
                >
                  <div className="text-2xl sm:text-3xl font-black text-amber-400 tabular-nums leading-none">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-200 mt-1.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2 Tombol CTA Utama */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3.5">
            <a
              href="#lomba"
              className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-sm uppercase tracking-wide px-7 py-3.5 rounded-md shadow-md transition"
            >
              <Trophy className="w-4 h-4" />
              Lihat Mata Lomba
            </a>
            <a
              href="#berkas"
              className="inline-flex items-center justify-center gap-2 bg-emerald-950 hover:bg-emerald-800 text-white border border-amber-400/70 font-bold text-sm uppercase tracking-wide px-7 py-3.5 rounded-md transition"
            >
              <Download className="w-4 h-4 text-amber-400" />
              Unduh Juknis PDF
            </a>
          </div>
        </div>
      </header>

      {/* 3. Info Ringkas Kegiatan */}
      <section id="tentang" className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-stone-200 border-t-4 border-t-emerald-800 rounded-md p-6 shadow-sm flex items-start gap-4">
            <div className="p-2.5 bg-emerald-50 text-emerald-900 rounded-md border border-emerald-200 shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-emerald-950 text-sm uppercase tracking-wide">
                Durasi Kegiatan
              </h3>
              <p className="text-sm text-stone-600 mt-1 leading-relaxed">
                Perkemahan 4 Hari 3 Malam meliputi giat prestasi, wawasan, penjelajahan, dan api
                unggun.
              </p>
            </div>
          </div>

          <div className="bg-white border border-stone-200 border-t-4 border-t-red-700 rounded-md p-6 shadow-sm flex items-start gap-4">
            <div className="p-2.5 bg-red-50 text-red-700 rounded-md border border-red-200 shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-emerald-950 text-sm uppercase tracking-wide">
                Peserta Kegiatan
              </h3>
              <p className="text-sm text-stone-600 mt-1 leading-relaxed">
                Pramuka Penggalang tingkat SMP/MTs sederajat (Regu Putra dan Regu Putri).
              </p>
            </div>
          </div>

          <div className="bg-white border border-stone-200 border-t-4 border-t-amber-500 rounded-md p-6 shadow-sm flex items-start gap-4">
            <div className="p-2.5 bg-amber-50 text-amber-700 rounded-md border border-amber-200 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-emerald-950 text-sm uppercase tracking-wide">
                Lokasi Perkemahan
              </h3>
              <p className="text-sm text-stone-600 mt-1 leading-relaxed">
                Bumi Perkemahan LENTERA III 2027 (Dilengkapi kavling tenda, MCK, dan pos P3K).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Katalog Mata Lomba Interaktif */}
      <section id="lomba" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 mb-8 border-b border-stone-300">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-red-700 mb-1.5">
              <Award className="w-4 h-4" />
              Pedoman Kompetisi
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-emerald-950 uppercase tracking-tight">
              Katalog Mata Lomba
            </h2>
            <p className="text-stone-600 text-sm mt-1">
              Pilih mata lomba untuk melihat ketentuan teknis, perlengkapan, dan kriteria
              penilaian.
            </p>
          </div>

          {/* Filter Kategori */}
          <div className="flex flex-wrap gap-2">
            {kategoriList.map((kat) => (
              <button
                key={kat}
                onClick={() => setSelectedKategori(kat)}
                className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider border transition ${
                  selectedKategori === kat
                    ? 'bg-emerald-900 text-amber-400 border-emerald-900'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-emerald-700 hover:text-emerald-900'
                }`}
              >
                {kat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Kartu Mata Lomba */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLomba.map((lomba) => (
            <div
              key={lomba.id}
              onClick={() => setSelectedLomba(lomba)}
              className="cursor-pointer group bg-white border border-stone-200 hover:border-emerald-800 rounded-md p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${getBadgeStyle(
                      lomba.kategori
                    )}`}
                  >
                    {lomba.kategori}
                  </span>
                  <span className="text-xs font-semibold text-stone-600 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-emerald-800" />
                    {lomba.peserta.split(' / ')[0]}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-emerald-950 group-hover:text-emerald-800 transition">
                  {lomba.nama}
                </h3>
                <p className="text-sm text-stone-600 mt-2 line-clamp-3 leading-relaxed">
                  {lomba.deskripsi}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-200 flex items-center justify-between text-xs">
                <span className="font-semibold text-stone-700 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  {lomba.waktu}
                </span>
                <span className="inline-flex items-center gap-0.5 font-bold text-emerald-900 uppercase tracking-wide group-hover:translate-x-0.5 transition">
                  Ketentuan <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Rundown 4 Hari 3 Malam */}
      <section id="jadwal" className="bg-emerald-950 text-white py-20 px-4 sm:px-6 border-y-4 border-amber-500">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-400 mb-2">
              <Tent className="w-4 h-4" />
              Jadwal Pelaksanaan
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              Rundown 4 Hari 3 Malam
            </h2>
            <p className="text-emerald-200 text-sm mt-1.5">
              Pilih hari di bawah ini untuk melihat rincian waktu dan lokasi kegiatan.
            </p>
          </div>

          {/* Tab Interaktif Hari 1 - 4 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-2xl mx-auto mb-8">
            {tabsHari.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveDay(tab.key)}
                className={`py-2.5 px-4 rounded-md font-bold text-xs uppercase tracking-wider border transition ${
                  activeDay === tab.key
                    ? 'bg-amber-400 text-emerald-950 border-amber-400'
                    : 'bg-emerald-900 text-emerald-100 border-emerald-700 hover:border-amber-400/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tabel Rundown Rapi */}
          <div className="bg-white text-stone-900 rounded-md border border-stone-300 overflow-hidden shadow-xl">
            <div className="bg-emerald-900 text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-amber-500">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                  {JADWAL_PERKEMAHAN[activeDay].tanggal}
                </span>
                <h3 className="text-lg font-extrabold">
                  {JADWAL_PERKEMAHAN[activeDay].judul}
                </h3>
              </div>
              <span className="text-xs font-bold bg-emerald-950 text-amber-400 border border-amber-500/50 px-3 py-1 rounded-md self-start sm:self-center">
                {JADWAL_PERKEMAHAN[activeDay].agenda.length} Agenda
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-100 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-600">
                    <th className="py-3 px-6 font-bold w-40">Waktu (WITA)</th>
                    <th className="py-3 px-6 font-bold">Uraian Kegiatan</th>
                    <th className="py-3 px-6 font-bold w-56">Lokasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-sm">
                  {JADWAL_PERKEMAHAN[activeDay].agenda.map((item, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/50 transition">
                      <td className="py-3.5 px-6 font-bold text-emerald-900 whitespace-nowrap">
                        {item.jam}
                      </td>
                      <td className="py-3.5 px-6 font-semibold text-stone-900">
                        {item.kegiatan}
                      </td>
                      <td className="py-3.5 px-6 text-stone-600">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-red-700 shrink-0" />
                          {item.lokasi}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Unduh Berkas Resmi & Narahubung */}
      <section id="berkas" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-red-700 mb-1.5">
            <FileText className="w-4 h-4" />
            Administrasi Peserta
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-emerald-950 uppercase tracking-tight">
            Unduh Berkas Resmi
          </h2>
          <p className="text-stone-600 text-sm mt-1.5">
            Seluruh kelengkapan administrasi regu wajib diunduh, diisi lengkap, dan dibawa saat
            registrasi ulang.
          </p>
        </div>

        {/* 3 Kartu Dokumen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {[
            {
              judul: 'Juknis PDF Lengkap',
              ket: 'Dokumen resmi aturan teknis seluruh mata lomba, tata tertib, dan denah bumi perkemahan.',
              file: 'Juknis_LENTERA_III_2027.pdf',
            },
            {
              judul: 'Formulir Biodata Regu',
              ket: 'Template pendataan nama peserta, pimpinan regu, pembina pendamping, dan kontak.',
              file: 'Formulir_Regu_LENTERA_III.pdf',
            },
            {
              judul: 'Surat Mandat Sekolah',
              ket: 'Format resmi rekomendasi dari Kepala Sekolah selaku Kamabigus gugus depan.',
              file: 'Surat_Mandat_LENTERA_III.pdf',
            },
          ].map((doc) => (
            <div
              key={doc.judul}
              className="bg-white border border-stone-200 border-l-4 border-l-emerald-800 rounded-md p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <h3 className="font-extrabold text-emerald-950 text-base">{doc.judul}</h3>
                <p className="text-sm text-stone-600 mt-2 leading-relaxed">{doc.ket}</p>
              </div>
              <button
                onClick={() => handleDownload(doc.file)}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-amber-400 font-bold text-xs uppercase tracking-wider py-2.5 rounded-md transition"
              >
                <Download className="w-4 h-4" />
                Unduh PDF
              </button>
            </div>
          ))}
        </div>

        {/* Narahubung Panitia */}
        <div className="bg-emerald-900 text-white rounded-md border border-emerald-800 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-extrabold uppercase tracking-wide text-amber-400">
              Narahubung Panitia Pelaksana
            </h3>
            <p className="text-sm text-emerald-100 mt-1">
              Untuk pertanyaan terkait ketentuan teknis lomba, kuota peserta, dan administrasi,
              silakan hubungi sekretariat panitia.
            </p>
          </div>
          <a
            href="https://wa.me/6281234567890?text=Salam%20Pramuka.%20Saya%20ingin%20bertanya%20seputar%20Juknis%20LENTERA%20III%202027."
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded-md transition"
          >
            <Phone className="w-4 h-4" />
            WhatsApp Panitia
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 7. Footer Resmi */}
      <footer className="bg-emerald-950 text-emerald-200 border-t-2 border-amber-500 py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2.5 font-extrabold text-sm text-white uppercase tracking-wide">
            <Compass className="w-5 h-5 text-amber-400" />
            <span>
              LENTERA <span className="text-amber-400">III</span> 2027
            </span>
          </div>
          <p className="text-xs text-emerald-200/90">
            © 2027 Panitia Pelaksana LENTERA III — Lomba Penggalang Terampil dan Gembira.
          </p>
        </div>
      </footer>

      {/* Modal Detail Ketentuan Teknis */}
      {selectedLomba && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedLomba(null)}
        >
          <div
            className="bg-white border border-stone-300 border-t-4 border-t-emerald-900 rounded-md max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedLomba(null)}
              className="absolute top-4 right-4 p-1.5 rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition"
              aria-label="Tutup Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${getBadgeStyle(
                selectedLomba.kategori
              )}`}
            >
              {selectedLomba.kategori}
            </span>

            <h3 className="text-2xl font-black text-emerald-950 mt-3 pr-8">
              {selectedLomba.nama}
            </h3>

            <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-stone-700">
              <span className="inline-flex items-center gap-1 bg-stone-100 border border-stone-200 px-2.5 py-1 rounded">
                <Users className="w-3.5 h-3.5 text-emerald-800" />
                {selectedLomba.peserta}
              </span>
              <span className="inline-flex items-center gap-1 bg-stone-100 border border-stone-200 px-2.5 py-1 rounded">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                {selectedLomba.waktu}
              </span>
              <span className="inline-flex items-center gap-1 bg-stone-100 border border-stone-200 px-2.5 py-1 rounded">
                <MapPin className="w-3.5 h-3.5 text-red-700" />
                {selectedLomba.lokasi}
              </span>
            </div>

            <p className="text-sm text-stone-700 mt-4 leading-relaxed">
              {selectedLomba.deskripsi}
            </p>

            {/* Perlengkapan Peserta */}
            <div className="mt-5 bg-[#FBF9F2] border border-stone-200 rounded-md p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-2 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-800" />
                Perlengkapan Peserta
              </h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-stone-700">
                {selectedLomba.perlengkapan.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Ketentuan Teknis & Penilaian */}
            <div className="mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-red-700 mb-2">
                Ketentuan Teknis &amp; Penilaian
              </h4>
              <ul className="space-y-2 text-sm text-stone-700">
                {selectedLomba.aturan.map((aturan, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" />
                    <span>{aturan}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => setSelectedLomba(null)}
              className="mt-6 w-full bg-emerald-900 hover:bg-emerald-800 text-amber-400 font-bold text-xs uppercase tracking-wider py-3 rounded-md transition"
            >
              Tutup Detail
            </button>
          </div>
        </div>
      )}
    </div>
  );
}