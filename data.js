// ===== DATA DESTINASI =====
// Semua isi web (kota, wisata, HTM, deskripsi) dibaca dari file ini.
//
//
// CATATAN: HTM (field tiket) cuma perkiraan buat keperluan tugas, bukan harga resmi.
// biaya: tingkat biaya hidup kota -> dipakai buat batas minimum budget per orang per hari.

const DESTINASI = [
  {
    kota: "Jakarta", ikon: "", biaya: "sedang",
    tagline: "Ibu kota yang tidak pernah tidur",
    deskripsi: "Jakarta memadukan sejarah kolonial, museum, ruang terbuka, dan gedung-gedung tinggi dalam satu kota. Transportasi umum seperti MRT, TransJakarta, dan KRL memudahkan keliling antarwisata tanpa harus menyewa kendaraan.",
    foto: "Img/Jakarta.jpg", video: "Video/Jakarta.mp4",
    wisata: [
      {
        nama: "Monas", kategori: "sejarah", tiket: 20000,
        waktu: "Pagi atau sore hari", lama: "2-3 jam",
        deskripsi: "Tugu setinggi sekitar 132 meter di Medan Merdeka sebagai simbol perjuangan kemerdekaan. Di dasar tugu ada museum sejarah, dan dari puncaknya terlihat pemandangan kota Jakarta.",
        tips: ["Datang pagi supaya antrean naik ke puncak lebih pendek.", "Taman di sekitar tugu bisa dinikmati gratis untuk jalan santai."],
        foto: "Img/Monas.jpg  ", video: "", galeri: []
      },
      {
        nama: "Kota Tua", kategori: "sejarah", tiket: 5000,
        waktu: "Sore hingga malam", lama: "2-3 jam",
        deskripsi: "Kawasan kota lama Batavia dengan bangunan bergaya kolonial di sekitar Lapangan Fatahillah. Cocok untuk jalan kaki, berfoto, dan mampir ke museum.",
        tips: ["Banyak museum di sekitar lapangan, pilih satu atau dua saja agar tidak kelelahan.", "Akhir pekan sangat ramai, datang lebih awal."],
        foto: "Img/Kota Tua.jpg", video: "", galeri: []
      },
      {
        nama: "Ancol", kategori: "alam", tiket: 35000,
        waktu: "Sore hari", lama: "3-5 jam",
        deskripsi: "Kawasan wisata tepi pantai di Jakarta Utara dengan pantai, taman, dan area rekreasi keluarga. Cocok untuk bersantai menikmati suasana laut tanpa keluar kota.",
        tips: ["HTM masuk kawasan belum termasuk wahana, wahana dibayar terpisah.", "Bawa topi dan tabir surya karena areanya terbuka."],
        foto: "Img/Ancol.jpg", video: "", galeri: []
      },
      {
        nama: "Museum Nasional", kategori: "budaya", tiket: 10000,
        waktu: "Pagi hari", lama: "2-3 jam",
        deskripsi: "Salah satu museum terlengkap di Indonesia yang menyimpan koleksi arkeologi, etnografi, dan sejarah dari berbagai daerah di Nusantara. Cocok untuk mengenal budaya Indonesia dalam satu tempat.",
        tips: ["Cek jadwal buka dan hari libur museum sebelum berangkat.", "Letaknya dekat Monas, bisa digabung dalam satu hari."],
        foto: "Img/Museum Nasional.jpg", video: "", galeri: []
      },
      {
        nama: "Taman Mini Indonesia Indah", kategori: "budaya", tiket: 30000,
        waktu: "Pagi hingga siang", lama: "4-6 jam",
        deskripsi: "Taman budaya yang menampilkan anjungan rumah adat dari berbagai provinsi beserta museum dan area rekreasi. Cocok untuk keluarga yang ingin mengenal keragaman Indonesia.",
        tips: ["Areanya luas, manfaatkan kendaraan keliling atau sewa sepeda.", "Fokus ke beberapa anjungan favorit agar waktu tidak habis."],
        foto: "Img/Tmii.jpg", video: "", galeri: []
      },
      {
        nama: "Kawasan Bundaran HI", kategori: "kota", tiket: 0,
        waktu: "Malam hari", lama: "1 jam",
        deskripsi: "Bundaran dengan air mancur dan Patung Selamat Datang di jantung Jakarta, dikelilingi hotel dan gedung perkantoran. Suasana malamnya populer untuk berfoto.",
        tips: ["Gratis, bisa digabung dengan jalan kaki di sepanjang Thamrin dan Sudirman.", "Naik MRT dan turun di Stasiun Bundaran HI."],
        foto: "Img/Jakarta.jpg", video: "", galeri: []
      }
    ]
  },
  {
    kota: "Bogor", ikon: "", biaya: "rendah",
    tagline: "Kota hujan yang sejuk dekat Jakarta",
    deskripsi: "Bogor terkenal dengan udaranya yang sejuk, kebun raya, dan jalur menuju kawasan Puncak. Jaraknya yang dekat dari Jakarta membuatnya cocok untuk liburan singkat akhir pekan.",
    foto: "Img/Bogor.jpg", video: "Video/Bogor.mp4",
    wisata: [
      {
        nama: "Kebun Raya Bogor", kategori: "alam", tiket: 25000,
        waktu: "Pagi hari", lama: "3-4 jam",
        deskripsi: "Kebun raya yang sudah ada sejak abad ke-19 dengan ribuan jenis tumbuhan, danau, dan taman yang teduh. Cocok untuk piknik dan jalan santai.",
        tips: ["Bawa air minum dan alas piknik.", "Areanya luas, pakai alas kaki yang nyaman."],
        foto: "Img/Kebun Raya.jpg", video: "", galeri: []
      },
      {
        nama: "Istana Bogor", kategori: "sejarah", tiket: 0,
        waktu: "Pagi hari", lama: "1 jam",
        deskripsi: "Salah satu istana kepresidenan yang berada di kompleks Kebun Raya, dikenal dengan halaman luas dan rusa tutulnya. Akses ke bagian dalam istana biasanya perlu pendaftaran khusus.",
        tips: ["Akses ke bagian dalam terbatas, cek informasi resmi sebelum datang.", "Halaman dan rusa tutul bisa dilihat dari area sekitar."],
        foto: "Img/Istana Bogor.jpg", video: "", galeri: []
      },
      {
        nama: "Museum Zoologi", kategori: "budaya", tiket: 10000,
        waktu: "Pagi hari", lama: "1-2 jam",
        deskripsi: "Museum yang menyimpan koleksi awetan hewan dari berbagai daerah, termasuk kerangka paus biru yang menjadi ikonnya. Letaknya bersebelahan dengan Kebun Raya.",
        tips: ["Cocok untuk wisata edukasi keluarga.", "Mudah digabung dengan Kebun Raya dalam satu hari."],
        foto: "Img/Zoologi.jpg", video: "", galeri: []
      },
      {
        nama: "Puncak Pass", kategori: "alam", tiket: 0,
        waktu: "Pagi hari", lama: "2-3 jam",
        deskripsi: "Jalur dan area pegunungan di kawasan Puncak dengan hamparan kebun teh dan udara sejuk. Banyak titik berhenti untuk menikmati pemandangan sambil minum kopi.",
        tips: ["Hindari akhir pekan karena jalurnya sering macet.", "Bawa jaket karena udara bisa dingin."],
        foto: "Img/Puncak Pass.jpg", video: "", galeri: []
      },
      {
        nama: "Taman Safari Indonesia", kategori: "alam", tiket: 240000,
        waktu: "Pagi hingga siang", lama: "4-6 jam",
        deskripsi: "Taman safari di Cisarua dengan satwa yang bisa dilihat dari kendaraan maupun berjalan kaki. Cocok untuk wisata keluarga dan anak-anak.",
        tips: ["HTM paling mahal di daftar Bogor, sesuaikan dengan budget aktivitas.", "Datang saat buka agar bisa melihat lebih banyak atraksi."],
        foto: "Img/Taman Safari.jpg", video: "", galeri: []
      },
      {
        nama: "Jalan Suryakencana", kategori: "kota", tiket: 0,
        waktu: "Sore hingga malam", lama: "1-2 jam",
        deskripsi: "Jalan di kawasan pecinan Bogor yang terkenal dengan kuliner dan toko tradisional. Paling ramai pada sore hingga malam hari.",
        tips: ["Cocok untuk wisata kuliner jalanan.", "Siapkan uang tunai pecahan kecil untuk jajan."],
        foto: "Img/Surya Kencana.jpg", video: "", galeri: []
      }
    ]
  },
  {
    kota: "Bandung", ikon: "", biaya: "sedang",
    tagline: "Kota kembang berhawa sejuk",
    deskripsi: "Bandung menawarkan perpaduan wisata alam pegunungan di sekitarnya, bangunan bergaya kolonial, seni budaya Sunda, dan kuliner. Banyak destinasi alam berada di dataran tinggi sehingga udaranya sejuk.",
    foto: "Img/Bandung.jpg", video: "Video/Bandung.mp4",
    wisata: [
      {
        nama: "Tangkuban Perahu", kategori: "alam", tiket: 30000,
        waktu: "Pagi hari", lama: "2-3 jam",
        deskripsi: "Gunung berapi di Lembang dengan kawah yang bisa dilihat dari dekat. Pemandangan dan udara dinginnya menjadi daya tarik utama.",
        tips: ["Bawa jaket dan masker karena bau belerang bisa tercium.", "Cek status aktivitas gunung sebelum berangkat."],
        foto: "Img/Tangkuban Perahu.jpg", video: "", galeri: []
      },
      {
        nama: "Kawah Putih", kategori: "alam", tiket: 25000,
        waktu: "Pagi hari", lama: "2-3 jam",
        deskripsi: "Danau kawah berwarna kehijauan hingga putih kebiruan di kawasan Ciwidey. Perjalanan menuju lokasinya melewati perkebunan teh yang asri.",
        tips: ["Datang pagi agar langit lebih cerah.", "Aturan dan akses kunjungan bisa berubah, cek info terbaru."],
        foto: "Img/Kawah Putih.jpg", video: "", galeri: []
      },
      {
        nama: "Museum Geologi", kategori: "sejarah", tiket: 5000,
        waktu: "Pagi hingga siang", lama: "1-2 jam",
        deskripsi: "Museum yang memamerkan koleksi batuan, fosil, dan sejarah bumi Indonesia. Cocok untuk wisata edukasi dengan HTM yang terjangkau.",
        tips: ["Pas dikunjungi saat cuaca hujan.", "Bisa digabung dengan Gedung Sate yang letaknya berdekatan."],
        foto: "Img/Museum Geologi.jpg", video: "", galeri: []
      },
      {
        nama: "Saung Angklung Udjo", kategori: "budaya", tiket: 100000,
        waktu: "Sore hari", lama: "2 jam",
        deskripsi: "Tempat pertunjukan dan edukasi angklung serta seni Sunda. Pengunjung bisa menonton pertunjukan dan ikut bermain angklung bersama.",
        tips: ["Cek jadwal pertunjukan sebelum datang.", "Reservasi dianjurkan saat musim liburan."],
        foto: "Img/Saung Angklung.jpg", video: "", galeri: []
      },
      {
        nama: "Jalan Braga", kategori: "kota", tiket: 0,
        waktu: "Sore hingga malam", lama: "1-2 jam",
        deskripsi: "Jalan bersejarah dengan bangunan bergaya art deco, kafe, dan galeri. Suasana sore hingga malam hari cocok untuk jalan santai.",
        tips: ["Gratis, mampir ke kafe disesuaikan dengan budget makan.", "Berdekatan dengan kawasan Asia Afrika."],
        foto: "Img/Braga.jpg", video: "", galeri: []
      },
      {
        nama: "Floating Market Lembang", kategori: "kota", tiket: 30000,
        waktu: "Sore hari", lama: "2-3 jam",
        deskripsi: "Pasar apung buatan dengan kuliner khas, wahana perahu, dan spot foto di tepi danau. Cocok untuk keluarga dan wisata santai.",
        tips: ["Datang sore untuk suasana yang lebih sejuk.", "Jajan dibayar terpisah dari HTM."],
        foto: "Img/Floating Market.jpg", video: "", galeri: []
      }
    ]
  },
  {
    kota: "Jogja", ikon: "", biaya: "rendah",
    tagline: "Kota budaya dan pelajar",
    deskripsi: "Yogyakarta dikenal dengan keraton, candi, dan suasana budaya Jawa yang masih terasa. Biaya hidupnya relatif terjangkau sehingga cocok untuk liburan hemat.",
    foto: "Img/Jogja.jpg", video: "Video/Jogja.mp4",
    wisata: [
      {
        nama: "Candi Prambanan", kategori: "sejarah", tiket: 50000,
        waktu: "Sore hari", lama: "2-3 jam",
        deskripsi: "Kompleks candi Hindu dari abad ke-9 dengan candi utama yang menjulang tinggi. Suasana sore hari paling banyak dicari untuk berfoto.",
        tips: ["Datang sore untuk melihat cahaya matahari terbenam.", "Cek jadwal pertunjukan Ramayana jika ingin menonton."],
        foto: "Img/Candi.jpg", video: "", galeri: []
      },
      {
        nama: "Keraton Yogyakarta", kategori: "budaya", tiket: 15000,
        waktu: "Pagi hari", lama: "1-2 jam",
        deskripsi: "Istana resmi Kesultanan Yogyakarta yang masih berfungsi, berisi museum, pendopo, dan koleksi budaya. Ada pertunjukan seni pada jadwal tertentu.",
        tips: ["Berpakaian sopan.", "Jam kunjungan terbatas, cek jadwal sebelum datang."],
        foto: "Img/Keraton.jpg", video: "", galeri: []
      },
      {
        nama: "Taman Sari", kategori: "sejarah", tiket: 15000,
        waktu: "Pagi hari", lama: "1-2 jam",
        deskripsi: "Bekas taman dan tempat peristirahatan keluarga Keraton dengan kolam pemandian dan lorong-lorong bersejarah. Sering dipakai sebagai spot foto.",
        tips: ["Ada pemandu lokal yang bisa menjelaskan sejarahnya, tanyakan tarifnya dulu.", "Letaknya dekat Keraton sehingga mudah digabung."],
        foto: "Img/Taman Sari.jpg", video: "", galeri: []
      },
      {
        nama: "Pantai Parangtritis", kategori: "alam", tiket: 10000,
        waktu: "Sore hari", lama: "2-3 jam",
        deskripsi: "Pantai selatan Jogja dengan ombak besar dan gumuk pasir di dekatnya. Populer untuk menikmati matahari terbenam.",
        tips: ["Jangan berenang karena ombak dan arusnya kuat.", "Datang sore untuk menikmati sunset."],
        foto: "Img/Pantai Parangtritis.jpg", video: "", galeri: []
      },
      {
        nama: "Malioboro", kategori: "kota", tiket: 0,
        waktu: "Malam hari", lama: "2-3 jam",
        deskripsi: "Jalan ikonik Jogja dengan pedagang kaki lima, toko batik, dan kuliner. Paling ramai pada sore hingga malam hari.",
        tips: ["Bawa uang tunai dan siap menawar.", "Jangan lewatkan makan lesehan dan kuliner khas."],
        foto: "Img/Malioboro.jpg", video: "", galeri: []
      },
      {
        nama: "Candi Borobudur", kategori: "sejarah", tiket: 50000,
        waktu: "Pagi hari", lama: "3-4 jam",
        deskripsi: "Candi Buddha terbesar di dunia yang berada di Magelang, sekitar 1,5 jam dari kota Jogja. Terkenal dengan relief dan stupa yang megah.",
        tips: ["Naik ke area candi memakai kuota, cek dan pesan tiket resmi dulu.", "Datang pagi agar cuaca lebih sejuk."],
        foto: "Img/Candi 2.jpg", video: "", galeri: []
      }
    ]
  },
  {
    kota: "Malang", ikon: "", biaya: "rendah",
    tagline: "Kota sejuk dengan wisata alam dan kampung kreatif",
    deskripsi: "Malang berhawa sejuk dan dekat dengan gunung, pantai, serta wisata keluarga. Kota ini juga dikenal dengan kampung tematik dan kulinernya.",
    foto: "Img/Malang,jpg", video: "Video/Malang.mp4",
    wisata: [
      {
        nama: "Gunung Bromo", kategori: "alam", tiket: 35000,
        waktu: "Dini hari untuk sunrise", lama: "Setengah hari",
        deskripsi: "Gunung berapi aktif di kawasan Bromo Tengger Semeru dengan lautan pasir dan kawah. Banyak orang mengejar matahari terbit dari titik pandang di sekitarnya.",
        tips: ["Berangkat dini hari, udara sangat dingin jadi bawa jaket tebal.", "Biaya jeep dan sewa kuda dibayar terpisah dari HTM."],
        foto: "Img/Bromo.jpg", video: "", galeri: []
      },
      {
        nama: "Jatim Park 2", kategori: "kota", tiket: 130000,
        waktu: "Pagi hingga sore", lama: "4-6 jam",
        deskripsi: "Kompleks wisata keluarga di Batu yang berisi kebun binatang dan museum satwa. Cocok untuk liburan bersama anak.",
        tips: ["HTM bisa berbeda untuk paket dan hari libur.", "Siapkan waktu hampir seharian."],
        foto: "Img/Jatim.jpg", video: "", galeri: []
      },
      {
        nama: "Pantai Balekambang", kategori: "alam", tiket: 15000,
        waktu: "Sore hari", lama: "2-3 jam",
        deskripsi: "Pantai di Malang selatan yang dikenal dengan pura di pulau kecil yang terhubung jembatan. Pemandangan lautnya luas dan cocok untuk menikmati sore.",
        tips: ["Lokasinya cukup jauh dari kota, siapkan waktu perjalanan.", "Hati-hati karena ombaknya besar."],
        foto: "Img/Pantai Balekambang.jpg", video: "", galeri: []
      },
      {
        nama: "Kampung Warna-Warni Jodipan", kategori: "budaya", tiket: 5000,
        waktu: "Pagi hari", lama: "1-2 jam",
        deskripsi: "Kampung di tepi sungai yang rumahnya dicat warna-warni dan menjadi spot foto. Terhubung dengan jembatan kaca ke kampung tetangga.",
        tips: ["Datang pagi agar tidak terlalu ramai dan panas.", "Mudah dijangkau dari pusat kota."],
        foto: "Img/Kampung Warna Warni.jpg", video: "", galeri: []
      },
      {
        nama: "Alun-Alun Kota Malang", kategori: "kota", tiket: 0,
        waktu: "Sore hingga malam", lama: "1 jam",
        deskripsi: "Ruang terbuka di pusat kota dengan taman dan air mancur, berdekatan dengan masjid jami dan gereja bersejarah.",
        tips: ["Gratis dan cocok untuk bersantai.", "Dekat dengan banyak tempat makan."],
        foto: "Img/Alun Alun Malang.jpg", video: "", galeri: []
      },
      {
        nama: "Museum Angkut", kategori: "sejarah", tiket: 100000,
        waktu: "Siang hingga malam", lama: "3-4 jam",
        deskripsi: "Museum transportasi di Batu dengan koleksi kendaraan dari berbagai zaman dan zona bertema kota-kota dunia.",
        tips: ["Banyak spot foto, siapkan baterai kamera.", "HTM bisa berbeda saat akhir pekan."],
        foto: "Img/Museum Angkut.jpg", video: "", galeri: []
      }
    ]
  },
  {
    kota: "Bali", ikon: "", biaya: "tinggi",
    tagline: "Pulau Dewata: pantai, pura, dan sawah terasering",
    deskripsi: "Bali memadukan budaya Hindu, pantai, dan alam hijau dalam satu pulau. Biaya akomodasi dan makan cenderung lebih tinggi sehingga budget perlu disiapkan lebih matang, terutama di musim liburan.",
    foto: "Img/Bali.jpg", video: "Video/Bali.mp4",
    wisata: [
      {
        nama: "Pura Uluwatu", kategori: "budaya", tiket: 50000,
        waktu: "Sore hari", lama: "2-3 jam",
        deskripsi: "Pura di atas tebing karang di ujung selatan Bali dengan pemandangan laut yang luas. Terkenal dengan pertunjukan tari kecak saat sore.",
        tips: ["Awasi barang bawaan karena banyak monyet.", "Wajib berpakaian sopan dan memakai kain."],
        foto: "Img/Pura Uluwatu.jpg", video: "", galeri: []
      },
      {
        nama: "Tanah Lot", kategori: "budaya", tiket: 60000,
        waktu: "Sore hari", lama: "2 jam",
        deskripsi: "Pura di atas batu karang di tepi laut yang terkenal sebagai tempat menikmati matahari terbenam.",
        tips: ["Saat air pasang pura tidak bisa didekati, cek jam pasang surut.", "Datang sebelum sore agar kebagian tempat."],
        foto: "Img/Tanah lot.jpg", video: "", galeri: []
      },
      {
        nama: "Pantai Kuta", kategori: "alam", tiket: 0,
        waktu: "Sore hari", lama: "2-3 jam",
        deskripsi: "Pantai ramai di Bali selatan dengan pasir luas dan ombak yang cocok untuk belajar selancar. Matahari terbenamnya populer.",
        tips: ["Perhatikan bendera pengaman pantai.", "Sewa papan selancar biasanya bisa ditawar."],
        foto: "Img/Pantai Kuta.jpg", video: "", galeri: []
      },
      {
        nama: "Tegallalang Rice Terrace", kategori: "alam", tiket: 25000,
        waktu: "Pagi hari", lama: "1-2 jam",
        deskripsi: "Sawah terasering di dekat Ubud dengan pemandangan hijau. Ada ayunan dan kafe dengan pemandangan sawah.",
        tips: ["Datang pagi untuk cahaya yang bagus dan suasana lebih sepi.", "Aktivitas ayunan dibayar terpisah."],
        foto: "Img/Tegalalang.jpg", video: "", galeri: []
      },
      {
        nama: "Garuda Wisnu Kencana", kategori: "budaya", tiket: 125000,
        waktu: "Sore hari", lama: "2-3 jam",
        deskripsi: "Taman budaya dengan patung Garuda Wisnu Kencana yang menjulang tinggi di kawasan Ungasan. Ada pertunjukan budaya dan area plaza.",
        tips: ["Beberapa area dan pertunjukan punya jadwal tertentu.", "Bawa topi karena areanya terbuka."],
        foto: "Img/Gwk.jpg", video: "", galeri: []
      },
      {
        nama: "Ubud Monkey Forest", kategori: "alam", tiket: 80000,
        waktu: "Pagi hari", lama: "1-2 jam",
        deskripsi: "Hutan konservasi di Ubud yang dihuni ratusan monyet ekor panjang dan memiliki pura di dalamnya.",
        tips: ["Simpan makanan dan barang kecil di tas tertutup.", "Jangan menatap atau mengganggu monyet."],
        foto: "Img/Ubud.jpg", video: "", galeri: []
      }
    ]
  },
  {
    kota: "Lombok", ikon: "", biaya: "tinggi",
    tagline: "Pantai jernih dan desa adat Sasak",
    deskripsi: "Lombok menawarkan pantai berpasir, perbukitan savana, air terjun, dan budaya suku Sasak. Jarak antarwisata cukup jauh sehingga biaya transportasi sebaiknya diperhitungkan.",
    foto: "Img/Lombok.jpg", video: "Video/Lombok.mp4",
    wisata: [
      {
        nama: "Pantai Senggigi", kategori: "alam", tiket: 0,
        waktu: "Sore hari", lama: "2 jam",
        deskripsi: "Pantai di pesisir barat Lombok dengan pemandangan matahari terbenam dan banyak kafe di sepanjang jalannya.",
        tips: ["Cocok sebagai pantai santai dekat penginapan.", "Banyak pilihan tempat makan di sekitar."],
        foto: "Img/Pantai Senggigi.jpg", video: "", galeri: []
      },
      {
        nama: "Gili Trawangan", kategori: "alam", tiket: 25000,
        waktu: "Pagi hari", lama: "Seharian",
        deskripsi: "Pulau kecil tanpa kendaraan bermotor di utara Lombok dengan air laut yang jernih. Cocok untuk snorkeling dan bersepeda keliling pulau.",
        tips: ["Biaya perahu penyeberangan dan sewa alat snorkeling dibayar terpisah.", "Berangkat pagi agar punya waktu cukup di pulau."],
        foto: "Img/Gili Trawangan.jpg", video: "", galeri: []
      },
      {
        nama: "Air Terjun Sendang Gile", kategori: "alam", tiket: 10000,
        waktu: "Pagi hari", lama: "2-3 jam",
        deskripsi: "Air terjun di kaki Gunung Rinjani, kawasan Senaru, dengan jalur jalan kaki yang tidak terlalu panjang.",
        tips: ["Pakai alas kaki anti licin.", "Berdekatan dengan air terjun lain, bisa digabung jika waktu cukup."],
        foto: "Img/Air Terjun.jpg", video: "", galeri: []
      },
      {
        nama: "Desa Sade", kategori: "budaya", tiket: 10000,
        waktu: "Pagi hingga siang", lama: "1-2 jam",
        deskripsi: "Desa adat suku Sasak dengan rumah tradisional beratap alang-alang dan kerajinan tenun khas Lombok.",
        tips: ["Banyak kerajinan tenun, siapkan uang tunai.", "Hormati adat dan minta izin sebelum memotret warga."],
        foto: "Img/Desa Sade.jpg", video: "", galeri: []
      },
      {
        nama: "Pantai Kuta Lombok", kategori: "alam", tiket: 0,
        waktu: "Sore hari", lama: "2-3 jam",
        deskripsi: "Pantai di Lombok selatan dengan butiran pasir yang unik dan perbukitan di sekitarnya. Populer untuk wisata santai dan selancar.",
        tips: ["Dekat dengan kawasan sirkuit Mandalika.", "Siapkan transportasi karena jaraknya jauh dari Kota Mataram."],
        foto: "Img/Pantai Lombok.jpg", video: "", galeri: []
      },
      {
        nama: "Bukit Merese", kategori: "alam", tiket: 10000,
        waktu: "Sore hari", lama: "1-2 jam",
        deskripsi: "Bukit savana di Lombok selatan dengan pemandangan pantai dari ketinggian. Cocok untuk menikmati matahari terbenam.",
        tips: ["Jalan menanjak ringan, pakai sepatu yang nyaman.", "Bawa air minum karena warung di sekitarnya sedikit."],
        foto: "Img/Bukit Merese.jpg", video: "", galeri: []
      }
    ]
  },
  {
    kota: "Surabaya", ikon: "", biaya: "sedang",
    tagline: "Kota Pahlawan di timur Jawa",
    deskripsi: "Surabaya adalah kota pelabuhan dan kota perjuangan dengan banyak monumen sejarah, bangunan kuno, dan kuliner khas. Wisatanya terpusat di dalam kota sehingga mudah dijelajahi dalam waktu singkat.",
    foto: "Img/Surabaya.jpg", video: "Video/Surabaya.mp4",
    wisata: [
      {
        nama: "Tugu Pahlawan", kategori: "sejarah", tiket: 10000,
        waktu: "Pagi hari", lama: "1-2 jam",
        deskripsi: "Monumen untuk mengenang pertempuran 10 November 1945, dilengkapi museum di bawahnya.",
        tips: ["Pagi hari lebih sejuk untuk berkeliling.", "Kunjungi museumnya untuk memahami konteks sejarahnya."],
        foto: "Img/Tugu Pahlawan.jpg", video: "", galeri: []
      },
      {
        nama: "House of Sampoerna", kategori: "sejarah", tiket: 0,
        waktu: "Pagi hingga siang", lama: "1-2 jam",
        deskripsi: "Museum dan bangunan bersejarah di kawasan Surabaya Utara. Pengunjung bisa melihat sejarah perusahaan dan proses linting rokok secara langsung.",
        tips: ["Masuk gratis, tetapi kuota tur terbatas jadi datang lebih awal.", "Ada kafe di area museum untuk beristirahat."],
        foto: "Img/House Of Sampoerna.jpg", video: "", galeri: []
      },
      {
        nama: "Jembatan Suramadu", kategori: "kota", tiket: 0,
        waktu: "Sore hari", lama: "1-2 jam",
        deskripsi: "Jembatan sepanjang sekitar 5 km yang menghubungkan Surabaya dan Madura. Pemandangan selat dari sekitar jembatan menarik untuk berfoto.",
        tips: ["Cek ketentuan tarif tol terbaru untuk kendaraan.", "Datang sore untuk suasana yang lebih nyaman."],
        foto: "Img/Jembatan Suramadu.jpg", video: "", galeri: []
      },
      {
        nama: "Kebun Binatang Surabaya", kategori: "alam", tiket: 15000,
        waktu: "Pagi hari", lama: "3-4 jam",
        deskripsi: "Kebun binatang tua di Surabaya dengan koleksi satwa dari berbagai wilayah dan area taman yang rindang.",
        tips: ["Datang pagi sebelum cuaca panas.", "Cek jam buka dan harga tiket akhir pekan."],
        foto: "Img/Kebun Binatang.jpg", video: "", galeri: []
      },
      {
        nama: "Kenjeran Park", kategori: "alam", tiket: 20000,
        waktu: "Sore hari", lama: "2-3 jam",
        deskripsi: "Taman rekreasi di tepi laut Surabaya timur dengan area bermain dan pemandangan Selat Madura.",
        tips: ["Sore hari lebih nyaman untuk jalan santai.", "Wahana tertentu dibayar terpisah."],
        foto: "Img/Kenjeran Park.jpg", video: "", galeri: []
      },
      {
        nama: "Masjid Cheng Hoo", kategori: "budaya", tiket: 0,
        waktu: "Pagi hingga sore", lama: "1 jam",
        deskripsi: "Masjid dengan arsitektur bergaya klenteng Tionghoa yang mencerminkan perpaduan budaya di Surabaya.",
        tips: ["Berpakaian sopan dan hormati waktu ibadah.", "Cocok untuk wisata budaya dan foto arsitektur."],
        foto: "Img/Masjid.jpg", video: "", galeri: []
      }
    ]
  }
];

// Preset pembagian budget (persen, total tiap preset = 100)
const PRESET = {
  hemat:   { transport: 25, penginapan: 25, makan: 30, aktivitas: 20 },
  standar: { transport: 30, penginapan: 35, makan: 20, aktivitas: 15 },
  nyaman:  { transport: 25, penginapan: 45, makan: 15, aktivitas: 15 }
};

// Batas minimum budget per orang per hari menurut tingkat biaya kota
const BATAS_HARIAN = { rendah: 150000, sedang: 250000, tinggi: 400000 };

// Tiap wisata otomatis dapat id dari namanya (dipakai di alamat halaman detail)
function buatSlug(teks) {
  return teks.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
DESTINASI.forEach(function (k) {
  k.wisata.forEach(function (w) { w.id = buatSlug(w.nama); });
});
