import type { BunpouDictionaryEntry } from "@/types";

export const bunpouDictionaryDataPart02: BunpouDictionaryEntry[] = [
  {
    id: "bp_nakutemo_ii",
    pattern: "～なくてもいいです (Tidak Perlu)",
    romajiPattern: "~nakutemo ii desu",
    meaning: "Tidak perlu / Boleh tidak melakukan...",
    formula: "Kata Kerja [Bentuk ない -> なくてもいいです]",
    level: "N5",
    category: "Ungkapan & Keinginan",
    explanation: "Menyatakan bahwa tidak ada kewajiban atau keharusan untuk melakukan sesuatu.",
    exampleSentences: [
      {
        japanese: "明日は休みですから、早く起きなくてもいいです。",
        hiragana: "あした は やすみ ですから、はやく おきなくても いいです。",
        translation: "Karena besok libur, kamu tidak perlu bangun cepat."
      },
      {
        japanese: "名前を書かなくてもいいです。",
        hiragana: "なまえ を かかなくても いいです。",
        translation: "Tidak perlu menuliskan nama."
      },
      {
        japanese: "全部食べなくてもいいですよ。",
        hiragana: "ぜんぶ たべなくても いいですよ。",
        translation: "Kamu tidak perlu menghabiskan semuanya kok."
      },
      {
        japanese: "心配しなくてもいいです。",
        hiragana: "しんぱい しなくても いいです。",
        translation: "Kamu tidak perlu khawatir."
      },
      {
        japanese: "靴を脱がなくてもいいです。",
        hiragana: "くつ を ぬがなくても いいです。",
        translation: "Tidak perlu melepas sepatu."
      }
    ],
    notes: "Kebalikan dari ～なければなりません (harus).",
    tags: ["N5", "Izin", "Bebas"]
  },

  // ==========================================
  // BENTUK KATA KERJA (N5 & N4)
  // ==========================================
  {
    id: "bp_potential_verb",
    pattern: "～可能形 (Bentuk Potensial - Bisa)",
    romajiPattern: "Potential Form (~eru / ~rareru)",
    meaning: "Bisa / Mampu melakukan...",
    formula: "G1: う-line -> え-line + る (書ける) / G2: + られる (食べられる) / G3: できる, 来られる",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Pola bentuk konjugasi kata kerja yang menyatakan kemampuan atau kesempatan melakukan sesuatu.",
    exampleSentences: [
      {
        japanese: "漢字が読めます。",
        hiragana: "かんじ が よめます。",
        translation: "Saya bisa membaca kanji."
      },
      {
        japanese: "一人で日本へ行けますか。",
        hiragana: "ひとり で にほん へ いけます か。",
        translation: "Apakah kamu bisa pergi ke Jepang sendirian?"
      },
      {
        japanese: "納豆が食べられますか。",
        hiragana: "なっとう が たべられます か。",
        translation: "Apakah kamu bisa makan natto?"
      },
      {
        japanese: "車が運転できます。",
        hiragana: "くるま が うんてん できます。",
        translation: "Saya bisa menyetir mobil."
      },
      {
        japanese: "明日は早く来られます。",
        hiragana: "あした は はやく こられます。",
        translation: "Besok saya bisa datang lebih cepat."
      }
    ],
    notes: "Partikel yang mendampingi objek berubah dari を menjadi が (misal: 漢字が読めます).",
    tags: ["N4", "Kemampuan", "Potensial"]
  },
  {
    id: "bp_te_kudasai",
    pattern: "～てください",
    romajiPattern: "~te kudasai",
    meaning: "Tolong lakukan... (Permintaan / Perintah Sopan)",
    formula: "Kata Kerja [Bentuk て] + ください",
    level: "N5",
    category: "Bentuk Kata Kerja",
    explanation: "Pola dasar untuk meminta atau memohon seseorang melakukan sesuatu secara sopan dan santun.",
    exampleSentences: [
      {
        japanese: "ここに名前を書いてください。",
        hiragana: "ここに なまえ を かいて ください。",
        translation: "Tolong tulis nama di sini."
      },
      {
        japanese: "ゆっくり話してください。",
        hiragana: "ゆっくり はなして ください。",
        translation: "Tolong bicara lebih pelan."
      },
      {
        japanese: "ドアを開けてください。",
        hiragana: "ドア を あけて ください。",
        translation: "Tolong buka pintunya."
      },
      {
        japanese: "辞書を貸してください。",
        hiragana: "じしょ を かして ください。",
        translation: "Tolong pinjamkan saya kamus."
      },
      {
        japanese: "もう一度言ってください。",
        hiragana: "もう いちど いって ください。",
        translation: "Tolong katakan sekali lagi."
      }
    ],
    notes: "Bentuk halus/lebih sopan: ～ていただけませんか (Maukah Anda melakukan...?).",
    tags: ["N5", "Bentuk て", "Permintaan"]
  },
  {
    id: "bp_naide_kudasai",
    pattern: "～ないでください",
    romajiPattern: "~naide kudasai",
    meaning: "Tolong jangan lakukan... (Larangan Sopan)",
    formula: "Kata Kerja [Bentuk ない] + でください",
    level: "N5",
    category: "Bentuk Kata Kerja",
    explanation: "Digunakan untuk meminta seseorang agar tidak melakukan suatu tindakan tertentu demi keselamatan atau kesopanan.",
    exampleSentences: [
      {
        japanese: "ここに写真を撮らないでください。",
        hiragana: "ここに しゃしん を とらないで ください。",
        translation: "Tolong jangan mengambil foto di sini."
      },
      {
        japanese: "心配しないでください。",
        hiragana: "しんぱい しないで ください。",
        translation: "Tolong jangan khawatir."
      },
      {
        japanese: "ここに車を止めないでください。",
        hiragana: "ここに くるま を とめないで ください。",
        translation: "Tolong jangan parkir mobil di sini."
      },
      {
        japanese: "図書館で大きな声で話さないでください。",
        hiragana: "としょかん で おおきな こえ で はなさないで ください。",
        translation: "Tolong jangan berbicara dengan suara keras di perpustakaan."
      },
      {
        japanese: "パスポートを忘れないでください。",
        hiragana: "パスポート を わすれないで ください。",
        translation: "Tolong jangan lupa paspor Anda."
      }
    ],
    notes: "Diubah dari kata kerja Bentuk-Nai (bentuk negatif informal) + でください.",
    tags: ["N5", "Bentuk ない", "Larangan"]
  },
  {
    id: "bp_volitional",
    pattern: "～意向形 (Bentuk Ajak Informal ～おう / ～よう)",
    romajiPattern: "Volitional Form (~ou / ~you)",
    meaning: "Ayo... / Mari kita... / Saya mau...",
    formula: "G1: う-line -> お-line + う (行こう) / G2: + よう (食べよう) / G3: しよう, 来よう",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Bentuk kasual dari ～ましょう yang digunakan untuk mengajak teman se sebaya atau menyatakan niat spontan.",
    exampleSentences: [
      {
        japanese: "一緒にご飯を食べよう！",
        hiragana: "いっしょ に ごはん を たべよう！",
        translation: "Ayo kita makan nasi bersama!"
      },
      {
        japanese: "明日、映画を見に行こう。",
        hiragana: "あした、えいが を み に いこう。",
        translation: "Besok, mari pergi nonton film."
      },
      {
        japanese: "ちょっと休もうか。",
        hiragana: "ちょっと やすもう か。",
        translation: "Mari kita istirahat sebentar?"
      },
      {
        japanese: "来年、日本へ行こうと思っています。",
        hiragana: "らいねん、にほん へ いこう と おもっています。",
        translation: "Saya berniat mau pergi ke Jepang tahun depan."
      },
      {
        japanese: "頑張って勉強しよう！",
        hiragana: "がんばって べんきょう しよう！",
        translation: "Mari semangat belajar!"
      }
    ],
    notes: "Pola ～おうと思っています menyatakan niat yang sudah dipikirkan sejak beberapa waktu lalu.",
    tags: ["N4", "Ajakan", "Niat"]
  },
  {
    id: "bp_te_iru",
    pattern: "～ています (Sedang / Kebiasaan)",
    romajiPattern: "~te imasu",
    meaning: "Sedang melakukan... / Berada dalam kondisi / Kebiasaan rutin",
    formula: "Kata Kerja [Bentuk て] + います",
    level: "N5",
    category: "Bentuk Kata Kerja",
    explanation: "Memiliki 3 arti utama: (1) Aksi yang sedang berlangsung sekarang, (2) Status/kondisi hasil aksi (misal: sudah menikah, tinggal di Jakarta), (3) Kebiasaan harian.",
    exampleSentences: [
      {
        japanese: "今、テレビを見ています。",
        hiragana: "いま、テレビ を みています。",
        translation: "Sekarang saya sedang menonton TV."
      },
      {
        japanese: "私はジャカルタに住んでいます。",
        hiragana: "わたし は ジャカルタ に すんでいます。",
        translation: "Saya tinggal di Jakarta."
      },
      {
        japanese: "姉は結婚しています。",
        hiragana: "あね は けっこん しています。",
        translation: "Kakak perempuan saya sudah menikah."
      },
      {
        japanese: "田中さんは新しいメガネをかけています。",
        hiragana: "たなかさん は あたらしい メガネ を かけています。",
        translation: "Tanaka-san sedang memakai kacamata baru."
      },
      {
        japanese: "毎日日本語を勉強しています。",
        hiragana: "まいにち にほんご を べんきょう しています。",
        translation: "Saya (rutin) belajar bahasa Jepang setiap hari."
      }
    ],
    notes: "Untuk status keberadaan menikah (結婚しています) atau memiliki (持っています), selalu gunakan bentuk ～ています.",
    tags: ["N5", "Bentuk て", "Sedang"]
  },
  {
    id: "bp_te_aru",
    pattern: "～てあります (Kondisi Sengaja)",
    romajiPattern: "~te arimasu",
    meaning: "Sudah di-... (Suatu benda berada dalam kondisi akibat sengaja disiapkan seseorang)",
    formula: "Kata Kerja Transitif [Bentuk て] + あります",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Menyatakan bahwa suatu tindakan sengaja dilakukan seseorang dan hasilnya masih bertahan sampai sekarang (misal: kalender sudah ditempel di dinding).",
    exampleSentences: [
      {
        japanese: "壁にカレンダーが貼ってあります。",
        hiragana: "かべ に カレンダー が はって あります。",
        translation: "Kalender (sudah sengaja) tertempel di dinding."
      },
      {
        japanese: "パスポートはかばんに入れてあります。",
        hiragana: "パスポート は かばん に いれて あります。",
        translation: "Paspor sudah dimasukkan ke dalam tas (untuk persiapan)."
      },
      {
        japanese: "テーブルの上に料理が準備してあります。",
        hiragana: "テーブル の うえ に りょうり が じゅんび して あります。",
        translation: "Makanan sudah disiapkan di atas meja."
      },
      {
        japanese: "部屋の窓が開けてあります。",
        hiragana: "へや の まど が あけて あります。",
        translation: "Jendela kamar sengaja dibiarkan terbuka."
      },
      {
        japanese: "メモ帳に名前が書いてあります。",
        hiragana: "メモちょう に なまえ が かいて あります。",
        translation: "Nama sudah tertulis di buku catatan."
      }
    ],
    notes: "Perbedaan dengan ～ています: ～てあります menekankan adanya maksud sengaja/persiapan dari seseorang.",
    tags: ["N4", "Bentuk て", "Kondisi"]
  },
  {
    id: "bp_te_oku",
    pattern: "～ておきます / ～ておく",
    romajiPattern: "~te okimasu",
    meaning: "Melakukan sesuatu terlebih dahulu (Persiapan / Dibiarkan)",
    formula: "Kata Kerja [Bentuk て] + おきます",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Menyatakan melakukan tindakan sebagai persiapan sebelum kegiatan lain, atau membiarkan kondisi seperti itu.",
    exampleSentences: [
      {
        japanese: "旅行の前にホテルを予約しておきます。",
        hiragana: "りょこう の まえ に ホテル を よやく しておきます。",
        translation: "Sebelum liburan saya memesan hotel terlebih dahulu."
      },
      {
        japanese: "使ったあとは、道具を片付けておいてください。",
        hiragana: "つかった あと は、どうぐ を かたづけて おいて ください。",
        translation: "Setelah dipakai, tolong rapikan peralatan terlebih dahulu."
      },
      {
        japanese: "パーティーのために飲み物を買って置きます。",
        hiragana: "パーティー の ため に のみもの を かっておきます。",
        translation: "Saya membeli minuman terlebih dahulu untuk pesta."
      },
      {
        japanese: "明日試験があるので、復習しておきます。",
        hiragana: "あした しけん が ある ので、ふくしゅう しておきます。",
        translation: "Karena besok ada ujian, saya belajar mengulang dulu."
      },
      {
        japanese: "窓を開けておいてください。",
        hiragana: "まど を あけて おいて ください。",
        translation: "Tolong biarkan jendelanya tetap terbuka."
      }
    ],
    notes: "Bahasa lisan informal sering disingkat: ～とく (toku).",
    tags: ["N4", "Bentuk て", "Persiapan"]
  },
  {
    id: "bp_te_shimau",
    pattern: "～てしまいました / ～てしまう",
    romajiPattern: "~te shimaimashita",
    meaning: "Terlanjur / Tidak sengaja / Selesai tuntas",
    formula: "Kata Kerja [Bentuk て] + しまいました",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Menyatakan rasa penyesalan/ketidaksengajaan atas hal yang terlanjur terjadi, atau menyelesaikan sesuatu secara tuntas dan penuh.",
    exampleSentences: [
      {
        japanese: "宿題を忘れてしまいました。",
        hiragana: "しゅくだい を わすれて しまいました。",
        translation: "Saya terlanjur lupa membawa PR (penyesalan)."
      },
      {
        japanese: "この本を全部読んでしまいました。",
        hiragana: "この ほん を ぜんぶ よんで しまいました。",
        translation: "Saya sudah selesai membaca tuntas buku ini."
      },
      {
        japanese: "大切な鍵をなくしてしまいました。",
        hiragana: "たいせつな かぎ を なくして しまいました。",
        translation: "Saya terlanjur menghilangkan kunci penting."
      },
      {
        japanese: "電車の中で財布を落としてしまいました。",
        hiragana: "でんしゃ の なか で さいふ を おとして しまいました。",
        translation: "Saya tidak sengaja menjatuhkan dompet di dalam kereta."
      },
      {
        japanese: "今晩中にこの仕事を終わらせてしまいたいです。",
        hiragana: "こんばんちゅう に この しごと を おわらせて しまいたいです。",
        translation: "Saya ingin merampungkan tuntas pekerjaan ini malam ini."
      }
    ],
    notes: "Bahasa lisan informal sering disingkat: ～ちゃう (chau) atau ～じゃう (jau).",
    tags: ["N4", "Bentuk て", "Terlanjur"]
  },
  {
    id: "bp_te_miru",
    pattern: "～てみます / ～てみる",
    romajiPattern: "~te mimasu",
    meaning: "Mencoba melakukan...",
    formula: "Kata Kerja [Bentuk て] + みます",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Digunakan ketika ingin mencoba melakukan sesuatu untuk pertama kali atau melihat seperti apa hasilnya.",
    exampleSentences: [
      {
        japanese: "日本の納豆を食べてみたいです。",
        hiragana: "にほん の なっとう を たべて みたい です。",
        translation: "Saya ingin mencoba makan Natto Jepang."
      },
      {
        japanese: "この靴を履いてみてもいいですか。",
        hiragana: "この くつ を はいて みても いいですか。",
        translation: "Bolehkah saya mencoba memakai sepatu ini?"
      },
      {
        japanese: "新しいアプリを作ってみました。",
        hiragana: "あたらしい アプリ を つくってみました。",
        translation: "Saya mencoba membuat aplikasi baru."
      },
      {
        japanese: "自分で着ものを着てみます。",
        hiragana: "じぶん で きもの を きてみます。",
        translation: "Saya mencoba memakai kimono sendiri."
      },
      {
        japanese: "難しそうですが、やってみます。",
        hiragana: "むずかしそう です が、やってみます。",
        translation: "Kelihatannya sulit, tapi saya akan coba lakukan."
      }
    ],
    notes: "Menggunakan kata kerja 見ます (melihat) yang digabung setelah Bentuk-Te.",
    tags: ["N4", "Bentuk て", "Mencoba"]
  },
];
