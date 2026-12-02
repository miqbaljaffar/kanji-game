"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  BookOpen, 
  FileText, 
  ArrowLeft, 
  BarChart3, 
  Database
} from "lucide-react";

import { KanjiManager } from "./KanjiManager";
import { BunpouManager } from "./BunpouManager";

// ✅ FIX: ambil dari satu sumber
import { KanjiEntry, BunpouEntry } from "@/types";

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'kanji' | 'bunpou'>('kanji');
  
  // ✅ FIX: type dari types/index.ts
  const [kanjis, setKanjis] = useState<KanjiEntry[]>([]);
  const [bunpous, setBunpous] = useState<BunpouEntry[]>([]);
  
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [resKanji, resBunpou] = await Promise.all([
        fetch('/api/kanji'),
        fetch('/api/bunpou')
      ]);
      const failedRequests: string[] = [];

      if (resKanji.ok) {
        const data = await resKanji.json();
        setKanjis(data);
      } else {
        failedRequests.push("Kanji");
      }

      if (resBunpou.ok) {
        const data = await resBunpou.json();
        setBunpous(data);
      } else {
        failedRequests.push("Bunpou");
      }

      if (failedRequests.length > 0) {
        setError(`Data ${failedRequests.join(" dan ")} gagal dimuat dari database.`);
      }
    } catch {
      setError("Data katalog gagal dimuat. Periksa koneksi lalu coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="flex h-dvh bg-[var(--bg-page)] text-[var(--text-primary)] overflow-hidden">
      
      <aside aria-label="Navigasi katalog" className={`hidden md:flex flex-col bg-white border-r transition-all ${isSidebarOpen ? 'w-80' : 'w-24'}`}>
        
        <div className="p-8 flex justify-between">
          <div className={`${isSidebarOpen ? 'block' : 'hidden'}`}>
            <p className="text-2xl font-black">
              Admin<span className="text-blue-500">Panel</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            aria-label={isSidebarOpen ? "Perkecil navigasi" : "Perluas navigasi"}
            aria-expanded={isSidebarOpen}
            className="min-w-11 min-h-11 flex items-center justify-center"
          >
            <BarChart3 size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Pilih katalog" className="flex-1 px-4 space-y-3">
          <button 
            type="button"
            onClick={() => setActiveTab('kanji')}
            aria-label="Data Kanji"
            aria-pressed={activeTab === 'kanji'}
            className={`w-full flex gap-4 px-5 py-4 rounded-3xl ${
              activeTab === 'kanji' ? 'bg-blue-500 text-white' : ''
            }`}
          >
            <BookOpen size={24} aria-hidden="true" />
            {isSidebarOpen && "Data Kanji"}
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab('bunpou')}
            aria-label="Data Bunpou"
            aria-pressed={activeTab === 'bunpou'}
            className={`w-full flex gap-4 px-5 py-4 rounded-3xl ${
              activeTab === 'bunpou' ? 'bg-green-500 text-white' : ''
            }`}
          >
            <FileText size={24} aria-hidden="true" />
            {isSidebarOpen && "Data Bunpou"}
          </button>
        </nav>

        <div className="p-6 mt-auto">
          <Link href="/" className="bg-slate-800 text-white min-h-11 py-3 rounded-2xl flex justify-center items-center gap-2 hover:bg-slate-700 transition-colors">
            <ArrowLeft size={20} aria-hidden="true" />
            {isSidebarOpen && "Kembali ke permainan"}
          </Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-y-auto">

        <header className="bg-white px-4 sm:px-6 md:px-8 py-5 sm:py-7 md:py-10 border-b flex justify-between items-center gap-4">
          <h1 className="text-xl sm:text-2xl md:text-4xl font-black">
            {activeTab === 'kanji' ? 'Katalog Kosakata' : 'Katalog Bunpou'}
          </h1>
          
          <Link href="/" className="md:hidden bg-slate-800 text-white min-h-11 px-3 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-700">
            <ArrowLeft size={18} aria-hidden="true" />
            <span className="font-semibold text-sm">Kembali</span>
          </Link>
        </header>

        <nav aria-label="Pilih katalog" className="md:hidden flex gap-2 bg-white p-3 border-b">
          <button
            type="button"
            onClick={() => setActiveTab('kanji')}
            aria-pressed={activeTab === 'kanji'}
            className={`flex-1 min-h-11 px-3 py-2 rounded-xl flex items-center justify-center gap-2 font-bold ${
              activeTab === 'kanji' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-800'
            }`}
          >
            <BookOpen size={18} aria-hidden="true" />
            Data Kanji
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('bunpou')}
            aria-pressed={activeTab === 'bunpou'}
            className={`flex-1 min-h-11 px-3 py-2 rounded-xl flex items-center justify-center gap-2 font-bold ${
              activeTab === 'bunpou' ? 'bg-green-700 text-white' : 'bg-slate-100 text-slate-800'
            }`}
          >
            <FileText size={18} aria-hidden="true" />
            Data Bunpou
          </button>
        </nav>

        <section aria-busy={loading} className="flex-1 p-4 md:p-8">
          {loading ? (
            <div role="status" className="text-center text-slate-600 mt-20">
              <Database size={48} className="mx-auto mb-4 animate-pulse" aria-hidden="true" />
              <p className="font-semibold">Loading data dari Database...</p>
            </div>
          ) : error ? (
            <div role="alert" className="mx-auto mt-12 max-w-lg rounded-xl border border-red-300 bg-red-50 p-5 text-center text-red-900">
              <p className="font-semibold">{error}</p>
              <button
                type="button"
                onClick={fetchData}
                className="mt-4 min-h-11 rounded-lg bg-red-800 px-5 py-2 font-bold text-white hover:bg-red-900"
              >
                Coba lagi
              </button>
            </div>
          ) : (
            activeTab === 'kanji' ? (
              <KanjiManager data={kanjis} setData={setKanjis} />
            ) : (
              <BunpouManager data={bunpous} setData={setBunpous} />
            )
          )}
        </section>

      </main>
    </div>
  );
}

export default DashboardPage;