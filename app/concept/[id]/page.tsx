import { notFound } from "next/navigation";
import topics from "@/data/topics.json";
import GraphExplorer from "@/components/GraphExplorer";
export function generateStaticParams() {
  return topics.map((t) => ({ id: t.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const t = topics.find((t) => t.id === id);
  return {
    title: t?.name_zh || "知识未找到",
    description: t
      ? `看看${t.name_zh}从哪里来，又会通向哪里。${t.description}`
      : undefined,
    openGraph: {
      title: `${t?.name_zh}｜Math Learning Map`,
      description: t?.description,
      images: ["/opengraph-image"],
    },
  };
}
export default async function ConceptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!topics.some((t) => t.id === id)) notFound();
  return <GraphExplorer initialId={id} />;
}
