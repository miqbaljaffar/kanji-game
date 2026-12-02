import type { Metadata } from "next";
import { KanjiDictionaryPage } from "../../components/kanji/KanjiPageClient";

export const metadata: Metadata = {
  title: "Ensiklopedia Kanji",
  description:
    "Pelajari kanji JLPT N5 hingga N3 melalui bacaan, arti, dan contoh yang tersedia di KanjiMocha.",
  alternates: { canonical: "/kanji" },
  openGraph: {
    title: "Ensiklopedia Kanji | KanjiMocha",
    description:
      "Bacaan, arti, dan contoh kanji JLPT N5 hingga N3.",
    url: "/kanji",
  },
};

export default function Page() {
  return <KanjiDictionaryPage />;
}
