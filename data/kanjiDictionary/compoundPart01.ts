import type { CompoundBreakdown } from "./compoundTypes";

export const compoundPart01: Record<string, CompoundBreakdown> = {
  "試験": {
    level: "N4",
    components: [
      { char: "試", meaning: "Mencoba / Menguji", onyomi: "シ (shi)", kunyomi: "tamesu" },
      { char: "験", meaning: "Ujian / Efek", onyomi: "ケン (ken)" }
    ],
    mnemonic: "Menguji (試) dan mengevaluasi hasil (験) kemampuan = Ujian / Tes.",
    exampleSentence: {
      japanese: "来週日本語の試験があります。",
      hiragana: "らいしゅう にほんご の しけん が あります。",
      translation: "Minggu depan ada ujian bahasa Jepang."
    }
  },
  "質問": {
    level: "N4",
    reading: "しつもん",
    meaning: "Pertanyaan",
    components: [
      { char: "質", meaning: "Kualitas / Sifat", onyomi: "シツ (shitsu)" },
      { char: "問", meaning: "Pertanyaan / Bertanya", onyomi: "モン (mon)", kunyomi: "todou" }
    ],
    mnemonic: "Mengajukan soalan (問) untuk mengetahui substansi (質) = Pertanyaan.",
    exampleSentence: {
      japanese: "先生に質問します。",
      hiragana: "せんせい に しつもん します。",
      translation: "Bertanya (mengajukan pertanyaan) kepada guru."
    }
  },
  "宿題": {
    level: "N4",
    components: [
      { char: "宿", meaning: "Menginap / Rumah", onyomi: "シュク (shuku)" },
      { char: "題", meaning: "Judul / Topik Soal", onyomi: "ダイ (dai)" }
    ],
    mnemonic: "Topik soal (題) yang dikerjakan di rumah penginapan (宿) = Pekerjaan Rumah (PR).",
    exampleSentence: {
      japanese: "毎日宿題をします。",
      hiragana: "まいにち しゅくだい を します。",
      translation: "Setiap hari mengerjakan PR."
    }
  },
  "問題": {
    level: "N4",
    components: [
      { char: "問", meaning: "Bertanya / Soal", onyomi: "モン (mon)" },
      { char: "題", meaning: "Judul / Topik", onyomi: "ダイ (dai)" }
    ],
    mnemonic: "Topik judul (題) yang memerlukan jawaban pertanyaan (問) = Masalah / Soal.",
    exampleSentence: {
      japanese: "この問題はとても難しいです。",
      hiragana: "この もんだい は とても むずかしい です。",
      translation: "Soal / masalah ini sangat sulit."
    }
  },
  "準備": {
    level: "N4",
    components: [
      { char: "準", meaning: "Standar / Menyesuaikan", onyomi: "ジュン (jun)" },
      { char: "備", meaning: "Menyiapkan / Perlengkapan", onyomi: "ビ (bi)" }
    ],
    mnemonic: "Menyiapkan perlengkapan (備) sesuai standar aturan (準) = Persiapan.",
    exampleSentence: {
      japanese: "旅行の準備をします。",
      hiragana: "りょこう の じゅんび を します。",
      translation: "Melakukan persiapan liburan."
    }
  },
  "注意": {
    level: "N4",
    components: [
      { char: "注", meaning: "Menuang / Memfokuskan", onyomi: "チュウ (chuu)" },
      { char: "意", meaning: "Niat / Perhatian / Hati", onyomi: "イ (i)" }
    ],
    mnemonic: "Menuangkan (注) seluruh perhatian hati (意) = Berhati-hati / Peringatan.",
    exampleSentence: {
      japanese: "車に注意してください。",
      hiragana: "くるま に ちゅうい してください。",
      translation: "Tolong berhati-hati terhadap mobil."
    }
  },
  "意味": {
    level: "N4",
    components: [
      { char: "意", meaning: "Niat / Pemikiran", onyomi: "イ (i)" },
      { char: "味", meaning: "Rasa / Daya Tarik", onyomi: "ミ (mi)", kunyomi: "aji" }
    ],
    mnemonic: "Sensasi rasa (味) dari suatu pemikiran niat (意) = Arti / Makna.",
    exampleSentence: {
      japanese: "この単語の意味を教えてください。",
      hiragana: "この たんご の いみ を おしえて ください。",
      translation: "Tolong ajari saya arti kata ini."
    }
  },
  "趣味": {
    level: "N4",
    reading: "しゅみ",
    meaning: "Hobi",
    components: [
      { char: "趣", meaning: "Daya Tarik / Keindahan", onyomi: "シュ (shu)" },
      { char: "味", meaning: "Rasa / Kenikmatan", onyomi: "ミ (mi)" }
    ],
    mnemonic: "Kenikmatan rasa (味) yang memiliki daya tarik khusus (趣) = Hobi.",
    exampleSentence: {
      japanese: "私の趣味は料理です。",
      hiragana: "わたし の しゅみ は りょうり です。",
      translation: "Hobi saya adalah memasak."
    }
  },
  "運動": {
    level: "N4",
    reading: "うんどう",
    meaning: "Olahraga",
    components: [
      { char: "運", meaning: "Mengangkut / Nasib", onyomi: "ウン (un)" },
      { char: "動", meaning: "Bergerak", onyomi: "ドウ (dou)" }
    ],
    mnemonic: "Menggerakkan (動) tubuh dan mengangkut energi (運) = Olahraga.",
    exampleSentence: {
      japanese: "毎朝公園で運動します。",
      hiragana: "まいあさ こうえん で うんどう します。",
      translation: "Setiap pagi berolahraga di taman."
    }
  },
  "運転": {
    level: "N4",
    components: [
      { char: "運", meaning: "Mengangkut", onyomi: "ウン (un)" },
      { char: "転", meaning: "Berputar / Mengayuh", onyomi: "テン (ten)" }
    ],
    mnemonic: "Memutar roda (転) untuk mengangkut penumpang (運) = Mengemudi / Menyetir.",
    exampleSentence: {
      japanese: "父は車の運転が得意です。",
      hiragana: "ちち は くるま の うんてん が とくい です。",
      translation: "Ayah jago menyetir mobil."
    }
  },
  "便利": {
    level: "N4",
    components: [
      { char: "便", meaning: "Kemudahan / Berita", onyomi: "ベン (ben)" },
      { char: "利", meaning: "Keuntungan / Manfaat", onyomi: "リ (ri)" }
    ],
    mnemonic: "Memberikan kemudahan (便) dan manfaat keuntungan (利) = Praktis / Nyaman.",
    exampleSentence: {
      japanese: "このアプリはとても便利です。",
      hiragana: "この アプリ は とても べんり です。",
      translation: "Aplikasi ini sangat praktis."
    }
  },
  "料理": {
    level: "N4",
    components: [
      { char: "料", meaning: "Bahan / Biaya", onyomi: "リョウ (ryou)" },
      { char: "理", meaning: "Pengolahan / Prinsip", onyomi: "リ (ri)" }
    ],
    mnemonic: "Mengolah (理) bahan-bahan mentah (料) menjadi hidangan lezat = Masakan / Memasak.",
    exampleSentence: {
      japanese: "母の料理はとても美味しいです。",
      hiragana: "はは の りょうり は とても おいしい です。",
      translation: "Masakan ibu sangat lezat."
    }
  },

  // ==========================================
  // HARI DALAM SEMINGGU (N5)
  // ==========================================
  "月曜日": {
    level: "N5",
    reading: "べんきょう",
    meaning: "Belajar",
    components: [
      { char: "月", meaning: "Bulan", onyomi: "ゲツ (getsu)", kunyomi: "つき (tsuki)" },
      { char: "曜", meaning: "Hari dalam seminggu", onyomi: "ヨウ (you)" },
      { char: "日", meaning: "Hari / Matahari", onyomi: "ビ (bi)", kunyomi: "ひ (hi)" }
    ],
    mnemonic: "Hari (曜日) yang didedikasikan untuk Bulan (月) = Hari Senin.",
    exampleSentence: {
      japanese: "月曜日に試験があります。",
      hiragana: "げつようび に しけん が あります。",
      translation: "Ada ujian pada hari Senin."
    }
  },
  "火曜日": {
    level: "N5",
    reading: "かようび",
    meaning: "Hari Selasa",
    components: [
      { char: "火", meaning: "Api", onyomi: "カ (ka)", kunyomi: "ひ (hi)" },
      { char: "曜", meaning: "Hari", onyomi: "ヨウ (you)" },
      { char: "日", meaning: "Hari", onyomi: "ビ (bi)" }
    ],
    mnemonic: "Hari (曜日) elemen Api (火) = Hari Selasa.",
    exampleSentence: {
      japanese: "火曜日は休みです。",
      hiragana: "かようび は やすみ です。",
      translation: "Hari Selasa adalah hari libur."
    }
  },
  "水曜日": {
    level: "N5",
    components: [
      { char: "水", meaning: "Air", onyomi: "スイ (sui)", kunyomi: "みず (mizu)" },
      { char: "曜", meaning: "Hari", onyomi: "ヨウ (you)" },
      { char: "日", meaning: "Hari", onyomi: "ビ (bi)" }
    ],
    mnemonic: "Hari (曜日) elemen Air (水) = Hari Rabu.",
    exampleSentence: {
      japanese: "水曜日に泳ぎに行きます。",
      hiragana: "すいようび に およぎ に いきます。",
      translation: "Hari Rabu saya pergi berenang."
    }
  },
  "木曜日": {
    level: "N5",
    components: [
      { char: "木", meaning: "Pohon", onyomi: "モク (moku)", kunyomi: "き (ki)" },
      { char: "曜", meaning: "Hari", onyomi: "ヨウ (you)" },
      { char: "日", meaning: "Hari", onyomi: "ビ (bi)" }
    ],
    mnemonic: "Hari (曜日) elemen Pohon/Kayu (木) = Hari Kamis.",
    exampleSentence: {
      japanese: "木曜日に会議があります。",
      hiragana: "もくようび に かいぎ が あります。",
      translation: "Ada rapat pada hari Kamis."
    }
  },
  "金曜日": {
    level: "N5",
    reading: "きんようび",
    meaning: "Hari Jumat",
    components: [
      { char: "金", meaning: "Emas / Uang", onyomi: "キン (kin)", kunyomi: "かね (kane)" },
      { char: "曜", meaning: "Hari", onyomi: "ヨウ (you)" },
      { char: "日", meaning: "Hari", onyomi: "ビ (bi)" }
    ],
    mnemonic: "Hari (曜日) elemen Emas (金) = Hari Jumat.",
    exampleSentence: {
      japanese: "金曜日の夜に友達と会います。",
      hiragana: "きんようび の よる に ともだち と あいます。",
      translation: "Jumat malam saya bertemu dengan teman."
    }
  },
  "土曜日": {
    level: "N5",
    reading: "どようび",
    meaning: "Hari Sabtu",
    components: [
      { char: "土", meaning: "Tanah", onyomi: "ド (do)", kunyomi: "つち (tsuchi)" },
      { char: "曜", meaning: "Hari", onyomi: "ヨウ (you)" },
      { char: "日", meaning: "Hari", onyomi: "ビ (bi)" }
    ],
    mnemonic: "Hari (曜日) elemen Tanah (土) = Hari Sabtu.",
    exampleSentence: {
      japanese: "土曜日に買い物します。",
      hiragana: "どようび に かいもの します。",
      translation: "Hari Sabtu saya berbelanja."
    }
  },
  "日曜日": {
    level: "N5",
    reading: "にちようび",
    meaning: "Hari Minggu",
    components: [
      { char: "日", meaning: "Matahari", onyomi: "ニチ (nichi)", kunyomi: "ひ (hi)" },
      { char: "曜", meaning: "Hari", onyomi: "ヨウ (you)" },
      { char: "日", meaning: "Hari", onyomi: "ビ (bi)" }
    ],
    mnemonic: "Hari (曜日) elemen Matahari (日) = Hari Minggu.",
    exampleSentence: {
      japanese: "日曜日は家で休 tambahkan/istirahat します。",
      hiragana: "にちようび は いえ で やすみます。",
      translation: "Hari Minggu istirahat di rumah."
    }
  },

  // FASILITAS & TRANSPORTASI
  "図書館": {
    level: "N5",
    components: [
      { char: "図", meaning: "Peta / Gambar", onyomi: "ト (to)", kunyomi: "はかる (hakaru)" },
      { char: "書", meaning: "Buku / Menulis", onyomi: "ショ (sho)", kunyomi: "かく (kaku)" },
      { char: "館", meaning: "Gedung / Hall", onyomi: "カン (kan)" }
    ],
    mnemonic: "Gedung (館) penyimpanan koleksi peta (図) dan buku (書) = Perpustakaan.",
    exampleSentence: {
      japanese: "図書館で本を借ります。",
      hiragana: "としょかん で ほん を かります。",
      translation: "Meminjam buku di perpustakaan."
    }
  },
  "美術館": {
    level: "N4",
    reading: "びじゅつかん",
    meaning: "Museum seni",
    components: [
      { char: "美", meaning: "Indah", onyomi: "ビ (bi)", kunyomi: "utsukushii" },
      { char: "術", meaning: "Seni / Teknik", onyomi: "ジュツ (jutsu)" },
      { char: "館", meaning: "Gedung", onyomi: "カン (kan)" }
    ],
    mnemonic: "Gedung (館) pemamer karya seni (術) yang indah (美) = Museum Seni.",
    exampleSentence: {
      japanese: "美術館で絵を見ます。",
      hiragana: "びじゅつかん で え を みます。",
      translation: "Melihat lukisan di museum seni."
    }
  },
  "大使館": {
    level: "N4",
    reading: "たいしかん",
    meaning: "Kedutaan besar",
    components: [
      { char: "大", meaning: "Besar", onyomi: "タイ (tai)" },
      { char: "使", meaning: "Utusan / Menggunakan", onyomi: "シ (shi)" },
      { char: "館", meaning: "Gedung", onyomi: "カン (kan)" }
    ],
    mnemonic: "Gedung (館) tempat kediaman utusan besar (大使) negara = Kedutaan Besar.",
    exampleSentence: {
      japanese: "大使館でビザを申請します。",
      hiragana: "たいしかん で ビザ を しんせい します。",
      translation: "Mengajukan visa di kedutaan besar."
    }
  },
  "地下鉄": {
    level: "N5",
    components: [
      { char: "地", meaning: "Bumi / Tanah", onyomi: "チ (chi)" },
      { char: "下", meaning: "Bawah", onyomi: "カ (ka)", kunyomi: "した (shita)" },
      { char: "鉄", meaning: "Besi", onyomi: "テツ (tetsu)" }
    ],
    mnemonic: "Jalur besi kereta (鉄) di bawah (下) tanah (地) = Kereta Bawah Tanah (Subway).",
    exampleSentence: {
      japanese: "地下鉄に乗って行きます。",
      hiragana: "ちかてつ に のって いきます。",
      translation: "Pergi dengan naik kereta bawah tanah."
    }
  },
  "新幹線": {
    level: "N4",
    reading: "しんかんせん",
    meaning: "Kereta cepat Shinkansen",
    components: [
      { char: "新", meaning: "Baru", onyomi: "シン (shin)" },
      { char: "幹", meaning: "Jalur Batang Utama", onyomi: "カン (kan)" },
      { char: "線", meaning: "Jalur / Garis", onyomi: "セン (sen)" }
    ],
    mnemonic: "Jalur rel baru (新) utama (幹線) untuk kereta super cepat = Shinkansen.",
    exampleSentence: {
      japanese: "新幹線で東京から大阪へ行きます。",
      hiragana: "しんかんせん で とうきょう から おおさか へ いきます。",
      translation: "Pergi dari Tokyo ke Osaka naik Shinkansen."
    }
  },
  "郵便局": {
    level: "N4",
    components: [
      { char: "郵", meaning: "Pos / Surat", onyomi: "ユウ (yuu)" },
      { char: "便", meaning: "Kemudahan / Berita", onyomi: "ビン (bin)" },
      { char: "局", meaning: "Biro / Kantor", onyomi: "キョク (kyoku)" }
    ],
    mnemonic: "Kantor biro (局) pengiriman surat pos (郵) dan berita (便) = Kantor Pos.",
    exampleSentence: {
      japanese: "郵便局で手紙を出します。",
      hiragana: "ゆうびんきょく で てがみ を だします。",
      translation: "Mengirim surat di kantor pos."
    }
  },
  "交番": {
    level: "N5",
    reading: "こうばん",
    meaning: "Pos polisi",
    components: [
      { char: "交", meaning: "Saling / Lalu Lintas", onyomi: "コウ (kou)" },
      { char: "番", meaning: "Nomor / Tugas Jaga", onyomi: "バン (ban)" }
    ],
    mnemonic: "Pos tempat polisi bersiaga menjaga (番) ketertiban lalu lintas (交) = Pos Polisi.",
    exampleSentence: {
      japanese: "交番で道を尋ねます。",
      hiragana: "こうばん で みち を たずねます。",
      translation: "Bertanya jalan di pos polisi."
    }
  },
  "会社員": {
    level: "N5",
    reading: "かいしゃいん",
    meaning: "Karyawan perusahaan",
    components: [
      { char: "会", meaning: "Perkumpulan", onyomi: "カイ (kai)" },
      { char: "社", meaning: "Perusahaan", onyomi: "シャ (sha)" },
      { char: "員", meaning: "Anggota / Pegawai", onyomi: "イン (in)" }
    ],
    mnemonic: "Anggota (員) pegawai yang bekerja di kantor perusahaan (会社) = Karyawan Perusahaan.",
    exampleSentence: {
      japanese: "兄は会社員です。",
      hiragana: "あに は かいしゃいん です。",
      translation: "Kakak laki-laki saya adalah karyawan perusahaan."
    }
  },
  "銀行員": {
    level: "N5",
    components: [
      { char: "銀", meaning: "Perak", onyomi: "ギン (gin)" },
      { char: "行", meaning: "Bank / Pergi", onyomi: "コウ (kou)" },
      { char: "員", meaning: "Anggota", onyomi: "イン (in)" }
    ],
    mnemonic: "Pegawai anggota (員) institusi keuangan bank (銀行) = Pegawai Bank.",
    exampleSentence: {
      japanese: "彼女は銀行員として働いています。",
      hiragana: "かのじょ は ぎんこういん とし て はたらいています。",
      translation: "Dia bekerja sebagai pegawai bank."
    }
  },
  "医者": {
    level: "N5",
    components: [
      { char: "医", meaning: "Medis / Pengobatan", onyomi: "イ (i)" },
      { char: "者", meaning: "Orang / Ahli", onyomi: "シャ (sha)", kunyomi: "もの (mono)" }
    ],
    mnemonic: "Orang (者) ahli dalam bidang pengobatan medis (医) = Dokter.",
    exampleSentence: {
      japanese: "将来医者になりたいです。",
      hiragana: "しょうらい いしゃ に なりたい です。",
      translation: "Saya ingin menjadi dokter di masa depan."
    }
  },
};
