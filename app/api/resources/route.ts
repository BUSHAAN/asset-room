import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Resource from "@/models/Resource";
import { resourceSchema } from "@/validators/resource";
import { requireAuth } from "@/lib/auth";
import { fetchOgImage } from "@/lib/preview";
import { listResources } from "@/lib/resources";
import { PAGE_SIZE } from "@/lib/site";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const q = (searchParams.get("q") || "").trim();
    const rawPage = Number(searchParams.get("page") || 1);
    const rawLimit = Number(searchParams.get("limit") || PAGE_SIZE);

    const page =
      Number.isFinite(rawPage) && rawPage > 0 ? Math.floor(rawPage) : 1;
    const limit = Number.isFinite(rawLimit)
      ? Math.min(Math.max(Math.floor(rawLimit), 1), 50)
      : PAGE_SIZE;

    const result = await listResources({ q, page, limit });
    return NextResponse.json(result);
  } catch (err) {
    console.error("GET /api/resources:", err);
    return NextResponse.json(
      { error: "Failed to fetch resources" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth(req);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const body = await req.json();

    const parsed = resourceSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const previewImage = await fetchOgImage(parsed.data.url);

    const resource = await Resource.create({
      ...parsed.data,
      previewImage: previewImage ?? undefined,
    });

    return NextResponse.json(resource, { status: 201 });
  } catch (err) {
    console.error("POST /api/resources:", err);
    return NextResponse.json(
      { error: "Failed to create resource" },
      { status: 500 }
    );
  }
}
