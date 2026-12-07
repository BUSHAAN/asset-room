import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { noIndexRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Login",
  robots: noIndexRobots,
  alternates: { canonical: "/login" },
};

export default function LoginRedirectPage() {
  redirect("/admin");
}
