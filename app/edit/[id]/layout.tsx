import type { Metadata } from "next";
import { noIndexRobots } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  return {
    title: "Edit resource",
    robots: noIndexRobots,
    alternates: { canonical: `/edit/${id}` },
  };
}

export default function EditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
