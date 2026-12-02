import { KanjiDictionaryEntry } from "@/types";
import { kanjiData } from "./kanji";
import { kanjiDetails } from "./kanjiDetails";
import { hiraganaToRomaji } from "@/lib/japanese";
import { compoundBreakdowns } from "./kanjiDictionary/compoundBreakdowns";
export { compoundBreakdowns };

/**
 * Single Kanji master database with character breakdown, strokes, mnemonics, onyomi, kunyomi
 */
export const singleKanjiMaster: Record<string, {
  onyomi: string;
  kunyomi: string;
  mnemonic: string;
  strokes: number;
  level: "N5" | "N4" | "N3";
  meaning: string;
  hiragana: string;
  romaji: string;
}> = {
  // ==========================================
  // ELEMEN ALAM & CUACA (N5 & N4)
  // ==========================================
  "水": { onyomi: "スイ (sui)", kunyomi: "みず (mizu)", mnemonic: "Air yang mengalir ke bawah membentuk aliran sungai kecil.", strokes: 4, level: "N5", meaning: "Air", hiragana: "みず", romaji: "mizu" },
  "火": { onyomi: "カ (ka)", kunyomi: "ひ (hi)", mnemonic: "Kobaran api yang membumbung tinggi menjilat udara.", strokes: 4, level: "N5", meaning: "Api", hiragana: "ひ", romaji: "hi" },
  "木": { onyomi: "モク (moku), ボク (boku)", kunyomi: "き (ki)", mnemonic: "Pohon lebat dengan batang utama dan dahan bercabang.", strokes: 4, level: "N5", meaning: "Pohon / Kayu", hiragana: "き", romaji: "ki" },
  "土": { onyomi: "ト (to), ド (do)", kunyomi: "つち (tsuchi)", mnemonic: "Tumpukan tanah yang subur di atas permukaan bumi.", strokes: 3, level: "N5", meaning: "Tanah", hiragana: "つち", romaji: "tsuchi" },
  "金": { onyomi: "キン (kin), コン (kon)", kunyomi: "かね (kane)", mnemonic: "Atap tambang dengan butiran emas murni berkilau di bawahnya.", strokes: 8, level: "N5", meaning: "Emas / Uang", hiragana: "かね", romaji: "kane" },
  "日": { onyomi: "ニチ (nichi), ジツ (jitsu)", kunyomi: "ひ (hi), び (bi), か (ka)", mnemonic: "Matahari berbentuk lingkaran dengan garis horizontal di tengahnya.", strokes: 4, level: "N5", meaning: "Matahari / Hari", hiragana: "ひ", romaji: "hi" },
  "月": { onyomi: "ゲツ (getsu), ガツ (gatsu)", kunyomi: "つき (tsuki)", mnemonic: "Bentuk bulan sabit yang bersinar di langit malam.", strokes: 4, level: "N5", meaning: "Bulan", hiragana: "つき", romaji: "tsuki" },
  "山": { onyomi: "サン (san)", kunyomi: "やま (yama)", mnemonic: "Tiga puncak gunung berjejer yang menjulang tinggi.", strokes: 3, level: "N5", meaning: "Gunung", hiragana: "やま", romaji: "yama" },
  "川": { onyomi: "セン (sen)", kunyomi: "かわ (kawa)", mnemonic: "Tiga garis aliran air sungai yang mengalir sejajar.", strokes: 3, level: "N5", meaning: "Sungai", hiragana: "かわ", romaji: "kawa" },
  "天": { onyomi: "テン (ten)", kunyomi: "あまつ (amatsu)", mnemonic: "Seseorang yang berdiri di atas permukaan tanah menatap langit luas.", strokes: 4, level: "N5", meaning: "Langit / Surga", hiragana: "てん", romaji: "ten" },
  "雨": { onyomi: "ウ (u)", kunyomi: "あめ (ame)", mnemonic: "Langit berawan yang menjatuhkan titik-titik air hujan ke bumi.", strokes: 8, level: "N5", meaning: "Hujan", hiragana: "あめ", romaji: "ame" },
  "空": { onyomi: "クウ (kuu)", kunyomi: "そら (sora), あ・く (a-ku)", mnemonic: "Atap goa (穴) dengan ruang kosong (工) membumbung tinggi.", strokes: 8, level: "N5", meaning: "Langit / Kosong", hiragana: "そら", romaji: "sora" },
  "風": { onyomi: "フウ (fuu)", kunyomi: "かぜ (kaze)", mnemonic: "Hembusan angin cepat membawa serangga melayang di udara.", strokes: 9, level: "N5", meaning: "Angin", hiragana: "かぜ", romaji: "kaze" },
  "花": { onyomi: "カ (ka)", kunyomi: "はな (hana)", mnemonic: "Tanaman (艹) yang mengalami perubahan (化) mekar menjadi bunga indah.", strokes: 7, level: "N5", meaning: "Bunga", hiragana: "はな", romaji: "hana" },
  "魚": { onyomi: "ギョ (gyo)", kunyomi: "さかな (sakana)", mnemonic: "Bentuk seekor ikan berenang lengkap dengan kepala, sisik, dan ekor.", strokes: 11, level: "N5", meaning: "Ikan", hiragana: "さかな", romaji: "sakana" },
  "海": { onyomi: "カイ (kai)", kunyomi: "うみ (umi)", mnemonic: "Air (氵) luas tempat setiap ibu (母) laut bermuara.", strokes: 9, level: "N4", meaning: "Laut / Samudra", hiragana: "うみ", romaji: "umi" },
  "池": { onyomi: "チ (chi)", kunyomi: "いけ (ike)", mnemonic: "Genangan air (氵) jernih membentuk kolam ikan.", strokes: 6, level: "N4", meaning: "Kolam", hiragana: "いけ", romaji: "ike" },
  "林": { onyomi: "リン (rin)", kunyomi: "はやし (hayashi)", mnemonic: "Dua pohon (木) berjejer membentuk hutan kecil.", strokes: 8, level: "N4", meaning: "Hutan Kecil", hiragana: "はやし", romaji: "hayashi" },
  "森": { onyomi: "シン (shin)", kunyomi: "もり (mori)", mnemonic: "Tiga pohon (木) lebat membentuk hutan belantara rindang.", strokes: 12, level: "N4", meaning: "Hutan Belantara", hiragana: "もり", romaji: "mori" },
  "地": { onyomi: "チ (chi), ジ (ji)", kunyomi: "-", mnemonic: "Tanah bumi (土) tempat berpijak segala kehidupan.", strokes: 6, level: "N4", meaning: "Bumi / Tanah / Wilayah", hiragana: "ち", romaji: "chi" },

  // ==========================================
  // MANUSIA, TUBUH, & MASYARAKAT (N5 & N4)
  // ==========================================
  "人": { onyomi: "ジン (jin), ニン (nin)", kunyomi: "ひと (hito)", mnemonic: "Gambar siluet dua kaki manusia yang melangkah berjalan tegak.", strokes: 2, level: "N5", meaning: "Orang / Manusia", hiragana: "ひと", romaji: "hito" },
  "子": { onyomi: "シ (shi), ス (su)", kunyomi: "こ (ko)", mnemonic: "Bayi/anak kecil yang merentangkan kedua tangannya dengan gembira.", strokes: 3, level: "N5", meaning: "Anak", hiragana: "こ", romaji: "ko" },
  "男": { onyomi: "ダン (dan), ナン (nan)", kunyomi: "おとこ (otoko)", mnemonic: "Orang bekerja di sawah (田) menggunakan kekuatan fisik (力).", strokes: 7, level: "N5", meaning: "Laki-laki", hiragana: "おとこ", romaji: "otoko" },
  "女": { onyomi: "ジョ (jo), ニョ (nyo)", kunyomi: "おんな (onna)", mnemonic: "Gambar siluet seorang wanita yang sedang duduk bersimpuh sopan.", strokes: 3, level: "N5", meaning: "Perempuan", hiragana: "おんな", romaji: "onna" },
  "父": { onyomi: "フ (fu)", kunyomi: "ちち (chichi)", mnemonic: "Tangan memegang kapak kayu melambangkan kepala keluarga/ayah.", strokes: 4, level: "N5", meaning: "Ayah", hiragana: "ちち", romaji: "chichi" },
  "母": { onyomi: "ボ (bo)", kunyomi: "はは (haha)", mnemonic: "Gambar dada seorang ibu yang sedang memeluk dan menyusui bayinya.", strokes: 5, level: "N5", meaning: "Ibu", hiragana: "はは", romaji: "haha" },
  "目": { onyomi: "モク (moku)", kunyomi: "め (me)", mnemonic: "Bentuk organ mata manusia beserta iris di tengahnya.", strokes: 5, level: "N5", meaning: "Mata", hiragana: "め", romaji: "me" },
  "耳": { onyomi: "ジ (ji)", kunyomi: "みみ (mimi)", mnemonic: "Siluet bentuk daun telinga manusia untuk mendengarkan.", strokes: 6, level: "N5", meaning: "Telinga", hiragana: "みみ", romaji: "mimi" },
  "口": { onyomi: "コウ (kou), ク (ku)", kunyomi: "くち (kuchi)", mnemonic: "Bentuk rongga mulut yang terbuka lebar saat berbicara.", strokes: 3, level: "N5", meaning: "Mulut / Pintu", hiragana: "くち", romaji: "kuchi" },
  "手": { onyomi: "シュ (shu)", kunyomi: "て (te)", mnemonic: "Bentuk lima jemari tangan manusia yang siap menggenggam.", strokes: 4, level: "N5", meaning: "Tangan", hiragana: "て", romaji: "te" },
  "足": { onyomi: "ソク (soku)", kunyomi: "あし (ashi)", mnemonic: "Paha hingga telapak kaki manusia yang siap melangkah.", strokes: 7, level: "N5", meaning: "Kaki / Cukup", hiragana: "あし", romaji: "ashi" },
  "力": { onyomi: "リョク (ryoku), リキ (riki)", kunyomi: "ちから (chikara)", mnemonic: "Otot lengan yang ditekuk melambangkan kekuatan fisik.", strokes: 2, level: "N5", meaning: "Kekuatan / Tenaga", hiragana: "ちから", romaji: "chikara" },
  "心": { onyomi: "シン (shin)", kunyomi: "こころ (kokoro)", mnemonic: "Bentuk organ jantung yang memompa darah / perasaan hati.", strokes: 4, level: "N4", meaning: "Hati / Perasaan", hiragana: "こころ", romaji: "kokoro" },
  "親": { onyomi: "シン (shin)", kunyomi: "おや (oya), した・しい (shita-shii)", mnemonic: "Orang tua yang berdiri (立) di atas pohon (木) melihat (見) anaknya.", strokes: 16, level: "N4", meaning: "Orang Tua / Akrab", hiragana: "おや", romaji: "oya" },
  "犬": { onyomi: "ケン (ken)", kunyomi: "いぬ (inu)", mnemonic: "Orang besar (大) yang memelihara seekor anjing setia.", strokes: 4, level: "N4", meaning: "Anjing", hiragana: "いぬ", romaji: "inu" },
  "鳥": { onyomi: "チョウ (chou)", kunyomi: "とり (tori)", mnemonic: "Burung hinggap lengkap dengan paruh, sayap, dan empat kaki.", strokes: 11, level: "N4", meaning: "Burung", hiragana: "とり", romaji: "tori" },
  "服": { onyomi: "フク (fuku)", kunyomi: "-", mnemonic: "Pakaian jubah bertangan panjang penutup tubuh.", strokes: 8, level: "N4", meaning: "Pakaian / Baju", hiragana: "ふく", romaji: "fuku" },

  // ==========================================
  // KATA KERJA N4 LENGKAP
  // ==========================================
  "走": { onyomi: "ソウ (sou)", kunyomi: "はし・る (hashi-ru)", mnemonic: "Orang berlari kencang menggerakkan kaki di atas tanah.", strokes: 7, level: "N4", meaning: "Berlari", hiragana: "はしる", romaji: "hashiru" },
  "歩": { onyomi: "ホ (ho)", kunyomi: "ある・く (aru-ku)", mnemonic: "Dua telapak kaki melangkah maju berjalan perlahan.", strokes: 8, level: "N4", meaning: "Berjalan Kaki", hiragana: "あるく", romaji: "aruku" },
  "止": { onyomi: "シ (shi)", kunyomi: "と・まる (to-maru), と・める (to-meru)", mnemonic: "Telapak kaki yang berhenti melangkah di tempat.", strokes: 4, level: "N4", meaning: "Berhenti", hiragana: "とまる", romaji: "tomaru" },
  "動": { onyomi: "ドウ (dou)", kunyomi: "うご・く (ugo-ku)", mnemonic: "Menggunakan kekuatan tenaga (力) untuk memindahkan beban (重).", strokes: 11, level: "N4", meaning: "Bergerak", hiragana: "うごく", romaji: "ugoku" },
  "働": { onyomi: "ドウ (dou)", kunyomi: "はたら・く (hatara-ku)", mnemonic: "Seseorang (人) yang bekerja menggerakkan tubuh (動).", strokes: 13, level: "N4", meaning: "Bekerja", hiragana: "はたらく", romaji: "hataraku" },
  "使": { onyomi: "シ (shi)", kunyomi: "つか・う (tsuka-u)", mnemonic: "Seseorang (人) memegang alat untuk menggunakannya.", strokes: 8, level: "N4", meaning: "Menggunakan", hiragana: "つかう", romaji: "tsukau" },
  "作": { onyomi: "サク (saku), サ (sa)", kunyomi: "つく・る (tsuku-ru)", mnemonic: "Seseorang (人) membuat kerajinan dengan kedua tangannya.", strokes: 7, level: "N4", meaning: "Membuat", hiragana: "つくる", romaji: "tsukuru" },
  "開": { onyomi: "カイ (kai)", kunyomi: "あ・ける (a-keru), ひら・く (hira-ku)", mnemonic: "Dua tangan menarik palang pintu gerbang (門) untuk membuka.", strokes: 12, level: "N4", meaning: "Membuka", hiragana: "あける", romaji: "akeru" },
  "閉": { onyomi: "ヘイ (hei)", kunyomi: "し・める (shi-meru), と・じる (to-jiru)", mnemonic: "Memasang palang rapat menutup pintu gerbang (門).", strokes: 12, level: "N4", meaning: "Menutup", hiragana: "しめる", romaji: "shimeru" },
  "着": { onyomi: "チャク (chaku)", kunyomi: "き・る (ki-ru), つ・く (tsu-ku)", mnemonic: "Pakaian bertumpuk yang dipakai atau tiba di tujuan.", strokes: 12, level: "N4", meaning: "Memakai / Tiba", hiragana: "きる", romaji: "kiru" },
  "始": { onyomi: "シ (shi)", kunyomi: "はじ・まる (haji-maru), はじ・める (haji-meru)", mnemonic: "Wanita (女) yang mengawali ucapan dengan mulut (口) untuk memulai.", strokes: 8, level: "N4", meaning: "Mulai / Memulai", hiragana: "はじまる", romaji: "hajimaru" },
  "終": { onyomi: "シュウ (shuu)", kunyomi: "お・わる (o-waru), お・わる (o-waru)", mnemonic: "Benang (糸) yang diikat rapi menandai akhir selesai.", strokes: 11, level: "N4", meaning: "Selesai / Akhir", hiragana: "おわる", romaji: "owaru" },
  "洗": { onyomi: "セン (sen)", kunyomi: "あら・う (ara-u)", mnemonic: "Air (氵) mengalir mendahului (先) untuk mencuci bersih.", strokes: 9, level: "N4", meaning: "Mencuci", hiragana: "あらう", romaji: "arau" },
  "借": { onyomi: "シャク (shaku)", kunyomi: "か・りる (ka-riru)", mnemonic: "Seseorang (人) meminjamkan barang lama (昔).", strokes: 10, level: "N4", meaning: "Meminjam", hiragana: "かりる", romaji: "kariru" },
  "貸": { onyomi: "タイ (tai)", kunyomi: "か・す (ka-su)", mnemonic: "Mengganti (代) dengan uang kerang (貝) untuk meminjamkan.", strokes: 12, level: "N4", meaning: "Meminjamkan", hiragana: "かす", romaji: "kasu" },
  "送": { onyomi: "ソウ (sou)", kunyomi: "おく・る (oku-ru)", mnemonic: "Melangkah melintasi jalan (辶) untuk mengirim barang.", strokes: 9, level: "N4", meaning: "Mengirim", hiragana: "おくる", romaji: "okuru" },
  "切": { onyomi: "セツ (setsu)", kunyomi: "き・る (ki-ru)", mnemonic: "Pisau (刀) tajam memotong tujuh (七) bagian.", strokes: 4, level: "N4", meaning: "Memotong / Penting", hiragana: "きる", romaji: "kiru" },
  "引": { onyomi: "イン (in)", kunyomi: "ひ・く (hi-ku)", mnemonic: "Tangan menarik tali pada busur panah (弓).", strokes: 4, level: "N4", meaning: "Menarik", hiragana: "ひく", romaji: "hiku" },
  "押": { onyomi: "オウ (ou)", kunyomi: "お・す (o-su)", mnemonic: "Tangan (扌) yang mendorong pintu hingga terbuka.", strokes: 8, level: "N4", meaning: "Mendorong / Menekan", hiragana: "おす", romaji: "osu" },
  "答": { onyomi: "トウ (tou)", kunyomi: "こた・える (kota-eru)", mnemonic: "Bambu (竹) surat balasan untuk menjawab pertanyaan.", strokes: 12, level: "N4", meaning: "Menjawab / Jawaban", hiragana: "こたえる", romaji: "kotaeru" },
  "住": { onyomi: "ジュウ (juu)", kunyomi: "す・む (su-mu)", mnemonic: "Seseorang (人) yang menetap tinggal di suatu tempat.", strokes: 7, level: "N4", meaning: "Tinggal / Huni", hiragana: "すむ", romaji: "sumu" },
  "待": { onyomi: "タイ (tai)", kunyomi: "ま・つ (ma-tsu)", mnemonic: "Berdiri di persimpangan jalan (彳) menunggu kuil (寺).", strokes: 9, level: "N4", meaning: "Menunggu", hiragana: "まつ", romaji: "matsu" },
  "持": { onyomi: "ジ (ji)", kunyomi: "mo・tsu (mo-tsu)", mnemonic: "Tangan (扌) yang memegang dan membawa benda di kuil (寺).", strokes: 9, level: "N4", meaning: "Membawa / Memiliki", hiragana: "もつ", romaji: "motsu" },
  "教": { onyomi: "キョウ (kyou)", kunyomi: "おし・える (oshi-eru)", mnemonic: "Seorang guru mengajari anak (子) membaca di kelas.", strokes: 11, level: "N4", meaning: "Mengajar / Agama", hiragana: "おしえる", romaji: "oshieru" },
  "習": { onyomi: "シュウ (shuu)", kunyomi: "なら・う (nara-u)", mnemonic: "Kepakan sayap burung muda (羽) belajar berlatih terbang.", strokes: 11, level: "N4", meaning: "Belajar / Berlatih", hiragana: "ならう", romaji: "narau" },

  // ==========================================
  // KATA SIFAT & KONDISI N4 LENGKAP
  // ==========================================
  "強": { onyomi: "キョウ (kyou)", kunyomi: "つよ・い (tsuyo-i)", mnemonic: "Busur panah (弓) yang mampu menembus cangkang serangga kuat.", strokes: 11, level: "N4", meaning: "Kuat / Paksaan", hiragana: "つよい", romaji: "tsuyoi" },
  "弱": { onyomi: "ジャク (jaku)", kunyomi: "よわ・い (yowa-i)", mnemonic: "Dua busur panah patah dengan bulu burung melambangkan lemah.", strokes: 10, level: "N4", meaning: "Lemah", hiragana: "よわい", romaji: "yowai" },
  "重": { onyomi: "ジュウ (juu)", kunyomi: "おも・い (omo-i)", mnemonic: "Tumpukan beban berat di atas roda kereta.", strokes: 9, level: "N4", meaning: "Berat / Utama", hiragana: "おもい", romaji: "omoi" },
  "軽": { onyomi: "ケイ (kei)", kunyomi: "かる・い (karu-i)", mnemonic: "Kendaraan roda (車) kecil yang sangat ringan dipindahkan.", strokes: 7, level: "N4", meaning: "Ringan", hiragana: "かるい", romaji: "karui" },
  "広": { onyomi: "コウ (kou)", kunyomi: "ひろ・い (hiro-i)", mnemonic: "Atap bangunan (广) yang membentang sangat luas.", strokes: 5, level: "N4", meaning: "Luas / Lebar", hiragana: "ひろい", romaji: "hiroi" },
  "狭": { onyomi: "キョウ (kyou)", kunyomi: "せま・い (sema-i)", mnemonic: "Anjing (犭) terdesak di lorong yang sangat sempit.", strokes: 9, level: "N4", meaning: "Sempit", hiragana: "せまい", romaji: "semai" },
  "明": { onyomi: "メイ (mei)", kunyomi: "あか・るい (aka-rui)", mnemonic: "Matahari (日) dan bulan (月) bersinar bersama terang benderang.", strokes: 8, level: "N4", meaning: "Terang / Cerah", hiragana: "あかるい", romaji: "akarui" },
  "暗": { onyomi: "アン (an)", kunyomi: "くら・い (kura-i)", mnemonic: "Matahari (日) tertutup suara berbisik di malam hari (音) sehingga gelap.", strokes: 13, level: "N4", meaning: "Gelap / Rahasia", hiragana: "くらい", romaji: "kurai" },
  "早": { onyomi: "ソウ (sou)", kunyomi: "はや・い (haya-i)", mnemonic: "Matahari (日) terbit cepat di atas rumput pagi hari.", strokes: 6, level: "N4", meaning: "Cepat / Awal", hiragana: "はやい", romaji: "hayai" },
  "速": { onyomi: "ソク (soku)", kunyomi: "はや・い (haya-i)", mnemonic: "Melangkah cepat (辶) melaju melintasi jalan raya.", strokes: 10, level: "N4", meaning: "Cepat Laju", hiragana: "はやい", romaji: "hayai" },
  "遅": { onyomi: "チ (chi)", kunyomi: "おそ・い (oso-i), おく・れる (oku-reru)", mnemonic: "Domba berjalan melangkah lambat (辶) sehingga terlambat.", strokes: 12, level: "N4", meaning: "Lambat / Terlambat", hiragana: "おそい", romaji: "osoi" },
  "痛": { onyomi: "ツウ (tsuu)", kunyomi: "いた・い (ita-i)", mnemonic: "Berada di ranjang sakit (疒) menahan rasa perih nyeri hebat.", strokes: 12, level: "N4", meaning: "Sakit / Nyeri", hiragana: "いたい", romaji: "itai" },
  "暑": { onyomi: "ショ (sho)", kunyomi: "あつ・い (atsu-i)", mnemonic: "Matahari (日) terik menyengat di atas tanah musim panas.", strokes: 12, level: "N4", meaning: "Panas (Cuaca)", hiragana: "あつい", romaji: "atsui" },
  "寒": { onyomi: "カン (kan)", kunyomi: "さむ・い (samu-i)", mnemonic: "Tiga titik es membeku di bawah atap rumah musim dingin.", strokes: 12, level: "N4", meaning: "Dingin (Cuaca)", hiragana: "さむい", romaji: "samui" },
  "冷": { onyomi: "レイ (rei)", kunyomi: "つめ・たい (tsume-tai)", mnemonic: "Titik es (冫) membekukan minuman hingga sangat dingin.", strokes: 7, level: "N4", meaning: "Dingin (Benda)", hiragana: "つめたい", romaji: "tsumetai" },

  // Kanji N3 yang sering dijumpai dalam kosakata dan bacaan
  "政": { onyomi: "セイ (sei)", kunyomi: "まつりごと (matsurigoto)", mnemonic: "Tindakan tegas untuk mengatur urusan negara.", strokes: 9, level: "N3", meaning: "Politik / Pemerintahan", hiragana: "せい", romaji: "sei" },
  "経": { onyomi: "ケイ (kei), キョウ (kyou)", kunyomi: "へ・る (he-ru)", mnemonic: "Benang yang membentang sepanjang jalur perjalanan.", strokes: 11, level: "N3", meaning: "Mengelola / Melewati", hiragana: "けい", romaji: "kei" },
  "済": { onyomi: "サイ (sai)", kunyomi: "す・む (su-mu), す・ます (su-masu)", mnemonic: "Air yang akhirnya surut dan urusan pun terselesaikan.", strokes: 11, level: "N3", meaning: "Selesai / Menyelesaikan", hiragana: "すむ", romaji: "sumu" },
  "議": { onyomi: "ギ (gi)", kunyomi: "-", mnemonic: "Berkumpul untuk menyampaikan pendapat dan berdiskusi.", strokes: 20, level: "N3", meaning: "Rapat / Diskusi", hiragana: "ぎ", romaji: "gi" },
  "民": { onyomi: "ミン (min)", kunyomi: "たみ (tami)", mnemonic: "Orang-orang yang membentuk masyarakat.", strokes: 5, level: "N3", meaning: "Rakyat", hiragana: "たみ", romaji: "tami" },
  "連": { onyomi: "レン (ren)", kunyomi: "つら・なる (tsura-naru), つ・れる (tsu-reru)", mnemonic: "Langkah-langkah yang tersambung membentuk sebuah rangkaian.", strokes: 10, level: "N3", meaning: "Menghubungkan / Mengajak", hiragana: "つれる", romaji: "tsureru" },
  "対": { onyomi: "タイ (tai), ツイ (tsui)", kunyomi: "-", mnemonic: "Dua pihak saling berhadapan.", strokes: 7, level: "N3", meaning: "Lawan / Terhadap", hiragana: "たい", romaji: "tai" },
  "部": { onyomi: "ブ (bu)", kunyomi: "-", mnemonic: "Bagian yang tergabung dalam suatu kelompok.", strokes: 11, level: "N3", meaning: "Bagian / Departemen", hiragana: "ぶ", romaji: "bu" },
  "合": { onyomi: "ゴウ (gou), ガッ (ga)", kunyomi: "あ・う (a-u), あ・わせる (a-waseru)", mnemonic: "Beberapa bagian bertemu dan menjadi satu.", strokes: 6, level: "N3", meaning: "Cocok / Bergabung", hiragana: "あう", romaji: "au" },
  "市": { onyomi: "シ (shi)", kunyomi: "いち (ichi)", mnemonic: "Pasar ramai yang berkembang menjadi sebuah kota.", strokes: 5, level: "N3", meaning: "Kota / Pasar", hiragana: "し", romaji: "shi" },
  "内": { onyomi: "ナイ (nai), ダイ (dai)", kunyomi: "うち (uchi)", mnemonic: "Sesuatu yang berada di dalam batas.", strokes: 4, level: "N3", meaning: "Dalam / Bagian dalam", hiragana: "うち", romaji: "uchi" },
  "相": { onyomi: "ソウ (sou), ショウ (shou)", kunyomi: "あい (ai)", mnemonic: "Mata yang mengamati pohon dan keadaan di sekitarnya.", strokes: 9, level: "N3", meaning: "Saling / Menteri", hiragana: "あい", romaji: "ai" },
  "定": { onyomi: "テイ (tei), ジョウ (jou)", kunyomi: "さだ・める (sada-meru), さだ・まる (sada-maru)", mnemonic: "Menetapkan langkah yang mantap di bawah atap.", strokes: 8, level: "N3", meaning: "Menentukan / Tetap", hiragana: "さだめる", romaji: "sadameru" },
  "回": { onyomi: "カイ (kai), エ (e)", kunyomi: "まわ・る (mawa-ru), まわ・す (mawa-su)", mnemonic: "Sesuatu bergerak berputar mengelilingi pusat.", strokes: 6, level: "N3", meaning: "Kali / Berputar", hiragana: "まわる", romaji: "mawaru" },
  "選": { onyomi: "セン (sen)", kunyomi: "えら・ぶ (era-bu)", mnemonic: "Berjalan melalui pilihan untuk menentukan yang terbaik.", strokes: 15, level: "N3", meaning: "Memilih", hiragana: "えらぶ", romaji: "erabu" },
  "米": { onyomi: "ベイ (bei), マイ (mai)", kunyomi: "こめ (kome)", mnemonic: "Butiran beras yang tersusun di tangkai padi.", strokes: 6, level: "N3", meaning: "Beras / Amerika", hiragana: "こめ", romaji: "kome" },
  "実": { onyomi: "ジツ (jitsu)", kunyomi: "み (mi), みの・る (mino-ru)", mnemonic: "Buah yang matang dan berisi di bawah atap.", strokes: 8, level: "N3", meaning: "Nyata / Buah", hiragana: "み", romaji: "mi" },
  "関": { onyomi: "カン (kan)", kunyomi: "せき (seki), かか・わる (kaka-waru)", mnemonic: "Gerbang yang menghubungkan dua tempat.", strokes: 14, level: "N3", meaning: "Hubungan / Gerbang", hiragana: "かかわる", romaji: "kakawaru" },
  "決": { onyomi: "ケツ (ketsu)", kunyomi: "き・める (ki-meru), き・まる (ki-maru)", mnemonic: "Air mengalir ke satu arah setelah keputusan dibuat.", strokes: 7, level: "N3", meaning: "Memutuskan / Menetapkan", hiragana: "きめる", romaji: "kimeru" },
  "全": { onyomi: "ゼン (zen)", kunyomi: "まった・く (matta-ku), すべ・て (sube-te)", mnemonic: "Semua bagian terkumpul menjadi satu kesatuan utuh.", strokes: 6, level: "N3", meaning: "Seluruh / Semua", hiragana: "すべて", romaji: "subete" },
  "表": { onyomi: "ヒョウ (hyou)", kunyomi: "おもて (omote), あらわ・す (arawa-su)", mnemonic: "Bagian luar yang menampilkan sesuatu.", strokes: 8, level: "N3", meaning: "Permukaan / Menyatakan", hiragana: "おもて", romaji: "omote" },
  "戦": { onyomi: "セン (sen)", kunyomi: "たたか・う (tataka-u), いくさ (ikusa)", mnemonic: "Senjata yang digunakan dalam pertempuran.", strokes: 13, level: "N3", meaning: "Perang / Bertarung", hiragana: "たたかう", romaji: "tatakau" },
  "面": { onyomi: "メン (men)", kunyomi: "おも (omo), おもて (omote)", mnemonic: "Wajah dan permukaan yang terlihat dari depan.", strokes: 9, level: "N3", meaning: "Wajah / Permukaan", hiragana: "おもて", romaji: "omote" },
  "法": { onyomi: "ホウ (hou), ハッ (ha)", kunyomi: "-", mnemonic: "Aturan yang menjaga aliran kehidupan tetap teratur.", strokes: 8, level: "N3", meaning: "Hukum / Cara", hiragana: "ほう", romaji: "hou" },
  "信": { onyomi: "シン (shin)", kunyomi: "-", mnemonic: "Perkataan seseorang yang dapat dipercaya.", strokes: 9, level: "N3", meaning: "Percaya / Kepercayaan", hiragana: "しん", romaji: "shin" },
  "受": { onyomi: "ジュ (ju)", kunyomi: "う・ける (u-keru), う・かる (u-karu)", mnemonic: "Menerima sesuatu yang diserahkan dari tangan ke tangan.", strokes: 8, level: "N3", meaning: "Menerima / Mengikuti", hiragana: "うける", romaji: "ukeru" },
  "化": { onyomi: "カ (ka), ケ (ke)", kunyomi: "ば・ける (ba-keru), ば・かす (ba-kasu)", mnemonic: "Seseorang berubah bentuk menjadi sesuatu yang baru.", strokes: 4, level: "N3", meaning: "Perubahan / Berubah", hiragana: "ばける", romaji: "bakeru" },
  "向": { onyomi: "コウ (kou)", kunyomi: "む・く (mu-ku), む・ける (mu-keru)", mnemonic: "Seseorang menghadap ke arah tertentu.", strokes: 6, level: "N3", meaning: "Arah / Menghadap", hiragana: "むく", romaji: "muku" },
  "平": { onyomi: "ヘイ (hei), ビョウ (byou)", kunyomi: "たい・ら (tai-ra), ひら (hira)", mnemonic: "Permukaan rata tanpa bagian yang lebih tinggi.", strokes: 5, level: "N3", meaning: "Rata / Damai", hiragana: "たいら", romaji: "taira" },
  "発": { onyomi: "ハツ (hatsu), ホツ (hotsu)", kunyomi: "-", mnemonic: "Sesuatu melesat keluar dan mulai bergerak.", strokes: 9, level: "N3", meaning: "Berangkat / Memancarkan", hiragana: "はつ", romaji: "hatsu" }
};



/**
 * Calculates the unique number of Kanji characters in a string
 */
export function getKanjiCount(text: string): number {
  const kanjiRegex = /[\u4e00-\u9faf\u3400-\u4dbf]/g;
  const matches = text.match(kanjiRegex);
  return matches ? matches.length : 0;
}

/**
 * Extracts individual kanji characters from a word
 */
export function getKanjiChars(text: string): string[] {
  const kanjiRegex = /[\u4e00-\u9faf\u3400-\u4dbf]/g;
  return Array.from(new Set(text.match(kanjiRegex) || []));
}

function makeExampleSentence(kanji: string, hiragana: string) {
  return {
    japanese: `「${kanji}」の意味を調べます。`,
    hiragana: `「${hiragana}」の いみ を しらべます。`,
    translation: `Saya mencari arti kata "${kanji}".`,
  };
}

/**
 * Build the full list of Kanji Dictionary entries combining base dataset + details + breakdowns
 */
export function getKanjiDictionary(): KanjiDictionaryEntry[] {
  const dictionary: KanjiDictionaryEntry[] = [];
  const seenKanjiWords = new Set<string>();

  // 1. Process all kanjiData items
  kanjiData.forEach((item) => {
    if (seenKanjiWords.has(item.kanji)) return;
    seenKanjiWords.add(item.kanji);

    const breakdown = compoundBreakdowns[item.kanji];
    const hiragana = breakdown?.reading ?? item.hiragana;
    const kChars = getKanjiChars(item.kanji);
    const kCount = kChars.length > 0 ? kChars.length : 1;
    const isSingle = kCount === 1;

    let onyomi = item.onyomi;
    let kunyomi = item.kunyomi;
    let mnemonic = item.mnemonic;
    let strokes: number | undefined = undefined;
    let level: "N5" | "N4" | "N3" = item.level;
    let components: KanjiDictionaryEntry["components"] = undefined;
    let exampleSentence = undefined;

    // Check single master
    if (isSingle && singleKanjiMaster[item.kanji]) {
      const master = singleKanjiMaster[item.kanji];
      onyomi = onyomi || master.onyomi;
      kunyomi = kunyomi || master.kunyomi;
      mnemonic = mnemonic || master.mnemonic;
      strokes = master.strokes;
      level = master.level;
    } else if (isSingle && kanjiDetails[item.kanji]) {
      const detail = kanjiDetails[item.kanji];
      onyomi = onyomi || detail.onyomi;
      kunyomi = kunyomi || detail.kunyomi;
      mnemonic = mnemonic || detail.mnemonic;
    }

    // Check compound breakdown
    if (breakdown) {
      const comp = breakdown;
      level = comp.level;
      components = comp.components;
      mnemonic = mnemonic || comp.mnemonic;
      exampleSentence = comp.exampleSentence;
    } else if (!isSingle && kChars.length > 0) {
      // Auto build components for compounds if available in single master
      components = kChars.map((char) => {
        const info = singleKanjiMaster[char] || kanjiDetails[char];
        const sourceEntry = kanjiData.find((candidate) => candidate.kanji === char);
        return {
          char,
          meaning: info && "meaning" in info
            ? info.meaning
            : sourceEntry?.arti ?? "Makna ditentukan oleh gabungan kanji ini",
          onyomi: info?.onyomi,
          kunyomi: info?.kunyomi,
          strokes: info && "strokes" in info ? info.strokes : undefined,
        };
      });
    }

    dictionary.push({
      id: item.id,
      kanji: item.kanji,
      hiragana,
      romaji: hiraganaToRomaji(hiragana),
      arti: item.arti,
      level,
      kanjiCount: kCount,
      category: item.category,
      onyomi,
      kunyomi,
      mnemonic,
      strokes,
      components,
      exampleSentence: exampleSentence ?? makeExampleSentence(item.kanji, hiragana),
      tags: [level, isSingle ? "1 Kanji" : `${kCount} Kanji`, `Kategori ${item.category}`]
    });
  });

  // 2. Add single kanjis from singleKanjiMaster that were not in kanjiData
  Object.entries(singleKanjiMaster).forEach(([char, info]) => {
    if (seenKanjiWords.has(char)) return;
    seenKanjiWords.add(char);

    dictionary.push({
      id: `sk_${char}`,
      kanji: char,
      hiragana: info.hiragana,
      romaji: hiraganaToRomaji(info.hiragana),
      arti: info.meaning,
      level: info.level,
      kanjiCount: 1,
      category: char,
      onyomi: info.onyomi,
      kunyomi: info.kunyomi,
      mnemonic: info.mnemonic,
      strokes: info.strokes,
      exampleSentence: makeExampleSentence(char, info.hiragana),
      tags: [info.level, "1 Kanji", "Tunggal Dasar"]
    });
  });

  // 3. Add compound kanjis from compoundBreakdowns that were not in kanjiData
  Object.entries(compoundBreakdowns).forEach(([word, info]) => {
    if (seenKanjiWords.has(word)) return;
    seenKanjiWords.add(word);

    const kChars = getKanjiChars(word);
    const hiragana = info.reading
      ?? kanjiData.find((item) => item.kanji === word)?.hiragana
      ?? word;

    dictionary.push({
      id: `cb_${word}`,
      kanji: word,
      hiragana,
      romaji: hiraganaToRomaji(hiragana),
      arti: info.meaning || word,
      level: info.level,
      kanjiCount: kChars.length > 0 ? kChars.length : 2,
      category: "Majemuk",
      components: info.components,
      mnemonic: info.mnemonic,
      exampleSentence: info.exampleSentence ?? makeExampleSentence(word, hiragana),
      tags: [info.level, `${kChars.length} Kanji`, "Majemuk Jukugo"]
    });
  });

  return dictionary;
}

export const kanjiDictionaryData = getKanjiDictionary();
