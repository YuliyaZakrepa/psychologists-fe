import HeroBlock from "@/components/HeroBlock/HeroBlock";
import css from "./page.module.css";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/store/seo";

export const metadata: Metadata = buildMetadata({
  title: "Psychologists | Find and book a psychologist online",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <main className={css.main}>
      <HeroBlock />
    </main>
  );
}
