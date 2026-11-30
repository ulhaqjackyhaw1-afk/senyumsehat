export function MapEmbed({
  title = "Peta Lokasi Poltekkes Kemenkes Semarang",
}: {
  title?: string;
}) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-[var(--line)] bg-mint-50 dark:bg-teal-900/30">
      <div className="relative aspect-video w-full">
        <iframe
          title={title}
          src="https://www.openstreetmap.org/export/embed.html?bbox=110.4225%2C-7.0609%2C110.4345%2C-7.0489&layer=mapnik&marker=-7.0549333%2C110.4285658"
          loading="lazy"
          className="h-full w-full border-0"
        />
      </div>
      <div className="px-3 py-2.5 text-xs text-ink-600 space-y-1">
        <p className="font-semibold text-teal-900 dark:text-mint-50">
          Poltekkes Kemenkes Semarang
        </p>
        <p>
          Jl. Tirto Agung, Pedalangan, Kec. Banyumanik, Kota Semarang, Jawa Tengah 50268
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=-7.0549333,110.4285658"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-bold text-coral-500 hover:underline"
        >
          Buka di Google Maps →
        </a>
      </div>
    </div>
  );
}
