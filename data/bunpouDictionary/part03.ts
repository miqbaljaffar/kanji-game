import type { BunpouDictionaryEntry } from "@/types";

export const bunpouDictionaryDataPart03: BunpouDictionaryEntry[] = [
  {
    id: "bp_tokoro",
    pattern: "～ところです (Fase Waktu)",
    romajiPattern: "~tokoro desu",
    meaning: "Baru saja... / Sedang... / Baru hendak...",
    formula: "Kata Kerja [Bentuk Kamus / ている / た] + ところです",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Menandai fase spesifik aksi: (1) Bentuk Kamus = baru mau mulai, (2) ている = tepat sedang berlangsung, (3) Bentuk た = baru saja tuntas terjadi.",
    exampleSentences: [
      {
        japanese: "今からご飯を食べるところです。",
        hiragana: "いま から ごはん を たべる ところ です。",
        translation: "Saya baru mau mulai makan nasi sekarang."
      },
      {
        japanese: "今、宿題をしているところです。",
        hiragana: "いま、しゅくだい を している ところ です。",
        translation: "Sekarang saya tepat sedang mengerjakan PR."
      },
      {
        japanese: "たった今家に着いたところです。",
        hiragana: "たった いま いえ に ついた ところ です。",
        translation: "Saya baru saja tepat sampai di rumah."
      },
      {
        japanese: "これから出かけるところです。",
        hiragana: "これから でかける ところ です。",
        translation: "Saya baru mau berangkat keluar sekarang."
      },
      {
        japanese: "ちょうど会議が終わったところです。",
        hiragana: "ちょうど かいぎ が おわった ところ です。",
        translation: "Pas baru saja rapat selesai."
      }
    ],
    notes: "Sangat berguna untuk menjelaskan momen tepat terjadinya aksi.",
    tags: ["N4", "Fase Waktu"]
  },
  {
    id: "bp_hajimeru_owaru",
    pattern: "～始めます / ～終わります (Mulai / Selesai)",
    romajiPattern: "~hajimeru / ~owaru",
    meaning: "Mulai melakukan... / Selesai melakukan...",
    formula: "Kata Kerja [Masu-Stem] + 始めます / 終わります / 続けます",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Mengindikasikan titik awal mulainya aksi atau titik akhir selesainya aksi yang berlangsung.",
    exampleSentences: [
      {
        japanese: "雨が降り始めました。",
        hiragana: "あめ が ふりはじめました。",
        translation: "Hujan mulai turun."
      },
      {
        japanese: "この本を読み終わりました。",
        hiragana: "この ほん を よみおわりました。",
        translation: "Saya selesai membaca buku ini."
      },
      {
        japanese: "来月から日本語を習い始めます。",
        hiragana: "らいげつ から にほんご を ならいはじめます。",
        translation: "Mulai bulan depan saya mulai belajar bahasa Jepang."
      },
      {
        japanese: "ご飯を食べ終わったら、皿を洗ってください。",
        hiragana: "ごはん を たべおわったら、さら を あらってください。",
        translation: "Setelah selesai makan, tolong cuci piringnya."
      },
      {
        japanese: "諦めないで諦めずに走り続けました。",
        hiragana: "あきらめないで はしりつづけました。",
        translation: "Tanpa menyerah saya terus melanjutkan berlari."
      }
    ],
    notes: "Digabungkan dengan kata kerja utama dihilangkan ます-nya.",
    tags: ["N4", "Titik Aksi"]
  },
  {
    id: "bp_passive_ukemi",
    pattern: "～れる / ～られる (Pasif / Ukemi)",
    romajiPattern: "~reru / ~rareru (passive)",
    meaning: "Di-... / Dikenai aksi oleh orang lain",
    formula: "Kata Kerja G1: あ-line + れる / G2: + られる / G3: される, 来られる",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Menyatakan bahwa subjek dikenai tindakan atau disusahkan oleh perbuatan orang lain.",
    exampleSentences: [
      {
        japanese: "知らない人に足をふまれました。",
        hiragana: "しらない ひと に あし を ふまれました。",
        translation: "Kaki saya terinjak oleh orang yang tidak dikenal."
      },
      {
        japanese: "弟にケーキを食べられました。",
        hiragana: "おとうと に ケーキ を たべられました。",
        translation: "Kue saya dimakan oleh adik laki-laki."
      },
      {
        japanese: "雨に降られてぬれてしまいました。",
        hiragana: "あめ に ふられて ぬれてしまいました。",
        translation: "Saya kehujanan hingga basah kuyup."
      },
      {
        japanese: "先生にほめられました。",
        hiragana: "せんせい に ほめられました。",
        translation: "Saya dipuji oleh guru."
      },
      {
        japanese: "泥棒にお金をぬすまれました。",
        hiragana: "どろぼう に おかね を ぬすまれました。",
        translation: "Uang saya dicuri oleh pencuri."
      }
    ],
    notes: "Subjek utama adalah korban/orang yang mengalami dampak aksi.",
    tags: ["N4", "Pasif"]
  },
  {
    id: "bp_causative_shieki",
    pattern: "～させる (Menyuruh / Membiarkan)",
    romajiPattern: "~saseru (causative)",
    meaning: "Menyuruh / Membiarkan seseorang melakukan...",
    formula: "Kata Kerja G1: あ-line + せる / G2: + させる / G3: させる, 来させる",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Menyatakan bahwa seseorang memerintahkan, menyuruh, atau memberikan izin kepada orang lain untuk beraksi.",
    exampleSentences: [
      {
        japanese: "母は子どもに野菜を食べさせます。",
        hiragana: "はは は こども に やさい を たべさせます。",
        translation: "Ibu menyuruh anaknya makan sayur."
      },
      {
        japanese: "先生は学生に作文を書かせました。",
        hiragana: "せんせい は がくせい に さくぶん を かかせました。",
        translation: "Guru menyuruh siswa menulis karangan."
      },
      {
        japanese: "好きなように遊ばせてあげてください。",
        hiragana: "すきな よう に あそばせて あげて ください。",
        translation: "Tolong biarkan dia bermain sesuka hatinya."
      },
      {
        japanese: "父は私に運転させました。",
        hiragana: "ちち は わたし に うんてん させました。",
        translation: "Ayah menyuruh saya menyetir mobil."
      },
      {
        japanese: "部長は部下を残業させました。",
        hiragana: "ぶちょう は ぶか を ざんぎょう させました。",
        translation: "Manajer menyuruh bawahannya lembur."
      }
    ],
    notes: "Bentuk kombinasi pasif-kausatif: ～させられる (Dipaksa melakukan...).",
    tags: ["N4", "Perintah"]
  },
  {
    id: "bp_shieki_ukemi",
    pattern: "～させられる (Pasif-Kausatif / Dipaksa)",
    romajiPattern: "~saserareru (causative-passive)",
    meaning: "Dipaksa melakukan... (Melakukan dengan terpaksa)",
    formula: "Kata Kerja Kausatif + られる",
    level: "N4",
    category: "Bentuk Kata Kerja",
    explanation: "Menyatakan bahwa pembicara dipaksa atau terpaksa melakukan suatu aksi di luar kehendaknya sendiri.",
    exampleSentences: [
      {
        japanese: "昨日、母に嫌いな野菜を食べさせられました。",
        hiragana: "きのう、はは に きらいな やさい を たべさせられました。",
        translation: "Kemarin saya dipaksa makan sayur yang tidak disukai oleh ibu."
      },
      {
        japanese: "嫌な仕事をさせられました。",
        hiragana: "いやな しごと を させられました。",
        translation: "Saya dipaksa melakukan pekerjaan yang tidak menyenangkan."
      },
      {
        japanese: "3時間も待たせられました。",
        hiragana: "さんじかん も またせられました。",
        translation: "Saya dipaksa menunggu hingga 3 jam."
      },
      {
        japanese: "先生に歌を歌わせられました。",
        hiragana: "せんせい に うた を うたわせられました。",
        translation: "Saya dipaksa bernyanyi oleh guru."
      },
      {
        japanese: "無理に酒を飲ませられました。",
        hiragana: "むり に さけ を のませられました。",
        translation: "Saya dipaksa minum alkohol."
      }
    ],
    notes: "Kombinasi dari Bentuk Menyuruh (Shieki) + Bentuk Pasif (Ukemi).",
    tags: ["N4", "Paksaan"]
  },

  // ==========================================
  // UNGKAPAN, KEINGINAN, & DUGAAN (N5 & N4)
  // ==========================================
  {
    id: "bp_tai_desu",
    pattern: "～たいです",
    romajiPattern: "~tai desu",
    meaning: "Ingin melakukan... (Keinginan Diri Sendiri)",
    formula: "Kata Kerja [Masu-Stem] + たいです",
    level: "N5",
    category: "Ungkapan & Keinginan",
    explanation: "Digunakan untuk menyampaikan keinginan atau hasrat diri sendiri untuk melakukan suatu tindakan.",
    exampleSentences: [
      {
        japanese: "日本へ行きたいです。",
        hiragana: "にほん へ いきたい です。",
        translation: "Saya ingin pergi ke Jepang."
      },
      {
        japanese: "冷たい水を飲みたいです。",
        hiragana: "つめたい みず を のみたい です。",
        translation: "Saya ingin minum air dingin."
      },
      {
        japanese: "新しい車を買いたいです。",
        hiragana: "あたらしい くるま を かいたい です。",
        translation: "Saya ingin membeli mobil baru."
      },
      {
        japanese: "将来、医者になりいたいです。",
        hiragana: "しょうらい、いしゃ に なりたい です。",
        translation: "Saya ingin menjadi dokter di masa depan."
      },
      {
        japanese: "今日は疲れたので早く帰りたいです。",
        hiragana: "きょう は つかれた ので はやく かえりたい です。",
        translation: "Karena hari ini lelah, saya ingin cepat pulang."
      }
    ],
    notes: "Hanya untuk menyatakan keinginan diri sendiri (orang pertama). Jangan gunakan untuk menanyakan/menyatakan keinginan orang lain secara langsung.",
    tags: ["N5", "Keinginan", "Hasrat"]
  },
  {
    id: "bp_hou_ga_ii",
    pattern: "～ほうがいいです",
    romajiPattern: "~hou ga ii desu",
    meaning: "Sebaiknya... / Lebih baik... (Saran / Nasihat)",
    formula: "Kata Kerja [Bentuk た] + ほうがいい (Positif) / [Bentuk ない] + ほうがいい (Negatif)",
    level: "N5",
    category: "Ungkapan & Keinginan",
    explanation: "Digunakan untuk memberikan saran atau rekomendasi yang baik kepada lawan bicara.",
    exampleSentences: [
      {
        japanese: "風邪をひいたときは、薬を飲んだほうがいいですよ。",
        hiragana: "かぜ を ひいた とき は、くすり を のんだ ほう が いいですよ。",
        translation: "Saat terkena flu, sebaiknya minum obat."
      },
      {
        japanese: "夜遅くお酒を飲まないほうがいいです。",
        hiragana: "よる おそく おさけ を のまない ほう が いいです。",
        translation: "Sebaiknya tidak minum alkohol larut malam."
      },
      {
        japanese: "明日はテストですから、早く寝たほうがいいですよ。",
        hiragana: "あした は テスト ですから、はやく ねた ほう が いいですよ。",
        translation: "Besok ada ujian, jadi sebaiknya tidur cepat."
      },
      {
        japanese: "もっと野菜を食べたほうがいいです。",
        hiragana: "もっと やさい を たべた ほう が いいです。",
        translation: "Sebaiknya kamu lebih banyak makan sayuran."
      },
      {
        japanese: "無理をしないほうがいいですよ。",
        hiragana: "むり を しない ほう が いいですよ。",
        translation: "Sebaiknya kamu jangan memaksakan diri."
      }
    ],
    notes: "Untuk saran positif, gunakan kata kerja Bentuk-TA (lampau). Untuk saran negatif, gunakan Bentuk-NAI.",
    tags: ["N5", "Saran", "Nasihat"]
  },
  {
    id: "bp_tara_ii",
    pattern: "～たらいいですか / ～ばいいですか",
    romajiPattern: "~tara ii desu ka",
    meaning: "Sebaiknya saya... / Haruskah saya...?",
    formula: "Kata Kerja [Bentuk Lampau た] + らいいですか / [Bentuk-Ba] + いいですか",
    level: "N4",
    category: "Ungkapan & Keinginan",
    explanation: "Digunakan untuk meminta petunjuk, rekomendasi, atau saran cara melakukan sesuatu dari orang lain.",
    exampleSentences: [
      {
        japanese: "どこでチケットを買ったらいいですか。",
        hiragana: "どこ で チケット を かったら いいですか。",
        translation: "Sebaiknya saya beli tiket di mana?"
      },
      {
        japanese: "漢字の覚え方はどうすればいいですか。",
        hiragana: "かんじ の おぼえかた は どう すれば いいですか。",
        translation: "Bagaimana cara menghafal kanji yang sebaiknya saya lakukan?"
      },
      {
        japanese: "頭が痛いんですが、どうしたらいいですか。",
        hiragana: "あたま が いたい んですが、どう したら いいですか。",
        translation: "Kepala saya sakit, sebaiknya apa yang harus saya lakukan?"
      },
      {
        japanese: "何を着て行けばいいですか。",
        hiragana: "なに を きて いけば いいですか。",
        translation: "Sebaiknya saya memakai baju apa?"
      },
      {
        japanese: "誰に相談したらいいですか。",
        hiragana: "だれ に そうだん したら いいですか。",
        translation: "Sebaiknya saya berkonsultasi kepada siapa?"
      }
    ],
    notes: "Sangat berguna saat bingung meminta bantuan petunjuk.",
    tags: ["N4", "Petunjuk", "Saran"]
  },
  {
    id: "bp_tsumori",
    pattern: "～つもりです",
    romajiPattern: "~tsumori desu",
    meaning: "Bercita-cita / Berencana untuk... (Niat Kuat)",
    formula: "Kata Kerja [Bentuk Kamus / ない] + つもりです",
    level: "N5",
    category: "Ungkapan & Keinginan",
    explanation: "Menyatakan niat atau rencana pribadi yang sudah dipikirkan dan diputuskan sebelumnya.",
    exampleSentences: [
      {
        japanese: "来年、日本へ行くつもりです。",
        hiragana: "らいねん、にほん へ いく つもり です。",
        translation: "Tahun depan, saya berencana pergi ke Jepang."
      },
      {
        japanese: "明日はどこへも出かけないつもりです。",
        hiragana: "あした は どこ へ も でかけない つもり です。",
        translation: "Besok saya berencana tidak pergi ke mana pun."
      },
      {
        japanese: "大学を卒業したら、会社で働くつもりです。",
        hiragana: "だいがく を そつぎょう したら、かいしゃ で はたらく つもり です。",
        translation: "Setelah lulus universitas, saya berencana bekerja di perusahaan."
      },
      {
        japanese: "タバコをやめるつもりです。",
        hiragana: "タバコ を やめる つもり です。",
        translation: "Saya berniat untuk berhenti merokok."
      },
      {
        japanese: "今週末は家でゆっくり休むつもりです。",
        hiragana: "こんしゅうまつ は いえ で ゆっくり やすむ つもり です。",
        translation: "Akhir pekan ini saya berencana istirahat di rumah."
      }
    ],
    notes: "Merupakan rencana yang lebih kuat dibanding 予定 (yotei = jadwal resmi).",
    tags: ["N5", "Rencana", "Niat"]
  },
  {
    id: "bp_sou_desu_look",
    pattern: "～そうです (Kelihatannya / Tampaknya)",
    romajiPattern: "~sou desu (visual appearance)",
    meaning: "Kelihatannya... / Tampaknya akan...",
    formula: "Kata Kerja Stem / Sifat (buang い/な) + そうです",
    level: "N4",
    category: "Ungkapan & Keinginan",
    explanation: "Dugaan berdasarkan pengamatan mata secara langsung (misal: kue kelihatannya lezat, hujan kelihatannya mau turun).",
    exampleSentences: [
      {
        japanese: "このケーキは美味しそうです。",
        hiragana: "この ケーキ は おいしそうです。",
        translation: "Kue ini kelihatannya enak."
      },
      {
        japanese: "今にも雨が降りそうです。",
        hiragana: "いま に も あめ が ふりそうです。",
        translation: "Sekarang pun kelihatan seperti akan turun hujan."
      },
      {
        japanese: "荷物が重そうですね。手伝いましょうか。",
        hiragana: "にもつ が おもそう ですね。てつだいましょう か。",
        translation: "Barangnya kelihatannya berat ya. Boleh saya bantu?"
      },
      {
        japanese: "彼女はとても幸せそうです。",
        hiragana: "かのじょ は とても しあわせそうです。",
        translation: "Dia kelihatannya sangat bahagia."
      },
      {
        japanese: "ボタンが取れそうです。",
        hiragana: "ボタン が とれそうです。",
        translation: "Kancingnya kelihatannya mau copot."
      }
    ],
    notes: "Bentuk negatif: ～なさそうです / ～そうにない.",
    tags: ["N4", "Dugaan Visual"]
  },
];
