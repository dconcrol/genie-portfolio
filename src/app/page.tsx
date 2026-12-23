import type { Metadata } from "next";
import { Prologue } from "@/components/story/Prologue";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <Prologue />;
}
