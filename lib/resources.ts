import { connectDB } from "@/lib/mongoose";
import Resource, { TITLE_COLLATION } from "@/models/Resource";
import type { Resource as ResourceType } from "@/types/resource.types";

export type ResourceListResult = {
  data: ResourceType[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

function serialize(
  doc: Record<string, unknown> & { _id: { toString(): string } }
): ResourceType {
  return {
    _id: String(doc._id),
    title: String(doc.title ?? ""),
    url: String(doc.url ?? ""),
    description: String(doc.description ?? ""),
    tags: Array.isArray(doc.tags) ? doc.tags.map(String) : [],
    previewImage: (doc.previewImage as string | null | undefined) ?? null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export async function listResources(options: {
  q?: string;
  page: number;
  limit: number;
}): Promise<ResourceListResult> {
  await connectDB();

  const page = options.page;
  const limit = options.limit;
  const skip = (page - 1) * limit;
  const q = (options.q || "").trim();
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const filter = q
    ? {
        $or: [
          { title: { $regex: escaped, $options: "i" } },
          { description: { $regex: escaped, $options: "i" } },
          { tags: { $regex: escaped, $options: "i" } },
        ],
      }
    : {};

  const [docs, total] = await Promise.all([
    Resource.find(filter)
      .collation(TITLE_COLLATION)
      .sort({ title: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Resource.countDocuments(filter),
  ]);

  return {
    data: (docs as Array<Record<string, unknown> & { _id: { toString(): string } }>).map(
      serialize
    ),
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 0,
    },
  };
}
