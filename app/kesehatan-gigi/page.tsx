import type { Metadata } from "next";
import { KesehatanGigiClient } from "@/components/kesehatan/KesehatanGigiClient";

export const metadata: Metadata = {
  title: "Panduan Kesehatan Gigi & Mulut",
  description:
    "Panduan lengkap anatomi gigi, masalah gigi umum, teknik menyikat gigi 2 menit, makanan sahabat gigi, perawatan per usia, dan FAQ mitos vs fakta.",
};

export default function KesehatanGigiPage() {
  return <KesehatanGigiClient />;
}
