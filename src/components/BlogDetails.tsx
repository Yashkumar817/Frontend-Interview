import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogs";
import { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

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
  const [reaction, setReaction] = useState<"like" | "dislike" | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId!),
    enabled: !!blogId,
  });

  useEffect(() => {
    setReaction(null);
  }, [blogId]);

  if (!blogId) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-gray-600">
          Select a blog from the list to read it here.
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-gray-600">
          Loading blog...
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <CardContent className="space-y-4 p-6">
        {data?.coverImage ? (
          <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-lg bg-gray-100 sm:h-72">
            <img
              src={data.coverImage}
              alt={data.title ?? "Blog cover"}
              className="h-full w-full object-contain"
              loading="lazy"
            />
          </div>
        ) : null}
        <div className="grid gap-2 rounded-lg border bg-gray-50 p-3 text-xs text-gray-700 sm:grid-cols-2">
          <div>
            <span className="font-semibold text-gray-900">Category: </span>
            {(data?.category ?? []).length > 0
              ? (data?.category ?? []).join(", ")
              : "—"}
          </div>
          <div>
            <span className="font-semibold text-gray-900">Date: </span>
            {data?.date ? formatDate(data.date) : "—"}
          </div>
        </div>
        <h1 className="text-2xl font-bold leading-tight text-gray-900">
          {data?.title}
        </h1>
        {data?.description ? (
          <p className="text-sm text-gray-600">{data.description}</p>
        ) : null}
        <p className="whitespace-pre-wrap text-sm leading-7 text-gray-800">
          {data?.content}
        </p>

        <div className="flex items-center justify-end gap-2 border-t pt-4">
          <Button
            aria-pressed={reaction === "like"}
            onClick={() =>
              setReaction((prev) => (prev === "like" ? null : "like"))
            }
            className={
              reaction === "like"
                ? "border-gray-900 bg-gray-900 text-white hover:bg-gray-800"
                : ""
            }
          >
            Like
          </Button>
          <Button
            aria-pressed={reaction === "dislike"}
            onClick={() =>
              setReaction((prev) => (prev === "dislike" ? null : "dislike"))
            }
            className={
              reaction === "dislike"
                ? "border-gray-900 bg-gray-900 text-white hover:bg-gray-800"
                : ""
            }
          >
            Dislike
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default BlogDetails;