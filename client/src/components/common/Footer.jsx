export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-surface py-10 text-sm text-text">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:justify-between">
        <div>
          <h2 className="font-display text-lg">Ummah Sunnah</h2>
          <p className="max-w-md leading-7 text-zinc-700">A premium Islamic marketplace for attar, sunnah products, and lifestyle essentials.</p>
        </div>
        <div className="grid gap-2 text-sm text-zinc-600">
          <span>Trust · Quality · Sunnah</span>
          <span>support@ummah-sunnah.com</span>
          <span>© 2026 Ummah Sunnah</span>
        </div>
      </div>
    </footer>
  );
}
