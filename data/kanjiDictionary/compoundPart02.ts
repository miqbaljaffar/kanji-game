import type { CompoundBreakdown } from "./compoundTypes";

export const compoundPart02: Record<string, CompoundBreakdown> = {
  "研究者": {
    level: "N4",
    reading: "けんきゅうしゃ",
    meaning: "Peneliti",
    components: [
      { char: "研", meaning: "Meneliti", onyomi: "ケン (ken)" },
      { char: "究", meaning: "Mendalami", onyomi: "キュウ (kyuu)" },
      { char: "者", meaning: "Orang", onyomi: "シャ (sha)" }
    ],
    mnemonic: "Orang (者) yang mendedikasikan hidup meneliti (研) dan mendalami sains (究) = Peneliti.",
    exampleSentence: {
      japanese: "大学で研究者として働きます。",
      hiragana: "だいがく で けんきゅうしゃ とし て はたらきます。",
      translation: "Bekerja sebagai peneliti di universitas."
    }
  },
  "手紙": {
    level: "N5",
    components: [
      { char: "手", meaning: "Tangan", onyomi: "シュ (shu)", kunyomi: "て (te)" },
      { char: "紙", meaning: "Kertas", onyomi: "シ (shi)", kunyomi: "かみ (kami)" }
    ],
    mnemonic: "Lembaran kertas (紙) yang ditulis oleh genggaman tangan (手) = Surat.",
    exampleSentence: {
      japanese: "国のお母さんに手紙を書きます。",
      hiragana: "くに の おかあさん に てがみ を かきます。",
      translation: "Menulis surat untuk ibu di kampung halaman."
    }
  },
  "新聞": {
    level: "N5",
    components: [
      { char: "新", meaning: "Baru", onyomi: "シン (shin)" },
      { char: "聞", meaning: "Mendengar / Berita", onyomi: "ブン (bun)", kunyomi: "きく (kiku)" }
    ],
    mnemonic: "Kabar berita (聞) terbaru (新) yang dicetak = Koran.",
    exampleSentence: {
      japanese: "毎朝新聞を読みます。",
      hiragana: "まいあさ しんぶん を よみます。",
      translation: "Setiap pagi membaca koran."
    }
  },
  "電車": {
    level: "N5",
    components: [
      { char: "電", meaning: "Listrik", onyomi: "デン (den)" },
      { char: "車", meaning: "Kendaraan / Mobil", onyomi: "シャ (sha)", kunyomi: "くるま (kuruma)" }
    ],
    mnemonic: "Kendaraan (車) yang digerakkan oleh tenaga listrik (電) = Kereta Listrik.",
    exampleSentence: {
      japanese: "毎日電車で学校に行きます。",
      hiragana: "まいにち でんしゃ で がっこう に いきます。",
      translation: "Setiap hari saya pergi ke sekolah menggunakan kereta listrik."
    }
  },
  "勉強": {
    level: "N4",
    reading: "べんきょう",
    meaning: "Belajar",
    components: [
      { char: "勉", meaning: "Berusaha keras", onyomi: "ベン (ben)" },
      { char: "強", meaning: "Kuat", onyomi: "キョウ (kyou)", kunyomi: "つよい (tsuyoi)" }
    ],
    mnemonic: "Berusaha keras (勉) agar menjadi kuat (強) dalam ilmu pengetahuan = Belajar.",
    exampleSentence: {
      japanese: "日本語を勉強します。",
      hiragana: "にほんご を べんきょう します。",
      translation: "Saya belajar bahasa Jepang."
    }
  },
  "病院": {
    level: "N5",
    components: [
      { char: "病", meaning: "Sakit / Penyakit", onyomi: "ビョウ (byou)" },
      { char: "院", meaning: "Institusi / Gedung", onyomi: "イン (in)" }
    ],
    mnemonic: "Gedung atau institusi (院) khusus untuk orang yang sedang sakit (病) = Rumah Sakit.",
    exampleSentence: {
      japanese: "風邪をひいたので病院へ行きます。",
      hiragana: "かぜ を ひいた ので びょういん へ いきます。",
      translation: "Karena kena flu, saya pergi ke rumah sakit."
    }
  },
  "暗証番号": {
    level: "N4",
    components: [
      { char: "暗", meaning: "Gelap / Rahasia", onyomi: "アン (an)" },
      { char: "証", meaning: "Bukti / Verifikasi", onyomi: "ショウ (shou)" },
      { char: "番", meaning: "Nomor / Giliran", onyomi: "バン (ban)" },
      { char: "号", meaning: "Kode / Angka", onyomi: "ゴウ (gou)" }
    ],
    mnemonic: "Nomor kode (番号) rahasia (暗) untuk verifikasi identitas (証) = Nomor PIN.",
    exampleSentence: {
      japanese: "銀行で暗証番号を入力します。",
      hiragana: "ぎんこう で あんしょうばんごう を にゅうりょく します。",
      translation: "Saya memasukkan nomor PIN di bank."
    }
  },
  "飛行機": {
    level: "N5",
    components: [
      { char: "飛", meaning: "Terbang", onyomi: "ヒ (hi)", kunyomi: "とぶ (tobu)" },
      { char: "行", meaning: "Pergi / Melakukan", onyomi: "コウ (kou)", kunyomi: "いく (iku)" },
      { char: "機", meaning: "Mesin / Pesawat", onyomi: "キ (ki)" }
    ],
    mnemonic: "Mesin (機) yang terbang (飛) dan pergi (行) melintasi angkasa = Pesawat Terbang.",
    exampleSentence: {
      japanese: "飛行機で日本へ行きます。",
      hiragana: "ひこうき で にほん へ いきます。",
      translation: "Pergi ke Jepang menggunakan pesawat terbang."
    }
  },
  "救急車": {
    level: "N4",
    components: [
      { char: "救", meaning: "Menyelamatkan", onyomi: "キュウ (kyuu)" },
      { char: "急", meaning: "Darurat / Cepat", onyomi: "キュウ (kyuu)", kunyomi: "いそぐ (isogu)" },
      { char: "車", meaning: "Kendaraan / Mobil", onyomi: "シャ (sha)", kunyomi: "くるま (kuruma)" }
    ],
    mnemonic: "Kendaraan (車) yang bergerak darurat/cepat (急) untuk menyelamatkan nyawa (救) = Ambulans.",
    exampleSentence: {
      japanese: "すぐに救急車を呼びました。",
      hiragana: "すぐに きゅうきゅうしゃ を よびました。",
      translation: "Saya segera memanggil mobil ambulans."
    }
  },
  "忘年会": {
    level: "N4",
    components: [
      { char: "忘", meaning: "Melupakan", onyomi: "ボウ (bou)" },
      { char: "年", meaning: "Tahun", onyomi: "ネン (nen)", kunyomi: "とし (toshi)" },
      { char: "会", meaning: "Pesta / Pertemuan", onyomi: "カイ (kai)", kunyomi: "あう (au)" }
    ],
    mnemonic: "Pesta perkumpulan (会) untuk melupakan (忘) kesusahan selama satu tahun (年) = Pesta Akhir Tahun.",
    exampleSentence: {
      japanese: "会社の人と忘年会をします。",
      hiragana: "かいしゃ の ひと と ぼうねんかい を します。",
      translation: "Mengadakan pesta akhir tahun bersama rekan kantor."
    }
  },
  "日本語": {
    level: "N5",
    components: [
      { char: "日", meaning: "Matahari / Jepang", onyomi: "ニチ (nichi)" },
      { char: "本", meaning: "Asal / Buku", onyomi: "ホン (hon)" },
      { char: "語", meaning: "Bahasa", onyomi: "ゴ (go)" }
    ],
    mnemonic: "Bahasa (語) dari negeri asal (本) matahari (日) = Bahasa Jepang.",
    exampleSentence: {
      japanese: "日本語はとても面白いです。",
      hiragana: "にほんご は とても おもしろい です。",
      translation: "Bahasa Jepang sangat menarik."
    }
  },
  "学校": {
    level: "N5",
    components: [
      { char: "学", meaning: "Belajar / Ilmu", onyomi: "ガク (gaku)" },
      { char: "校", meaning: "Bangunan / Sekolah", onyomi: "コウ (kou)" }
    ],
    mnemonic: "Bangunan (校) tempat belajar ilmu (学) = Sekolah.",
    exampleSentence: {
      japanese: "朝8時に学校へ行きます。",
      hiragana: "あさ はちじ に がっこう へ いきます。",
      translation: "Jam 8 pagi saya pergi ke sekolah."
    }
  },
  "学生": {
    level: "N5",
    components: [
      { char: "学", meaning: "Belajar", onyomi: "ガク (gaku)" },
      { char: "生", meaning: "Lahir / Orang", onyomi: "セイ (sei)" }
    ],
    mnemonic: "Orang yang sedang dalam proses belajar (学) = Siswa / Pelajar.",
    exampleSentence: {
      japanese: "私は大学の学生です。",
      hiragana: "わたし は だいがく の がくせい です。",
      translation: "Saya adalah mahasiswa universitas."
    }
  },
  "電話": {
    level: "N5",
    components: [
      { char: "電", meaning: "Listrik", onyomi: "デン (den)" },
      { char: "話", meaning: "Bicara", onyomi: "ワ (wa)" }
    ],
    mnemonic: "Berbicara (話) menggunakan sinyal listrik (電) = Telepon.",
    exampleSentence: {
      japanese: "友達に電話をかけます。",
      hiragana: "ともだち に でんわ を かけます。",
      translation: "Saya menelepon teman."
    }
  },
  "映画館": {
    level: "N5",
    components: [
      { char: "映", meaning: "Memantulkan / Bayangan", onyomi: "エイ (ei)" },
      { char: "画", meaning: "Gambar / Gambar Bergerak", onyomi: "ガ (ga)" },
      { char: "館", meaning: "Gedung / Aula", onyomi: "カン (kan)" }
    ],
    mnemonic: "Gedung (館) pemutaran gambar (画) pantulan (映) = Gedung Bioskop.",
    exampleSentence: {
      japanese: "週末に映画館で映画を見ます。",
      hiragana: "しゅうまつ に えいがかん で えいが を みます。",
      translation: "Di akhir pekan melihat film di bioskop."
    }
  },
  "自動車": {
    level: "N5",
    components: [
      { char: "自", meaning: "Sendiri", onyomi: "ジ (ji)" },
      { char: "動", meaning: "Bergerak", onyomi: "ドウ (dou)" },
      { char: "車", meaning: "Kendaraan", onyomi: "シャ (sha)" }
    ],
    mnemonic: "Kendaraan (車) yang bergerak (動) sendiri (自) menggunakan mesin = Mobil.",
    exampleSentence: {
      japanese: "父は新しい自動車を買いました。",
      hiragana: "ちち は あたらしい じどうしゃ を かいました。",
      translation: "Ayah saya membeli mobil baru."
    }
  },
  "自転車": {
    level: "N5",
    components: [
      { char: "自", meaning: "Sendiri", onyomi: "ジ (ji)" },
      { char: "転", meaning: "Berputar / Mengayuh", onyomi: "テン (ten)" },
      { char: "車", meaning: "Kendaraan / Roda", onyomi: "シャ (sha)" }
    ],
    mnemonic: "Kendaraan roda (車) yang dikayuh berputar (転) oleh tenaga sendiri (自) = Sepeda.",
    exampleSentence: {
      japanese: "自転車で駅まで行きます。",
      hiragana: "じてんしゃ で えき まで いきます。",
      translation: "Pergi ke stasiun dengan sepeda."
    }
  },
  "天気予報": {
    level: "N4",
    components: [
      { char: "天", meaning: "Langit", onyomi: "テン (ten)" },
      { char: "気", meaning: "Udara / Cuaca", onyomi: "キ (ki)" },
      { char: "予", meaning: "Sebelumnya / Prediksi", onyomi: "ヨ (yo)" },
      { char: "報", meaning: "Laporan / Kabar", onyomi: "ホウ (hou)" }
    ],
    mnemonic: "Laporan kabar (報) ramalan (予) kondisi udara langit (天気) = Perkiraan Cuaca.",
    exampleSentence: {
      japanese: "テレビで天気予報を確認します。",
      hiragana: "テレビ で てんきよほう を かくにん します。",
      translation: "Memeriksa ramalan cuaca di TV."
    }
  }
};
