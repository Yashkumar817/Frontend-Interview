import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../api/blogs";
import type { Blog } from "../types/blog";
import { Card, CardContent } from "./ui/card.tsx";

const formatDate = (isoDate: string) => {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(date);
};

const BlogList = ({
  onSelect,
  showCategories,
}: {
  onSelect: (id: number) => void;
  showCategories: boolean;
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) return <p>Loading blogs...</p>;
  if (isError) return <p>Error loading blogs</p>;

  const categories = Array.from(
    new Set((data ?? []).flatMap((blog) => blog.category ?? []))
  )
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b));

  return (
    <div className="space-y-4">
      {showCategories && categories.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((category) => (
            <span
              key={category}
              className="shrink-0 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700"
            >
              {category}
            </span>
          ))}
        </div>
      )}

      <div className="space-y-4">
        {data?.map((blog: Blog) => (
          <Card
            key={blog.id}
            className="cursor-pointer transition-colors hover:bg-gray-50 focus-within:ring-2 focus-within:ring-gray-200"
            onClick={() => onSelect(blog.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">
                    {blog.category.join(", ")}
                    {blog.date ? ` • ${formatDate(blog.date)}` : ""}
                  </p>
                  <h3 className="mt-1 font-semibold leading-snug text-gray-900 truncate">
                    {blog.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                    {blog.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default BlogList;