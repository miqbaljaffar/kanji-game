import type { BunpouDictionaryEntry } from "@/types";

export const bunpouDictionaryDataPart04: BunpouDictionaryEntry[] = [
  {
    id: "bp_sou_desu_hearsay",
    pattern: "～そうです (Dengarnya / Katanya)",
    romajiPattern: "~sou desu (hearsay)",
    meaning: "Katanya... / Dengarnya bahwa...",
    formula: "Bentuk Kasual Kalimat Lengkap + そうです",
    level: "N4",
    category: "Ungkapan & Keinginan",
    explanation: "Menyampaikan kabar burung atau informasi yang didengar dari sumber lain tanpa mengubah isinya.",
    exampleSentences: [
      {
        japanese: "天気予報によると、明日は雨が降るそうです。",
        hiragana: "てんきよほう に によると、あした は あめ が ふる そうです。",
        translation: "Menurut ramalan cuaca, katanya besok akan hujan."
      },
      {
        japanese: "佐藤さんは来月結婚するそうです。",
        hiragana: "さとうさん は らいげつ けっこん する そうです。",
        translation: "Katanya Sato-san akan menikah bulan depan."
      },
      {
        japanese: "あの店のラーメンはとても美味しいそうです。",
        hiragana: "あの みせ の ラーメン は とても おいしい そうです。",
        translation: "Dengarnya ramen di toko itu sangat enak."
      },
      {
        japanese: "事故があったそうですが、大丈夫ですか。",
        hiragana: "じこ が あった そうです が、だいじょうぶ ですか。",
        translation: "Dengarnya ada kecelakaan, apakah baik-baik saja?"
      },
      {
        japanese: "木村さんは来週日本へ帰るそうです。",
        hiragana: "きむらさん は らいしゅう にほん へ かえる そうです。",
        translation: "Katanya Kimura-san akan pulang ke Jepang minggu depan."
      }
    ],
    notes: "Sering diawali dengan ～によると (menurut...).",
    tags: ["N4", "Kabar Burung"]
  },
  {
    id: "bp_mitai_desu",
    pattern: "～みたいです / ～ようです (Mirip / Seperti)",
    romajiPattern: "~mitai desu / ~you desu",
    meaning: "Sepertinya... / Tampak mirip seperti...",
    formula: "Kata Benda / Kata Kerja Kasual + みたいです",
    level: "N4",
    category: "Ungkapan & Keinginan",
    explanation: "Perbandingan kemiripan fisik/karakteristik (misal: orang itu mirip seperti anak kecil) atau dugaan berdasar panca indera.",
    exampleSentences: [
      {
        japanese: "彼はまるで子供みたいです。",
        hiragana: "かれ は まるで こども みたい です。",
        translation: "Dia tampak seperti anak kecil."
      },
      {
        japanese: "外は雨が降っているみたいです。",
        hiragana: "そと は あめ が ふっている みたい です。",
        translation: "Di luar sepertinya sedang turun hujan."
      },
      {
        japanese: "このお菓子は本物の果物みたいですね。",
        hiragana: "この おかし は ほんもの の くだもの みたい ですね。",
        translation: "Kue ini mirip sekali dengan buah asli ya."
      },
      {
        japanese: "隣の部屋に誰かいるみたいです。",
        hiragana: "となり の へや に だれか いる みたい です。",
        translation: "Di kamar sebelah sepertinya ada orang."
      },
      {
        japanese: "夢を見ているみたいです。",
        hiragana: "ゆめ を みている みたい です。",
        translation: "Serasa seperti sedang bermimpi."
      }
    ],
    notes: "～みたいです lebih umum dalam bahasa lisan kasual, sedangkan ～ようです lebih formal.",
    tags: ["N4", "Mirip", "Dugaan"]
  },
  {
    id: "bp_hazu_desu",
    pattern: "～はずです (Seharusnya / Pasti)",
    romajiPattern: "~hazu desu",
    meaning: "Seharusnya... / Dipastikan bahwa...",
    formula: "Bentuk Kasual + はずです (Kata Sifat-na + な / Benda + の)",
    level: "N4",
    category: "Ungkapan & Keinginan",
    explanation: "Keyakinan kuat pembicara berdasarkan alasan logis atau bukti yang pasti.",
    exampleSentences: [
      {
        japanese: "彼は日本に3年も住んでいたから、日本語が上手なはずです。",
        hiragana: "かれ は にほん に さんねん も すんでいた から、にほんご が じょうずな はずです。",
        translation: "Karena dia sudah tinggal di Jepang selama 3 tahun, bahasa mepangnya pasti / seharusnya pandai."
      },
      {
        japanese: "鍵はかばんの中にあるはずです。",
        hiragana: "かぎ は かばん の なか に ある はずです。",
        translation: "Kuncinya seharusnya ada di dalam tas."
      },
      {
        japanese: "電車は3時に到着するはずです。",
        hiragana: "でんしゃ は さんじ に とうちゃく する はずです。",
        translation: "Kereta seharusnya tiba pada jam 3."
      },
      {
        japanese: "田中さんは真面目ですから、約束を守るはずです。",
        hiragana: "たなかさん は まじめ ですから、やくそく を まもる はずです。",
        translation: "Karena Tanaka-san rajin/jujur, dia pasti menepati janji."
      },
      {
        japanese: "今日は日曜日ですから、銀行は休みのはずです。",
        hiragana: "きょう は にちようび ですから、ぎんこう は やすみ の はずです。",
        translation: "Karena hari ini hari Minggu, bank pasti libur."
      }
    ],
    notes: "Keyakinan hampir 90-100% berdasarkan logika logis.",
    tags: ["N4", "Keyakinan"]
  },
  {
    id: "bp_youni_nararu",
    pattern: "～ようになります (Perubahan Kemampuan)",
    romajiPattern: "~you ni narimasu",
    meaning: "Menjadi bisa... (Kondisi bertahap)",
    formula: "Kata Kerja Potensial / Kamus + ようになります",
    level: "N4",
    category: "Ungkapan & Keinginan",
    explanation: "Menyatakan perubahan kondisi dari tidak bisa menjadi mampu/bisa melakukan sesuatu secara bertahap.",
    exampleSentences: [
      {
        japanese: "毎日練習して、日本語が話せるようになりました。",
        hiragana: "まいにち れんしゅう して、にほんご が はなせる よう に なりました。",
        translation: "Berlatih setiap hari, hingga akhirnya menjadi bisa berbicara bahasa Jepang."
      },
      {
        japanese: "漢字が100個読めるようになりました。",
        hiragana: "かんじ が ひゃっこ よめる よう に なりました。",
        translation: "Saya menjadi bisa membaca 100 buah kanji."
      },
      {
        japanese: "メガネをかけると、遠くが見えるようになります。",
        hiragana: "メガネ を かけると、とおく が みえる よう に なります。",
        translation: "Kalau memakai kacamata, tempat jauh menjadi kelihatan."
      },
      {
        japanese: "自転車に乗れるようになりました。",
        hiragana: "じてんしゃ に のれる よう に なりました。",
        translation: "Saya sudah menjadi bisa naik sepeda."
      },
      {
        japanese: "日本料理が作れるようになりたいです。",
        hiragana: "にほんりょうり が つくれる よう に なりたい です。",
        translation: "Saya ingin menjadi bisa memasak masakan Jepang."
      }
    ],
    notes: "Sering digunakan dengan kata kerja potensial.",
    tags: ["N4", "Perubahan"]
  },

  // ==========================================
  // SYARAT & PERBANDINGAN (N5 & N4)
  // ==========================================
  {
    id: "bp_tara",
    pattern: "～たら",
    romajiPattern: "~tara",
    meaning: "Kalau... / Jika... / Setelah...",
    formula: "Kata Kerja / Sifat [Bentuk Lampau た] + ら",
    level: "N5",
    category: "Syarat & Perbandingan",
    explanation: "Pengandaian yang paling fleksibel dan umum digunakan dalam bahasa Jepang untuk kondisi 'jika A terjadi, maka B'.",
    exampleSentences: [
      {
        japanese: "日本へ行ったら、富士山に登りたいです。",
        hiragana: "にほん へ いったら、ふじさん に のぼりたい です。",
        translation: "Jika pergi ke Jepang, saya ingin mendaki Gunung Fuji."
      },
      {
        japanese: "安かったら、買います。",
        hiragana: "やすかったら、かいます。",
        translation: "Kalau murah, saya akan beli."
      },
      {
        japanese: "駅に着いたら、電話をしてください。",
        hiragana: "えき に ついたら、でんわ を してください。",
        translation: "Jika/setelah sampai di stasiun, tolong telepon saya."
      },
      {
        japanese: "時間がなかったら、無理をしないでください。",
        hiragana: "じかん が なかったら、むり を しないで ください。",
        translation: "Kalau tidak ada waktu, jangan memaksakan diri."
      },
      {
        japanese: "雨が降ったら、家にいます。",
        hiragana: "あめ が ふったら、いえ に います。",
        translation: "Kalau hujan turun, saya akan berada di rumah."
      }
    ],
    notes: "Dapat juga berarti 'setelah' (misal: setelah sampai stasiun, telepon ya).",
    tags: ["N5", "Pengandaian", "Syarat"]
  },
  {
    id: "bp_ba_form",
    pattern: "～ば (Pengandaian Syarat)",
    romajiPattern: "~ba",
    meaning: "Jika... / Seandainya...",
    formula: "Kata Kerja [Bentuk-Ba] / Sifat-i (buang い + ければ)",
    level: "N4",
    category: "Syarat & Perbandingan",
    explanation: "Menyatakan syarat logis yang diperlukan agar suatu hasil dapat tercapai.",
    exampleSentences: [
      {
        japanese: "安ければ買います。",
        hiragana: "やすければ かいます。",
        translation: "Jika murah, saya beli."
      },
      {
        japanese: "時間があれば、一緒に行きましょう。",
        hiragana: "じかん が あれば、いっしょ に いきましょう。",
        translation: "Jika ada waktu, mari pergi bersama."
      },
      {
        japanese: "早く起きれば、電車に間に合います。",
        hiragana: "はやく おきれば、でんしゃ に まにあいます。",
        translation: "Jika bangun cepat, akan keburu kereta."
      },
      {
        japanese: "安ければ、たくさん買いたいです。",
        hiragana: "やすければ、たくさん かいたい です。",
        translation: "Jika murah, saya ingin beli banyak."
      },
      {
        japanese: "練習すれば、上手になりますよ。",
        hiragana: "れんしゅう すれば、じょうず に なります よ。",
        translation: "Jika berlatih, pasti akan menjadi pandai."
      }
    ],
    notes: "Merupakan syarat pengandaian formal dan logis.",
    tags: ["N4", "Syarat"]
  },
  {
    id: "bp_nara",
    pattern: "～なら (Kalau Soal / Topik)",
    romajiPattern: "~nara",
    meaning: "Kalau soal... / Jika membicarakan hal itu...",
    formula: "Kata Benda / Kata Kerja Kasual + なら",
    level: "N4",
    category: "Syarat & Perbandingan",
    explanation: "Memberikan saran atau penilaian khusus berdasarkan kriteria/topik yang diangkat lawan bicara.",
    exampleSentences: [
      {
        japanese: "カメラを買うなら、あの店がいいですよ。",
        hiragana: "カメラ を かう なら、あの みせ が いいですよ。",
        translation: "Kalau mau beli kamera, toko itu bagus lho."
      },
      {
        japanese: "日本料理なら、すしが一番好きです。",
        hiragana: "にほんりょうり なら、すし が いちばん すき です。",
        translation: "Kalau soal masakan Jepang, sushi yang paling saya suka."
      },
      {
        japanese: "明日なら、時間が空いています。",
        hiragana: "あした なら、じかん が あいています。",
        translation: "Kalau besok, saya ada waktu luang."
      },
      {
        japanese: "京都へ行くなら、秋がおすすめです。",
        hiragana: "きょうと へ いく なら、あき が おすすめ です。",
        translation: "Kalau mau pergi ke Kyoto, musim gugur sangat direkomendasikan."
      },
      {
        japanese: "ひらがななら読めます。",
        hiragana: "ひらがな なら よめます。",
        translation: "Kalau hiragana sih saya bisa baca."
      }
    ],
    notes: "Penekanan pada usul/saran topik spesifik.",
    tags: ["N4", "Topik", "Saran"]
  },
  {
    id: "bp_baai",
    pattern: "～場合 (Dalam Kasus / Jika Terjadi)",
    romajiPattern: "~baai (in case of / if)",
    meaning: "Dalam hal... / Sekiranya terjadi...",
    formula: "Bentuk Kasual + 場合 (Kata Benda + の / Sifat-na + な)",
    level: "N4",
    category: "Syarat & Perbandingan",
    explanation: "Digunakan dalam pengumuman, petunjuk keselamatan, atau aturan resmi untuk situasi tertentu.",
    exampleSentences: [
      {
        japanese: "火事の場合は、エレベーターを使わないでください。",
        hiragana: "かじ の ばあい は、エレベーター を つかわないで ください。",
        translation: "Dalam situasi kebakaran, jangan gunakan lift."
      },
      {
        japanese: "雨の場合は、試合を中止します。",
        hiragana: "あめ の ばあい は、しあい を ちゅうし します。",
        translation: "Dalam hal turun hujan, pertandingan akan dibatalkan."
      },
      {
        japanese: "熱がある場合は、病院へ行ってください。",
        hiragana: "ねつ が ある ばあい は、びょういん へ いって ください。",
        translation: "Sekiranya ada demam, tolong pergi ke rumah sakit."
      },
      {
        japanese: "間に合わない場合は、連絡してください。",
        hiragana: "まにあわない ばあい は、れんらく してください。",
        translation: "Jika tidak keburu, tolong hubungi kami."
      },
      {
        japanese: "地震の場合は、机の下に入ってください。",
        hiragana: "じしん の ばあい は、つくえ の した に はいって ください。",
        translation: "Dalam situasi gempa bumi, tolong berlindung di bawah meja."
      }
    ],
    notes: "Pengandaian resmi dan formal.",
    tags: ["N4", "Situasi Resmi"]
  },
  {
    id: "bp_noni",
    pattern: "～のに (Padahal / Meskipun)",
    romajiPattern: "~noni (even though / despite)",
    meaning: "Padahal... / Meskipun... (Nuansa Kecewa)",
    formula: "Bentuk Kasual + のに (Kata Sifat-na / Benda + なのに)",
    level: "N4",
    category: "Syarat & Perbandingan",
    explanation: "Menyatakan kekecewaan, kejutan, atau rasa penyesalan karena hasil yang terjadi bertolak belakang dengan harapan.",
    exampleSentences: [
      {
        japanese: "一生懸命勉強したのに、試験に落ちてしまいました。",
        hiragana: "いっしょうけんめい べんきょう した のに、しけん に おちて しまいました。",
        translation: "Padahal sudah belajar bersungguh-sungguh, tetapi malah tidak lulus ujian."
      },
      {
        japanese: "薬を飲んだのに、熱が下がりません。",
        hiragana: "くすり を のんだ のに、ねつ が さがりません。",
        translation: "Padahal sudah minum obat, tapi demamnya belum turun."
      },
      {
        japanese: "窓を閉めて寝たのに、寒かったです。",
        hiragana: "まど を しめて ねた のに、さむかった です。",
        translation: "Padahal tidur dengan menutup jendela, tetapi tetap dingin."
      },
      {
        japanese: "約束したのに、彼は来ませんでした。",
        hiragana: "やくそく した のに、かれ は きませんでした。",
        translation: "Padahal sudah berjanji, tapi dia tidak datang."
      },
      {
        japanese: "日曜日なのに、仕事をしなければなりません。",
        hiragana: "にちようび なのに、しごと を しなければ なりません。",
        translation: "Padahal hari Minggu, tapi harus tetap bekerja."
      }
    ],
    notes: "Mengandung emosi ketidakpuasan atau penyesalan dari pembicara.",
    tags: ["N4", "Kontras", "Kecewa"]
  },
  {
    id: "bp_temo",
    pattern: "～ても / ～でも (Walaupun / Meskipun)",
    romajiPattern: "~te mo / ~de mo",
    meaning: "Walaupun... / Meskipun...",
    formula: "Kata Kerja [Bentuk て] + も / Kata Sifat-i (buang い + くても) / Benda + でも",
    level: "N4",
    category: "Syarat & Perbandingan",
    explanation: "Pengandaian bertolak belakang di mana aksi B tetap akan terjadi terlepas dari kondisi A.",
    exampleSentences: [
      {
        japanese: "雨が降っても、出かけます。",
        hiragana: "あめ が ふっても、でかけます。",
        translation: "Walaupun hujan turun, saya tetap akan pergi."
      },
      {
        japanese: "安くても、要らないものは買いません。",
        hiragana: "やすくても、いらない もの は かいません。",
        translation: "Meskipun murah, barang yang tidak dibutuhkan tidak akan saya beli."
      },
      {
        japanese: "難しくても、諦めないで頑張ります。",
        hiragana: "むずかしくても、あきらめないで がんばります。",
        translation: "Walaupun sulit, saya tidak akan menyerah dan berjuang."
      },
      {
        japanese: "日曜日でも、図書館は開いています。",
        hiragana: "にちようび でも、としょかん は あいています。",
        translation: "Meskipun hari Minggu, perpustakaan tetap buka."
      },
      {
        japanese: "何度失敗しても、もう一度挑戦します。",
        hiragana: "なんど しっぱい しても、もう いちど ちょうせん します。",
        translation: "Meskipun berapa kali pun gagal, saya akan mencoba sekali lagi."
      }
    ],
    notes: "Dapat digunakan untuk kondisi hipotetis maupun nyata.",
    tags: ["N4", "Meskipun"]
  },
];
