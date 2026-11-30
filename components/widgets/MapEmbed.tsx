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
          src="https://www.openstreetmap.org/export/embed.html?bbox=106.8166%2C-6.2200%2C106.8466%2C-6.1900&layer=mapnik"
          loading="lazy"
          className="h-full w-full border-0"
        />
      </div>
      <p className="px-3 py-2 text-xs text-ink-600">
        Lokasi kampus: Jurusan Kesehatan Gigi, Poltekkes Kemenkes Semarang.
      </p>
    </div>
  );
}
