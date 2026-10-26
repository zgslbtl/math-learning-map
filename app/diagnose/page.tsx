import { notFound } from "next/navigation";
import { byId } from "@/lib/graph";
import DiagnosisWorkspace from "@/components/DiagnosisWorkspace";
export const metadata = { title: "学习诊断" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ node?: string }>;
}) {
  const { node = "quadratic-function" } = await searchParams;
  if (!byId[node]) notFound();
  return <DiagnosisWorkspace key={node} target={node} />;
}
