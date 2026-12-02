import type { BunpouDictionaryEntry } from "@/types";

export const bunpouDictionaryDataPart05: BunpouDictionaryEntry[] = [
  {
    id: "bp_shi_shi",
    pattern: "～し ～し (Selain itu... dan juga...)",
    romajiPattern: "~shi ~shi",
    meaning: "Selain... juga... (Menyebutkan beberapa alasan)",
    formula: "Bentuk Kasual + し",
    level: "N4",
    category: "Syarat & Perbandingan",
    explanation: "Menyebutkan lebih dari satu alasan yang mendukung suatu kesimpulan atau keputusan.",
    exampleSentences: [
      {
        japanese: "あの店は美味しいし、安いし、いつもいっぱいです。",
        hiragana: "あの みせ は おいしい し、やすい し、いつも いっぱい です。",
        translation: "Toko itu selain enak, harganya juga murah, makanya selalu ramai."
      },
      {
        japanese: "今日は雨だし、寒いし、どこへも行きません。",
        hiragana: "きょう は あめ だし、さむい し、どこ へ も いきません。",
        translation: "Hari ini selain hujan, dingin juga, jadi saya tidak pergi ke mana-mana."
      },
      {
        japanese: "彼女は頭がいいし、親切だし、みんなに人気があります。",
        hiragana: "かのじょ は あたま が いい し、しんせつ だし、みんな に にんき が あります。",
        translation: "Dia selain pintar, juga ramah, makanya populer di antara semua orang."
      },
      {
        japanese: "お腹がすいたし、喉がかわいたし、何か食べたいです。",
        hiragana: "おなか が すいた し、のど が かわいた し、なに か たべたい です。",
        translation: "Selain lapar, juga haus, saya ingin makan sesuatu."
      },
      {
        japanese: "駅に近いし、家賃も安いし、このアパートに決めました。",
        hiragana: "えき に ちかい し、やちん も やすい し、この アパート に きめました。",
        translation: "Selain dekat stasiun, sewa rumahnya juga murah, jadi saya memilih apartemen ini."
      }
    ],
    notes: "Memberikan kesan bahwa masih ada alasan pendukung lainnya.",
    tags: ["N4", "Alasan Alasan"]
  },

  // ==========================================
  // SOPAN & KEHORMATAN (N4)
  // ==========================================
  {
    id: "bp_keigo_respect",
    pattern: "お / ご ～ ください (Permintaan Sangat Sopan)",
    romajiPattern: "o / go ~ kudasai",
    meaning: "Silakan... (Bentuk Keigo Perintah Sangat Halus)",
    formula: "お + Kata Kerja [Stem] + ください / ご + Kata Benda Kango + ください",
    level: "N4",
    category: "Sopan & Kehormatan",
    explanation: "Digunakan dalam situasi bisnis, toko, stasiun, atau layanan publik untuk meminta tamu/pelanggan melakukan sesuatu dengan sangat sopan.",
    exampleSentences: [
      {
        japanese: "少々お待ちください。",
        hiragana: "しょうしょう おまち ください。",
        translation: "Silakan tunggu sebentar (sangat sopan)."
      },
      {
        japanese: "ご注意ください。",
        hiragana: "ごちゅうい ください。",
        translation: "Harap berhati-hati (sangat sopan)."
      },
      {
        japanese: "どうぞお入りください。",
        hiragana: "どうぞ おはいり ください。",
        translation: "Silakan masuk (sangat sopan)."
      },
      {
        japanese: "自由にお取りください。",
        hiragana: "じゆう に おとり ください。",
        translation: "Silakan ambil dengan bebas (sangat sopan)."
      },
      {
        japanese: "こちらにご記入ください。",
        hiragana: "こちら に ごきにゅう ください。",
        translation: "Silakan isi formulir di sebelah sini (sangat sopan)."
      }
    ],
    notes: "Gunakan お untuk kata asli Jepang (Wago) dan ご untuk kata serapan Cina (Kango).",
    tags: ["N4", "Keigo", "Sangat Sopan"]
  },
  {
    id: "bp_sonkeigo_form",
    pattern: "尊敬語 (Sonkeigo - Penghormatan Atasan)",
    romajiPattern: "Sonkeigo (respectful language)",
    meaning: "Bentuk Penghormatan (Meninggikan derajat posisi atasan/tamu)",
    formula: "Kata Kerja Khusus: いらっしゃる (pergi/datang/ada), おっしゃる (berkata), 召し上がる (makan/minum)",
    level: "N4",
    category: "Sopan & Kehormatan",
    explanation: "Digunakan saat membicarakan atau menanyakan aksi yang dilakukan oleh atasan, guru, atau pelanggan.",
    exampleSentences: [
      {
        japanese: "社長はもうお帰りになりました。",
        hiragana: "しゃちょう は もう おかえり に なりました。",
        translation: "Direktur sudah pulang (bentuk sangat hormat)."
      },
      {
        japanese: "先生は何を召し上がりますか。",
        hiragana: "せんせい は なに を めしあがります か。",
        translation: "Guru mau makan/minum apa? (sangat sopan)."
      },
      {
        japanese: "社長は今会議室にいらっしゃいます。",
        hiragana: "しゃちょう は いま かいぎしつ に いらっしゃいます。",
        translation: "Direktur sekarang ada di ruang rapat."
      },
      {
        japanese: "お客様が何とおっしゃいましたか。",
        hiragana: "おきゃくさま が なん と おっしゃいました か。",
        translation: "Pelanggan mengatakan apa? (sangat sopan)."
      },
      {
        japanese: "こちらの書類をご覧になりましたか。",
        hiragana: "こちら の しょるい を ごらん に なりました か。",
        translation: "Apakah Anda sudah melihat dokumen ini?"
      }
    ],
    notes: "Jangan pernah gunakan Sonkeigo untuk menyebutkan aksi diri sendiri.",
    tags: ["N4", "Sonkeigo", "Hormat"]
  },
  {
    id: "bp_kenjougo_form",
    pattern: "謙譲語 (Kenjougo - Bahasa Merendahkan Diri)",
    romajiPattern: "Kenjougo (humble language)",
    meaning: "Bentuk Merendah Diri (Menghormati lawan bicara dengan merendahkan aksi diri)",
    formula: "Kata Kerja Khusus: 参ります (pergi/datang), 申します (berkata), いただきます (makan/minum)",
    level: "N4",
    category: "Sopan & Kehormatan",
    explanation: "Digunakan ketika pembicara menceritakan aksinya sendiri di hadapan atasan atau pelanggan.",
    exampleSentences: [
      {
        japanese: "明日、社長の宅へ参ります。",
        hiragana: "あした、しゃちょう の たく へ まいります。",
        translation: "Besok saya akan berkunjung (merendah) ke kediaman Direktur."
      },
      {
        japanese: "私はキムと申します。",
        hiragana: "わたし は キム と もうします。",
        translation: "Nama saya (dipanggil) Kim (sangat sopan/merendah)."
      },
      {
        japanese: "喜んでお荷物をお持ちいたします。",
        hiragana: "よろこんで おにもつ を おもち いたします。",
        translation: "Dengan senang hati saya akan bawakan barang Anda."
      },
      {
        japanese: "先生のお宅でお茶をいただきました。",
        hiragana: "せんせい の おたく で おちゃ を いただきました。",
        translation: "Saya minum teh di kediaman guru (merendah)."
      },
      {
        japanese: "明日8時に駅でお目にかかります。",
        hiragana: "あした はちじ に えき で おめに かかります。",
        translation: "Besok jam 8 saya akan bertemu (merendah) Anda di stasiun."
      }
    ],
    notes: "Selalu digunakan untuk aksi diri sendiri/pihak internal kelompok.",
    tags: ["N4", "Kenjougo", "Merendah"]
  },
  // ============================================================
  // JLPT N3 — POLA TATA BAHASA LANJUT (40 Entry Resmi)
  // ============================================================
  {
    id: "n3bp_wo_motte",
    pattern: "～をもって",
    romajiPattern: "~ wo motte",
    meaning: "Dengan / Melalui / Atas dasar (menyatakan sarana formal, batas waktu, atau alasan)",
    formula: "Kata Benda + をもって + Kalimat",
    level: "N3",
    category: "Sopan & Kehormatan",
    explanation: "Pola formal yang berarti 'dengan (menggunakan)', 'dengan dasar', atau 'pada (batas waktu)'. Digunakan dalam situasi resmi, tertulis, atau perpisahan.",
    exampleSentences: [
      { japanese: "この工場では、安全をもって最優先です。", hiragana: "この こうじょう では、あんぜん をもって さいゆうせん です。", translation: "Di pabrik ini, keselamatan adalah prioritas utama." },
      { japanese: "本日をもって退社いたします。", hiragana: "ほんじつ をもって たいしゃ いたします。", translation: "Dengan ini (hari ini) saya mundur dari perusahaan." },
      { japanese: "書類をもって結果をお知らせします。", hiragana: "しょるい をもって けっか を おしらせ します。", translation: "Saya akan mengumumkan hasil melalui dokumen." },
      { japanese: "誠意をもって対応いたします。", hiragana: "せいい をもって たいおう いたします。", translation: "Kami akan menangani dengan itikad baik." }
    ],
    notes: "Lebih formal dari で. Digunakan dalam surat resmi, pidato, atau perjanjian.",
    tags: ["N3", "Formal", "Sarana"]
  },
  {
    id: "n3bp_ni_sakidachi",
    pattern: "～に先立ち / に先立って",
    romajiPattern: "~ ni sakidachi / ni sakatatte",
    meaning: "Sebelum / Di awal (menyatakan sesuatu yang dilakukan lebih dahulu dari event utama)",
    formula: "Kata Benda (Acara) / Kata Kerja bentuk kamus + に先立ち / に先立って",
    level: "N3",
    category: "Ungkapan & Keinginan",
    explanation: "Menyatakan bahwa suatu aksi persiapan dilakukan sebelum event besar dimulai. Biasanya untuk acara, rapat, proyek, peluncuran.",
    exampleSentences: [
      { japanese: "新しい法律は来年に先立ち実施される予定です。", hiragana: "あたらしい ほうりつ は らいねん にさきだち じっし される よてい です。", translation: "Undang-undang baru rencananya akan diberlakukan mulai tahun depan." },
      { japanese: "試験に先立って説明会が行われます。", hiragana: "しけん にさきだって せつめいかい が おこなわれます。", translation: "Sebelum ujian, akan diadakan sesi penjelasan." },
      { japanese: "出発に先立ち、パスポートの確認をしてください。", hiragana: "しゅっぱつ にさきだち、パスポート の かくにん を してください。", translation: "Sebelum berangkat, tolong periksa paspor Anda." }
    ],
    notes: "Lebih formal dari 前に (mae ni).",
    tags: ["N3", "Waktu", "Sebelum"]
  },
  {
    id: "n3bp_ga_kireru",
    pattern: "～がきれる / が切れる",
    romajiPattern: "~ ga kireru",
    meaning: "Habis / Putus / Mati total (menyatakan pasokan/tenaga yang habis sama sekali)",
    formula: "Kata Benda (pasokan: 電気, ガス, 水, お金, ネット) + が切れる",
    level: "N3",
    category: "Ungkapan & Keinginan",
    explanation: "「切れる」berarti 'terpotong / habis total'. Digunakan untuk listrik, gas, air, pulsa, kuota internet, dompet kosong dll yang benar-benar berhenti.",
    exampleSentences: [
      { japanese: "電気がきれて、真っ暗になった。", hiragana: "でんき がきれて、まっくら に なった。", translation: "Listrik mati, jadi gelap gulita." },
      { japanese: "途中でガスが切れて、料理ができなかった。", hiragana: "とちゅう で ガス が きれて、りょうり が できなかった。", translation: "Di tengah jalan gas habis, jadi tidak bisa masak." },
      { japanese: "旅行でお金が切れて、困った。", hiragana: "りょこう で おかね が きれて、こまった。", translation: "Uang habis saat liburan, jadi bingung." },
      { japanese: "この電池はもう切れている。", hiragana: "この でんち は もう きれている。", translation: "Baterai ini sudah habis total." }
    ],
    notes: "Beda dengan なくなる (hilang): きれる menekankan 'aliran/suplai yang terputus'.",
    tags: ["N3", "Kondisi", "Habis"]
  },
  {
    id: "n3bp_ni_mukatte",
    pattern: "～に向かって / ～ぶちまける",
    romajiPattern: "~ ni mukatte / buchimakeru",
    meaning: "Menuju / Ke arah (mengarahkan aksi); ぶちまける = mengeluarkan isi hati/meluapkan",
    formula: "Kata Benda (arah) + に向かって + Kata Kerja; （悩みなどを）ぶちまける",
    level: "N3",
    category: "Partikel",
    explanation: "に向かって: bergerak/berbicara menuju arah tertentu. ぶちまける (kata kerja N3): meluapkan perasaan (keluh kesah, rahasia, dll) sepenuhnya kepada orang.",
    exampleSentences: [
      { japanese: "彼は友達に向かって、いつも悩み事をぶちまけている。", hiragana: "かれ は ともだち にむかって、いつも なやみごと を ぶちまけて いる。", translation: "Dia selalu meluapkan masalahnya kepada temannya." },
      { japanese: "東京駅に向かって走った。", hiragana: "とうきょうえき にむかって はしった。", translation: "Saya berlari menuju Stasiun Tokyo." },
      { japanese: "会議で社長に向かって意見を言った。", hiragana: "かいぎ で しゃちょう にむかって いけん を いった。", translation: "Saya berpendapat kepada presiden direktur dalam rapat." }
    ],
    notes: "ぶちまける nuansanya: 'mengeluarkan semua isi' (seperti tumpah).",
    tags: ["N3", "Arah", "Perasaan"]
  },
  {
    id: "n3bp_mo_sara_ni",
    pattern: "～上に（うえに） / ～もさらに",
    romajiPattern: "~ ue ni / mo sara ni",
    meaning: "Selain itu / Terlebih lagi / Di atas itu (menambah poin buruk atau baik)",
    formula: "Klausa 1 (普通形) + 上に + Klausa 2; Kata Benda + もさらに",
    level: "N3",
    category: "Ungkapan & Keinginan",
    explanation: "Digunakan untuk menambahkan fakta kedua (biasanya memperparah atau memperbaiki) ke fakta pertama. Mirip だけでなく tapi penekanannya bertubi-tubi.",
    exampleSentences: [
      { japanese: "この靴はサイズが合わない上に、色もさらに悪い。", hiragana: "この くつ は サイズ が あわない うえに、いろ もさらに わるい。", translation: "Sepatu ini selain ukurannya tidak pas, warnanya juga jelek." },
      { japanese: "彼は頭がいい上に、スポーツもできる。", hiragana: "かれ は あたま が いい うえに、スポーツ も できる。", translation: "Dia selain pintar, juga jago olahraga." },
      { japanese: "風邪をひいた上に、財布もなくした。", hiragana: "かぜ を ひいた うえに、さいふ も なくした。", translation: "Selain sakit flu, dompet saya hilang lagi." }
    ],
    notes: "Pola ini sering dalam 'kesialan bertubi-tubi' — N3 favorite!",
    tags: ["N3", "Penambahan", "Urutan"]
  },
  {
    id: "n3bp_no_atari_ni",
    pattern: "～のあたりに / ～の辺りに",
    romajiPattern: "~ no atari ni",
    meaning: "Sekitar / Di sekitar (area tertentu yang tidak pasti tepatnya)",
    formula: "Kata Benda (tempat/waktu) + のあたりに",
    level: "N3",
    category: "Partikel",
    explanation: "Menyatakan area sekitar yang tidak spesifik persis. Bisa tempat (sekitar stasiun) atau waktu (sekitar jam 3). Mirip ごろ tapi nuansa lebih 'sekitar area'",
    exampleSentences: [
      { japanese: "あの店のあたりに、田中さんを見たことがある。", hiragana: "あの みせ のあたりに、たなか さん を みた こと が ある。", translation: "Saya pernah melihat Tanaka-san sekitar area toko itu." },
      { japanese: "5時のあたりに電話してください。", hiragana: "ごじ のあたりに でんわ してください。", translation: "Tolong telepon saya sekitar jam 5." },
      { japanese: "銀座のあたりに美味しいそば屋があるらしい。", hiragana: "ぎんざ のあたりに おいしい そばや が ある らしい。", translation: "Sepertinya ada warung soba enak di sekitar Ginza." }
    ],
    notes: "あたり juga bisa berarti 'orang-orang sekitar' (misal: 周りのあたり).",
    tags: ["N3", "Tempat", "Waktu"]
  },
  {
    id: "n3bp_toshitewa",
    pattern: "～としては",
    romajiPattern: "~ toshitewa",
    meaning: "Sebagai (X) / Menurut standar X (menilai dari standar suatu kategori)",
    formula: "Kata Benda (Profesi / Status / Tingkat) + としては + Penilaian",
    level: "N3",
    category: "Syarat & Perbandingan",
    explanation: "Menghubungkan 'kategori/identitas' dengan 'evaluasi penilaian'. Nuansa: 'menurut standar seorang X (dia bagus / kurang)'.",
    exampleSentences: [
      { japanese: "学生としては、まず第一に学業が大切だ。", hiragana: "がくせい としては、まず だいいち に がくぎょう が たいせつ だ。", translation: "Bagi seorang pelajar, yang utama adalah pendidikan." },
      { japanese: "このレストランは値段の割には、美味しいとしては人気だ。", hiragana: "この レストラン は ねだん の わりには、おいしい としては にんき だ。", translation: "Restoran ini menurut ukuran harganya, rasanya enak jadi populer." },
      { japanese: "彼は日本人としては英語が上手だ。", hiragana: "かれ は にほんじん としては えいご が じょうず だ。", translation: "Dia sebagai orang Jepang, bahasa Inggrisnya jago." }
    ],
    notes: "Beda dengan にしては (nanti) — にしては = 'padahal seharusnya' (negatif/kejutan), としては = 'menurut standar' (netral).",
    tags: ["N3", "Perbandingan", "SudutPandang"]
  },
  {
    id: "n3bp_wo_kikkake_ni",
    pattern: "～をきっかけに / ～を契機に",
    romajiPattern: "~ wo kikkake ni",
    meaning: "Dipicu oleh / Berawal dari / Akibat peristiwa (menyatakan pemicu perubahan besar)",
    formula: "Kata Benda (Peristiwa) + をきっかけに + Perubahan",
    level: "N3",
    category: "Ungkapan & Keinginan",
    explanation: "Menyatakan suatu peristiwa (nikah, kecelakaan, pindah, hamil, bergabung komunitas) menjadi titik balik perubahan besar dalam hidup.",
    exampleSentences: [
      { japanese: "彼は結婚をきっかけに、急にしっかりしてきた。", hiragana: "かれ は けっこん をきっかけに、きゅうに しっかり してきた。", translation: "Setelah menikah, dia tiba-tiba jadi dewasa." },
      { japanese: "フランス旅行をきっかけに、フランス語の勉強を始めた。", hiragana: "フランス りょこう をきっかけに、フランスご の べんきょう を はじめた。", translation: "Berawal dari liburan ke Prancis, saya mulai belajar bahasa Prancis." },
      { japanese: "この歌をきっかけに彼女は有名になった。", hiragana: "この うた をきっかけに かのじょ は ゆうめい に なった。", translation: "Lewat lagu ini dia menjadi terkenal." }
    ],
    notes: "Lebih kuat 'perubahan drastis' daripada ～をはじめに.",
    tags: ["N3", "Waktu", "Perubahan"]
  },
  {
    id: "n3bp_made_kakatte",
    pattern: "～までかかる",
    romajiPattern: "~ made kakaru",
    meaning: "Perlu waktu sampai titik X (menghabiskan waktu/biaya sampai batas tertentu)",
    formula: "Kata Benda (waktu/tujuan) + までかかる / までかかって + Klausa",
    level: "N3",
    category: "Ungkapan & Keinginan",
    explanation: "かかる = butuh (waktu/biaya/tenaga). Digunakan untuk menyatakan 'sampai sejauh itu pun usaha tetap tidak selesai' atau 'perlu sampai titik itu'.",
    exampleSentences: [
      { japanese: "この本は、週末までかかっても読みきれないだろう。", hiragana: "この ほん は、しゅうまつ までかかっても よみきれない だろう。", translation: "Buku ini bahkan sampai akhir pekan mungkin tidak akan selesai dibaca." },
      { japanese: "この仕事を仕上げるのに3日までかかります。", hiragana: "この しごと を しあげる のに みっか までかかります。", translation: "Perlu waktu sampai 3 hari untuk menyelesaikan pekerjaan ini." },
      { japanese: "家を買うのに30年までかかった。", hiragana: "いえ を かう のに さんじゅうねん までかかった。", translation: "Perlu sampai 30 tahun agar bisa beli rumah." }
    ],
    notes: "まで disini artinya 'sampai titik maksimum', bukan 'sebelum'.",
    tags: ["N3", "Waktu", "Usaha"]
  },
  {
    id: "n3bp_uchi_ni",
    pattern: "～うちに",
    romajiPattern: "~ uchi ni",
    meaning: "Selagi / Sebelum sempat / Di saat (melakukan dalam masa kesempatan masih ada)",
    formula: "Kata Kerja (ない形 / ている形) + うちに; い Adj い / な Adj な + うちに",
    level: "N3",
    category: "Ungkapan & Keinginan",
    explanation: "Sangat penting N3. Digunakan untuk melakukan aksi 'sebelum keadaan berubah dan kesempatan hilang'",
    exampleSentences: [
      { japanese: "雨が降るうちに、早く家に帰ろう。", hiragana: "あめ が ふる うちに、はやく いえ に かえろう。", translation: "Sebelum hujan turun, ayo pulang cepat." },
      { japanese: "温かいうちに食べてください。", hiragana: "あたたかい うちに たべてください。", translation: "Tolong dimakan selagi masih hangat." },
      { japanese: "日本にいるうちに、たくさん思い出を作りたい。", hiragana: "にほん に いる うちに、たくさん おもいで を つくりたい。", translation: "Selagi masih di Jepang, ingin banyak buat kenangan." },
      { japanese: "忘れないうちにメモをしよう。", hiragana: "わすれない うちに メモ を しよう。", translation: "Selagi belum lupa, ayo dicatat." }
    ],
    notes: "Kebalikan: ～あいだに (selama periode tertentu). うちに nuansa 'sebelum terlambat'",
    tags: ["N3", "Waktu", "Kesempatan"]
  },
  {
    id: "n3bp_katakara",
    pattern: "～かたわら",
    romajiPattern: "~ katakara / katawara",
    meaning: "Di samping / Sambil (melakukan kegiatan utama + kegiatan sampingan yang serius)",
    formula: "Kata Kerja (Kamus形) / Kata Benda の + かたわら + Kegiatan kedua",
    level: "N3",
    category: "Bentuk Kata Kerja",
    explanation: "Bedakan dengan ながら! ながら: sambil santai (makan sambil nonton TV). かたわら: kegiatan utama + side job/hobi yang serius & berlangsung lama.",
    exampleSentences: [
      { japanese: "ピアノを弾くかたわら、歌も上手です。", hiragana: "ピアノ を ひく かたわら、うた も じょうず です。", translation: "Selain main piano, dia juga pandai bernyanyi." },
      { japanese: "会社員のかたわら、夜は小説を書いています。", hiragana: "かいしゃいん のかたわら、よる は しょうせつ を かいて います。", translation: "Sambil bekerja jadi karyawan, malamnya menulis novel." },
      { japanese: "勉強するかたわら、アルバイトもしている。", hiragana: "べんきょう する かたわら、アルバイト も して いる。", translation: "Di samping belajar, dia juga kerja part-time." }
    ],
    notes: "かたわら = 2 kegiatan serius yang berjalan lama (bulanan/tahunan).",
    tags: ["N3", "Waktu", "Paralel"]
  },
  {
    id: "n3bp_ue_de",
    pattern: "～うえで / ～上で",
    romajiPattern: "~ ue de",
    meaning: "Setelah melakukan (baru kemudian) / Atas dasar (berdasarkan)",
    formula: "Kata Kerja (た形 / 辞書形) / Kata Benda の + うえで",
    level: "N3",
    category: "Ungkapan & Keinginan",
    explanation: "Dua makna: (1) Urutan: setelah selesai X, lakukan Y (penting Y harus sesudah X). (2) Atas dasar: berdasarkan data/pembahasan sebelumnya.",
    exampleSentences: [
      { japanese: "説明書をよく読んだうえで、組み立ててください。", hiragana: "せつめいしょ を よく よんだ うえで、くみたててください。", translation: "Tolong baca panduan dulu baru rakit setelahnya." },
      { japanese: "みんなと相談したうえで決めます。", hiragana: "みんな と そうだん した うえで きめます。", translation: "Saya akan putuskan setelah berdiskusi dengan semua." },
      { japanese: "この報告のうえで、対策を考えましょう。", hiragana: "この ほうこく のうえで、たいさく を かんがえましょう。", translation: "Atas dasar laporan ini, mari kita pikirkan solusi." }
    ],
    notes: "Makna (1) urutan: mirip ～てから tapi lebih formal & menekankan 'persiapan matang'.",
    tags: ["N3", "Urutan", "Dasar"]
  },
  {
    id: "n3bp_soredemo",
    pattern: "それでも",
    romajiPattern: "soredemo",
    meaning: "Meskipun begitu / Walaupun begitu (tetap berlanjut meskipun ada halangan)",
    formula: "Klausa kesulitan + それでも + Klausa (usaha yang tetap berjalan)",
    level: "N3",
    category: "Ungkapan & Keinginan",
    explanation: "Konjungsi N3 populer. 'Meski ada fakta negatif sebelumnya, tapi tetap lanjut'.",
    exampleSentences: [
      { japanese: "何度練習しても、上手にならない。それでも、やる気はあるんだから、続けよう。", hiragana: "なんど れんしゅう しても、じょうず に ならない。それでも、やるき は ある んだから、つづけよう。", translation: "Walau berkali-kali latihan tidak jago, tapi karena ada kemauan, ayo teruskan." },
      { japanese: "雨はひどかった。それでも、試合は行われた。", hiragana: "あめ は ひどかった。それでも、しあい は おこなわれた。", translation: "Hujan sangat deras. Meski begitu, pertandingan tetap dilaksanakan." },
      { japanese: "彼は体が弱い。それでも、毎日学校に来る。", hiragana: "かれ は からだ が よわい。それでも、まいにち がっこう に くる。", translation: "Badannya lemah. Walaupun begitu, dia datang ke sekolah setiap hari." }
    ],
    notes: "Beda dengan しかし (tapi biasa): それでも menonjolkan 'usaha bertahan'.",
    tags: ["N3", "Konjungsi", "Meskipun"]
  },
  {
    id: "n3bp_ni_shitatte",
    pattern: "～にしたって",
    romajiPattern: "~ ni shitatte",
    meaning: "Bahkan untuk X pun / Seandainya menjadi X pun (menekankan kesulitan)",
    formula: "Kata Benda / Kata Kerja/Kata Sifat (普通形) + にしたって",
    level: "N3",
    category: "Syarat & Perbandingan",
    explanation: "Bentuk kasual dari にしても (even if / even for). Menekankan: 'bahkan X pun sama saja sulitnya'.",
    exampleSentences: [
      { japanese: "この仕事は私にしたって、彼にはとてもできない。", hiragana: "この しごと は わたし にしたって、かれ に は とても できない。", translation: "Pekerjaan ini bahkan untuk saya (lebih ahli), apalagi dia pasti tidak mampu." },
      { japanese: "先生にしたって、難しい問題には答えられないこともある。", hiragana: "せんせい にしたって、むずかしい もんだい に は こたえられない こと も ある。", translation: "Bahkan guru pun kadang tidak bisa jawab soal sulit." },
      { japanese: "安いにしたって、質が悪ければ買わない。", hiragana: "やすい にしたって、しつ が わるければ かわない。", translation: "Bahkan semurah apa pun, kalau kualitas jelek saya tidak beli." }
    ],
    notes: "Versi formal = にしても; versi kasual = にしたって.",
    tags: ["N3", "Tekanan", "Perbandingan"]
  },
  {
    id: "n3bp_ni_demo",
    pattern: "～にでも",
    romajiPattern: "~ ni demo",
    meaning: "Bahkan untuk X / Kepada orang seperti X pun (menurunkan standar / merendahkan)",
    formula: "Kata Benda (tingkat kesulitan rendah: 子供, 初心者, あなた) + にでも",
    level: "N3",
    category: "Syarat & Perbandingan",
    explanation: "Menunjukkan 'bahkan untuk target level terendah pun bisa', sehingga standar adalah minimal.",
    exampleSentences: [
      { japanese: "子供のにでも分かるような、易しい本を選んでください。", hiragana: "こども のにでも わかる ような、やさしい ほん を えらんでください。", translation: "Tolong pilih buku mudah yang bahkan anak-anak pun bisa mengerti." },
      { japanese: "この料理は初心者にでも作れます。", hiragana: "この りょうり は しょしんしゃ にでも つくれます。", translation: "Masakan ini bahkan pemula pun bisa memasaknya." },
      { japanese: "このカメラは老人にでも簡単に使えます。", hiragana: "この カメラ は ろうじん にでも かんたん に つかえます。", translation: "Kamera ini bahkan orang tua pun mudah memakainya." }
    ],
    notes: "にでも = menunjukkan target minimal.",
    tags: ["N3", "Level", "Batas"]
  },
];
