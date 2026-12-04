import FavoritesClient from "@/components/FavoritesClient/FavoritesClient";
import { buildMetadata } from "@/lib/store/seo";

export const metadata = buildMetadata({
  title: "Favorites",
  path: "/favorites",
  noIndex: true,
});
export default function FavoritesPage() {
  return (
    <section className="section">
      <div className="container">
        <FavoritesClient />;
      </div>
    </section>
  );
}
