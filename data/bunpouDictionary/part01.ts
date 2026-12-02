import type { BunpouDictionaryEntry } from "@/types";

export const bunpouDictionaryDataPart01: BunpouDictionaryEntry[] = [
  {
    id: "bp_de_place",
    pattern: "～で (Tempat Aksi)",
    romajiPattern: "~de (action location)",
    meaning: "Di (Menyatakan tempat terjadinya suatu kegiatan/aksi)",
    formula: "Kata Benda (Tempat) + で + Kata Kerja Aksi",
    level: "N5",
    category: "Partikel",
    explanation: "Partikel で (de) digunakan untuk menandai tempat di mana suatu kegiatan atau aksi aktif dilakukan. Berbeda dengan に (ni) yang menyatakan keberadaan diam.",
    exampleSentences: [
      {
        japanese: "図書館で本を読みます。",
        hiragana: "としょかん で ほん を よみます。",
        translation: "Saya membaca buku di perpustakaan."
      },
      {
        japanese: "レストランで昼ご飯を食べました。",
        hiragana: "レストラン で ひるごはん を たべました。",
        translation: "Saya makan siang di restoran."
      },
      {
        japanese: "公園で友達とサッカーをします。",
        hiragana: "こうえん で ともだち と サッカー を します。",
        translation: "Saya bermain sepak bola dengan teman di taman."
      },
      {
        japanese: "昨日、デパートで新しい服を買いました。",
        hiragana: "きのう、デパート で あたらしい ふく を かいました。",
        translation: "Kemarin saya membeli baju baru di toserba."
      },
      {
        japanese: "静かな部屋で試験の勉強をします。",
        hiragana: "しずかな へや で しけん の べんきょう を します。",
        translation: "Saya belajar untuk ujian di kamar yang tenang."
      }
    ],
    notes: "Perbedaan: で untuk aksi aktif (misal: makan di toko), sedangkan に untuk keberadaan (misal: ada di toko) atau tujuan perpindahan.",
    tags: ["N5", "Partikel", "Tempat"]
  },
  {
    id: "bp_de_means",
    pattern: "～で (Alat / Sarana / Bahasa)",
    romajiPattern: "~de (means / instrument)",
    meaning: "Dengan / Menggunakan / Dalam (Alat, sarana transportasi, atau bahasa)",
    formula: "Kata Benda (Alat/Bahasa/Kendaraan) + で",
    level: "N5",
    category: "Partikel",
    explanation: "Partikel で menandai alat, sarana transportasi, atau bahasa yang digunakan untuk melakukan suatu aksi.",
    exampleSentences: [
      {
        japanese: "電車で会社へ行きます。",
        hiragana: "でんしゃ で かいしゃ へ いきます。",
        translation: "Saya pergi ke kantor dengan kereta."
      },
      {
        japanese: "日本語で話してください。",
        hiragana: "にほんご で はなして ください。",
        translation: "Tolong bicara dalam bahasa Jepang."
      },
      {
        japanese: "はしで美味しいラーメンを食べます。",
        hiragana: "はし で おいしい ラーメン を たべます。",
        translation: "Saya makan ramen lezat menggunakan sumpit."
      },
      {
        japanese: "はさみで紙を切ってください。",
        hiragana: "はさみ で かみ を きって ください。",
        translation: "Tolong potong kertas dengan gunting."
      },
      {
        japanese: "飛行機で東京から大阪まで行きました。",
        hiragana: "ひこうき で とうきょう から おおさか まで いきました。",
        translation: "Saya pergi dari Tokyo ke Osaka dengan pesawat terbang."
      }
    ],
    notes: "Jika berjalan kaki, gunakan 歩いて (aruite) tanpa partikel で.",
    tags: ["N5", "Partikel", "Sarana"]
  },
  {
    id: "bp_ni_destination",
    pattern: "～に (Tujuan / Keberadaan / Waktu)",
    romajiPattern: "~ni (destination / location)",
    meaning: "Ke / Di / Pada (Menyatakan tujuan arah, waktu spesifik, atau titik keberadaan)",
    formula: "Kata Benda (Tempat / Waktu) + に + Kata Kerja",
    level: "N5",
    category: "Partikel",
    explanation: "Partikel に (ni) memiliki 3 fungsi utama: (1) Menandai tujuan pergerakan (ke stasiun), (2) Menandai waktu spesifik berangka (jam 7), dan (3) Menandai tempat keberadaan benda/orang (ada di kamar).",
    exampleSentences: [
      {
        japanese: "朝8時に学校へ行きます。",
        hiragana: "あさ はちじ に がっこう へ いきます。",
        translation: "Jam 8 pagi saya pergi ke sekolah."
      },
      {
        japanese: "部屋に猫がいます。",
        hiragana: "へや に ねこ が います。",
        translation: "Di kamar ada kucing."
      },
      {
        japanese: "机の上に辞書があります。",
        hiragana: "つくえ の うえ に じしょ が あります。",
        translation: "Di atas meja ada kamus."
      },
      {
        japanese: "日曜日に友達の家に行きます。",
        hiragana: "にちようび に ともだち の いえ に いきます。",
        translation: "Pada hari Minggu saya pergi ke rumah teman."
      },
      {
        japanese: "来月、京都に旅行します。",
        hiragana: "らいげつ、きょうと に りょこう します。",
        translation: "Bulan depan saya akan berwisata ke Kyoto."
      }
    ],
    notes: "Jika waktu berupa kata relatif (seperti 'besok', 'hari ini', 'minggu depan'), jangan gunakan partikel に.",
    tags: ["N5", "Partikel", "Waktu", "Tujuan"]
  },
  {
    id: "bp_he_direction",
    pattern: "～へ (Arah Tujuan)",
    romajiPattern: "~e (direction)",
    meaning: "Ke / Menuju (Arah pergerakan)",
    formula: "Kata Benda (Tempat) + へ + 行きます/来ます/帰ります",
    level: "N5",
    category: "Partikel",
    explanation: "Partikel へ (ditulis hiragana he tetapi dibaca 'e') menekankan arah pergerakan menuju suatu tempat.",
    exampleSentences: [
      {
        japanese: "日本へ行きます。",
        hiragana: "にほん へ いきます。",
        translation: "Pergi ke (menuju) Jepang."
      },
      {
        japanese: "毎日何時に家へ帰りますか。",
        hiragana: "まいにち なんじ に いえ へ かえります か。",
        translation: "Setiap hari jam berapa kamu pulang ke rumah?"
      },
      {
        japanese: "来週、北海道へ遊びに行きます。",
        hiragana: "らいしゅう、ほっかいどう へ あそび に いきます。",
        translation: "Minggu depan saya pergi main ke Hokkaido."
      },
      {
        japanese: "風邪をひいたので病院へ行きます。",
        hiragana: "かぜ を ひいた ので びょういん へ いきます。",
        translation: "Karena kena flu, saya pergi ke rumah sakit."
      },
      {
        japanese: "友達と一緒に映画館へ行きました。",
        hiragana: "ともだち と いっしょ に えいがかん へ いきました。",
        translation: "Saya pergi ke bioskop bersama teman."
      }
    ],
    notes: "Mirip dengan partikel に untuk tujuan pergerakan.",
    tags: ["N5", "Partikel", "Arah"]
  },
  {
    id: "bp_wo_object",
    pattern: "～を (Objek Langsung)",
    romajiPattern: "~wo (direct object)",
    meaning: "Menandai objek langsung dari kata kerja transitif",
    formula: "Kata Benda (Objek) + を + Kata Kerja Transitif",
    level: "N5",
    category: "Partikel",
    explanation: "Partikel を (wo / dibaca 'o') digunakan untuk menghubungkan objek yang dikenai pekerjaan langsung oleh kata kerja transitif.",
    exampleSentences: [
      {
        japanese: "お茶を飲みます。",
        hiragana: "おちゃ を のみます。",
        translation: "Saya minum teh."
      },
      {
        japanese: "日本語を勉強します。",
        hiragana: "にほんご を べんきょう します。",
        translation: "Saya belajar bahasa Jepang."
      },
      {
        japanese: "毎朝、新聞を読みます。",
        hiragana: "まいあさ、しんぶん を よみます。",
        translation: "Setiap pagi saya membaca koran."
      },
      {
        japanese: "夜、テレビを見ます。",
        hiragana: "よる、テレビ を みます。",
        translation: "Malam hari saya menonton TV."
      },
      {
        japanese: "友達に手紙を書きました。",
        hiragana: "ともだち に てがみ を かきました。",
        translation: "Saya menulis surat untuk teman."
      }
    ],
    notes: "Ditulis dengan huruf hiragana を (wo) tetapi selalu dilafalkan 'o'.",
    tags: ["N5", "Partikel", "Objek"]
  },
  {
    id: "bp_ga_subject",
    pattern: "～が (Subjek / Kemampuan)",
    romajiPattern: "~ga (subject / ability)",
    meaning: "Partikel Penanda Subjek / Kemampuan / Keberadaan",
    formula: "Subjek + が + Sifat / Kemampuan / Keberadaan",
    level: "N5",
    category: "Partikel",
    explanation: "Partikel が (ga) digunakan untuk menonjolkan subjek utama kalimat, serta digunakan mendampingi kata sifat/keinginan/kemampuan seperti 好き (suki), 上手 (jouzu), できます (dekimasu), dan あります/います.",
    exampleSentences: [
      {
        japanese: "私は日本語が話せます。",
        hiragana: "わたし は にほんご が はなせます。",
        translation: "Saya bisa berbicara bahasa Jepang."
      },
      {
        japanese: "雨が降っています。",
        hiragana: "あめ が ふっています。",
        translation: "Hujan sedang turun."
      },
      {
        japanese: "私は辛い料理が好きです。",
        hiragana: "わたし は からい りょうり が すき です。",
        translation: "Saya suka masakan pedas."
      },
      {
        japanese: "あそこに綺麗な花があります。",
        hiragana: "あそこ に きれいな はな が あります。",
        translation: "Di sana ada bunga yang indah."
      },
      {
        japanese: "お腹が痛いです。",
        hiragana: "おなか が いたい です。",
        translation: "Perut saya sakit."
      }
    ],
    notes: "Gunakan が (bukan を) sebelum できます (bisa), 好き (suka), ほしい (ingin), あります/います (ada).",
    tags: ["N5", "Partikel", "Subjek"]
  },
  {
    id: "bp_mo_also",
    pattern: "～も (Juga / Pun)",
    romajiPattern: "~mo (also / too)",
    meaning: "Juga / Pun (Menyatakan kesamaan)",
    formula: "Kata Benda + も",
    level: "N5",
    category: "Partikel",
    explanation: "Partikel も (mo) menggantikan は (wa), が (ga), atau を (wo) untuk menyatakan bahwa subjek/objek memiliki kondisi yang sama.",
    exampleSentences: [
      {
        japanese: "私も学生です。",
        hiragana: "わたし も がくせい です。",
        translation: "Saya juga seorang siswa."
      },
      {
        japanese: "どこへも行きません。",
        hiragana: "どこ へ も いきません。",
        translation: "Saya tidak pergi ke mana pun."
      },
      {
        japanese: "父は会社員です。母も会社員です。",
        hiragana: "ちち は かいしゃいん です。はは も かいしゃいん です。",
        translation: "Ayah pegawai kantor. Ibu juga pegawai kantor."
      },
      {
        japanese: "教室に誰もいません。",
        hiragana: "きょうしつ に だれ も いません。",
        translation: "Di ruang kelas tidak ada siapa pun."
      },
      {
        japanese: "今朝、何も食べませんでした。",
        hiragana: "けさ、なに も たべませんでした。",
        translation: "Tadi pagi saya tidak makan apa pun."
      }
    ],
    notes: "Dapat digabungkan dengan kata tanya + も + negatif untuk arti 'tidak sama sekali' (misal: 何も tidak ada apa-apa).",
    tags: ["N5", "Partikel", "Persamaan"]
  },
  {
    id: "bp_to_and_with",
    pattern: "～と (Dan / Bersama)",
    romajiPattern: "~to (and / with)",
    meaning: "Dan (Penggabungan terbatas) / Bersama (Teman aksi)",
    formula: "Kata Benda A + と + Kata Benda B / Kata Benda (Orang) + と + Aksi",
    level: "N5",
    category: "Partikel",
    explanation: "Partikel と memiliki dua fungsi: (1) Menyebutkan daftar kata benda secara pasti (dan), (2) Menyatakan melakukan sesuatu bersama orang lain.",
    exampleSentences: [
      {
        japanese: "友達と映画館へ行きました。",
        hiragana: "ともだち と えいがかん へ いきました。",
        translation: "Saya pergi ke bioskop bersama teman."
      },
      {
        japanese: "パンと牛乳を買いました。",
        hiragana: "パン と ぎゅうにゅう を かいました。",
        translation: "Saya membeli roti dan susu."
      },
      {
        japanese: "家族と一緒に旅行します。",
        hiragana: "かぞく と いっしょ に りょこう します。",
        translation: "Saya berlibur bersama dengan keluarga."
      },
      {
        japanese: "ノートとペンを準備してください。",
        hiragana: "ノート と ペン を じゅんび してください。",
        translation: "Tolong siapkan buku catatan dan pena."
      },
      {
        japanese: "先生と日本語で話しました。",
        hiragana: "せんせい と にほんご で はなしました。",
        translation: "Saya berbicara dalam bahasa Jepang bersama guru."
      }
    ],
    notes: "Untuk 'bersama sendirian', gunakan 1人で (hitoride).",
    tags: ["N5", "Partikel", "Penggabungan"]
  },
  {
    id: "bp_kara_node",
    pattern: "～から / ～ので (Alasan / Sebab)",
    romajiPattern: "~kara / ~node (because / since)",
    meaning: "Karena... / Oleh sebab...",
    formula: "Kalimat A + から / ので + Kalimat B (Alasan)",
    level: "N5",
    category: "Partikel",
    explanation: "Digunakan untuk menjelaskan alasan terjadinya suatu tindakan. から lebih subyektif/personal, sedangkan ので lebih sopan dan objektif.",
    exampleSentences: [
      {
        japanese: "雨が降っているから、傘を持っていきます。",
        hiragana: "あめ が ふっている から、かさ を もっていきます。",
        translation: "Karena hujan sedang turun, saya membawa payung."
      },
      {
        japanese: "時間がありませんので、急ぎましょう。",
        hiragana: "じかん が ありません ので、いそぎましょう。",
        translation: "Karena tidak ada waktu, mari kita bergegas."
      },
      {
        japanese: "頭が痛いので、今日は早く寝ます。",
        hiragana: "あたま が いたい ので、きょう は はやく ねます。",
        translation: "Karena kepala saya sakit, hari ini saya tidur cepat."
      },
      {
        japanese: "美味しいから、たくさん食べました。",
        hiragana: "おいしい から、たくさん たべました。",
        translation: "Karena enak, saya makan banyak."
      },
      {
        japanese: "バスが遅れたので、遅刻しました。",
        hiragana: "バス が おくれた ので、ちこく しました。",
        translation: "Karena bus terlambat, saya jadi terlambat."
      }
    ],
    notes: "Sebelum ので, kata sifat-na dan kata benda harus ditambahi な (misal: 好きなので).",
    tags: ["N5", "Partikel", "Alasan"]
  },

  // ==========================================
  // KEWAJIBAN, LARANGAN & KEBUTUHAN (N5 & N4)
  // ==========================================
  {
    id: "bp_nakereba_naragai",
    pattern: "～しなければなりません / ～ないと (Harus)",
    romajiPattern: "~nakereba narimasen / ~naito (must / have to)",
    meaning: "Harus melakukan...",
    formula: "Kata Kerja [Bentuk ない -> なければなりません / ないと]",
    level: "N5",
    category: "Ungkapan & Keinginan",
    explanation: "Menyatakan kewajiban atau keharusan mutlak yang wajib dilaksanakan.",
    exampleSentences: [
      {
        japanese: "毎日薬を飲まなければなりません。",
        hiragana: "まいにち くすり を のまなければ なりません。",
        translation: "Setiap hari saya harus minum obat."
      },
      {
        japanese: "明日、早く起きないと。",
        hiragana: "あした、はやく おきないと。",
        translation: "Besok saya harus bangun cepat."
      },
      {
        japanese: "パスポートを見せなければなりません。",
        hiragana: "パスポート を みせなければ なりません。",
        translation: "Anda harus memperlihatkan paspor."
      },
      {
        japanese: "レポートを今日中に提出しなければなりません。",
        hiragana: "レポート を きょうじゅう に ていしゅつ しなければ なりません。",
        translation: "Laporan harus dikumpulkan hari ini juga."
      },
      {
        japanese: "もう帰らないと。",
        hiragana: "もう かえらないと。",
        translation: "Saya sudah harus pulang sekarang."
      }
    ],
    notes: "Dalam percakapan kasual sehari-hari, cukup gunakan singkatan ～ないと (naito) atau ～なくちゃ (nakucha).",
    tags: ["N5", "Kewajiban", "Harus"]
  },
];
