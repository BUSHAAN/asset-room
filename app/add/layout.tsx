import type { Metadata } from "next";
import { noIndexRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Add resource",
  robots: noIndexRobots,
  alternates: { canonical: "/add" },
};

export default function AddLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
