export interface BlogRollLink {
  title: string;
  description: string;
  url: string;
}

export const siteMeta = {
  name: "Senyum Sehat Nusantara",
  tagline:
    "Catatan seorang tenaga kesehatan gigi tentang pelayanan, edukasi, dan senyum sehat untuk Indonesia.",
  author: "Ismiya Sari Dewi",
  role: "Mahasiswa Jurusan Kesehatan Gigi",
  institution: "Poltekkes Kemenkes Semarang",
  email: "email@example.com",
  location: "Jurusan Kesehatan Gigi, Poltekkes Kemenkes Semarang",
  funFacts: [
    {
      label: "Warna Favorit",
      value: "Biru",
    },
    {
      label: "Petualangan",
      value: "Suka menjelajah alam, terutama berburu keindahan curug.",
    },
    {
      label: "Elemen Favorit",
      value: "Pecinta air & langit – dua elemen yang selalu bikin hati tenang.",
    },
    {
      label: "Kegemaran",
      value: "Punya kegemaran pada taro.",
    },
  ],
};

export const blogRollLinks: BlogRollLink[] = [
  {
    title: "Kementerian Kesehatan RI",
    description: "Portal resmi informasi kesehatan nasional & program UKGS",
    url: "https://www.kemkes.go.id",
  },
  {
    title: "Ayo Sehat Kemenkes",
    description: "Media edukasi kesehatan masyarakat dan pencegahan stunting",
    url: "https://ayosehat.kemkes.go.id",
  },
  {
    title: "PDGI (Persatuan Dokter Gigi Indonesia)",
    description: "Organisasi profesi dokter gigi di Indonesia",
    url: "https://pdgi.or.id",
  },
  {
    title: "PPGI (Persatuan Perawat Gigi Indonesia)",
    description: "Organisasi profesi terapis gigi dan mulut Indonesia",
    url: "https://ppgi.or.id",
  },
  {
    title: "WHO Oral Health",
    description: "Panduan global kesehatan gigi dan mulut",
    url: "https://www.who.int/health-topics/oral-health",
  },
];
