import HomeLibrary from "./components/HomeLibrary";
import { listResources } from "@/lib/resources";
import { PAGE_SIZE } from "@/lib/site";
import type { InitialResourcePage } from "@/hooks/useResourcesInfinite";

export const revalidate = 60;

export default async function Home() {
  let initialPage: InitialResourcePage | undefined;

  try {
    const result = await listResources({ page: 1, limit: PAGE_SIZE });
    initialPage = {
      resources: result.data,
      total: result.pagination.total,
    };
  } catch (err) {
    console.error("Failed to server-render resources:", err);
  }

  return <HomeLibrary initialPage={initialPage} />;
}
