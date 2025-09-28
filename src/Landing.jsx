import React, { useState } from 'react';

export default function Landing() {
  const [copied, setCopied] = useState(false);

  async function copyIP() {
    try {
      await navigator.clipboard.writeText('watersmp.de');
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (e) {
      try {
        const el = document.createElement('textarea');
        el.value = 'watersmp.de';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      } catch (err) {
        alert('Bitte manuell kopieren: watersmp.de');
      }
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="WaterSMP Logo" className="h-10 w-10 object-contain" />
            <h1 className="font-bold text-lg">WaterSMP</h1>
          </div>
          <nav className="flex items-center gap-2 sm:gap-3">
            <a className="px-3 py-2 rounded hover:bg-neutral-100" href="#join">Beitreten</a>
            <a className="px-3 py-2 rounded hover:bg-neutral-100" href="https://discord.gg/8abVCfXTbJ" target="_blank" rel="noopener noreferrer">Discord</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero with 4 buttons */}
        <section className="rounded-lg overflow-hidden shadow bg-gradient-to-r from-cyan-50 to-blue-50 p-6 mb-10">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <img src="/hero.png" alt="WaterSMP" className="w-full lg:w-1/2 object-contain" />
            <div className="flex-1">
              <h2 className="text-3xl font-extrabold">Willkommen auf WaterSMP</h2>
              <p className="mt-2 text-neutral-700">Dein Survival SMP. Spiele mit Freunden, farme Ressourcen und erobere die Welt.</p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <a href="https://shop.watersmp.de" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-4 py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:opacity-95">
                  Store öffnen
                </a>
                <button onClick={copyIP} className="inline-flex items-center justify-center px-4 py-3 rounded-lg border font-semibold shadow hover:bg-neutral-100" title="Klick kopiert watersmp.de">
                  {copied ? 'Kopiert! ✅' : 'IP kopieren (watersmp.de)'}
                </button>
                <a href="https://discord.gg/8abVCfXTbJ" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-4 py-3 rounded-lg bg-[#5865F2] text-white font-semibold shadow hover:opacity-95">
                  Discord beitreten
                </a>
                <a href="https://shop.watersmp.de" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg border overflow-hidden shadow group" aria-label="Promo">
                  <img src="/hero.png" alt="Promo" className="h-12 w-full object-cover" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* How to join */}
        <section id="join" className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold">So trittst du bei</h3>
          <ol className="mt-3 list-decimal pl-6 space-y-2 text-neutral-700">
            <li>Starte Minecraft Java oder Bedrock.</li>
            <li>Füge einen Server hinzu: <span className="font-semibold">watersmp.de</span></li>
            <li>Tritt dem Server bei und hab Spaß!</li>
          </ol>
        </section>
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between text-sm text-neutral-500">
          <div>© {new Date().getFullYear()} WaterSMP</div>
          <div className="flex gap-4">
            <a href="#">Impressum</a>
            <a href="#">Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
