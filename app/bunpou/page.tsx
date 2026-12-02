import type { Metadata } from "next";
import { BunpouDictionaryPage } from "../../components/bunpou/BunpouPageClient";

export const metadata: Metadata = {
  title: "Ensiklopedia Bunpou",
  description:
    "Pelajari pola bunpou JLPT N5 hingga N3 dengan rumus, penjelasan, dan contoh kalimat.",
  alternates: { canonical: "/bunpou" },
  openGraph: {
    title: "Ensiklopedia Bunpou | KanjiMocha",
    description:
      "Rumus, penjelasan, dan contoh pola bunpou JLPT N5 hingga N3.",
    url: "/bunpou",
  },
};

export default function Page() {
  return <BunpouDictionaryPage />;
}
