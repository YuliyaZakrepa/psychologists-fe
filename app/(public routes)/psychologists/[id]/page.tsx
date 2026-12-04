import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import {
  getPsychologistById,
  getPsychologistByIdServer,
} from "@/lib/api/psychologists";
import PsychologistDetailsCard from "@/components/PsychologistDetailsCard/PsychologistDetailsCard";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/store/seo";
import css from "./page.module.css";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { data: psychologist } = await getPsychologistByIdServer(id);

  return buildMetadata({
    title: psychologist.name,
    description: `${psychologist.name}: psychologist. Read about experience and approach, and book a session.`,
    path: `/psychologists/${id}`,
    images: psychologist.avatar_url
      ? [{ url: psychologist.avatar_url, alt: psychologist.name }]
      : undefined,
  });
}

export default async function CardDetails({ params }: Props) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["psychologist", id],
    queryFn: async () => (await getPsychologistById(id)).data,
  });
  return (
    <section className={`section ${css.pageSection}`}>
      <div className="container">
        <HydrationBoundary state={dehydrate(queryClient)}>
          <PsychologistDetailsCard />
        </HydrationBoundary>
      </div>
    </section>
  );
}
