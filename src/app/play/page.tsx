import type { Metadata } from "next";
import { Heist } from "@/components/game/heist";

export const prefetch = "force-disabled";

export const metadata: Metadata = {
  title: "Lena’s Cookie Heist",
  description: "A short catching game with Lena.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/play" },
};

export default function PlayPage() {
  return <Heist />;
}
