import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogs";

const formatDate = (isoDate: string) => {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "long",
    day: "2-digit",
  }).format(date);
};

const BlogDetails = ({ blogId }: { blogId: number | null }) => {
  const { data, isLoading } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId!),
    enabled: !!blogId,
  });

  if (!blogId) {
    return (
      <div className="rounded-lg border bg-white p-6 text-sm text-gray-600">
        Select a blog from the list to read it here.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="rounded-lg border bg-white p-6 text-sm text-gray-600">
        Loading blog...
      </div>
    );
  }

  return (
    <article className="overflow-hidden rounded-lg border bg-white">
      <div className="space-y-4 p-6">
        {data?.coverImage ? (
          <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-lg bg-gray-100 sm:h-72">
            <img
              src={data.coverImage}
              alt=""
              className="h-full w-full object-contain"
              loading="lazy"
            />
          </div>
        ) : null}
        <p className="text-xs text-gray-500">
          {(data?.category ?? []).join(", ")}
          {data?.date ? ` • ${formatDate(data.date)}` : ""}
        </p>
        <h1 className="text-2xl font-bold leading-tight text-gray-900">
          {data?.title}
        </h1>
        <p className="whitespace-pre-wrap text-sm leading-7 text-gray-800">
          {data?.content}
        </p>
      </div>
    </article>
  );
};

export default BlogDetails;