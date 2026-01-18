import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../api/blogs";
import type { FormEvent } from "react";

const CreateBlogForm = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const title = (form.elements.namedItem("title") as HTMLInputElement).value;
    const description = (
      form.elements.namedItem("description") as HTMLInputElement
    ).value;
    const content = (
      form.elements.namedItem("content") as HTMLTextAreaElement
    ).value;

    mutation.mutate({
      title,
      description,
      content,
      category: ["TECH"],
      date: new Date().toISOString(),
      coverImage: "https://via.placeholder.com/600",
    });

    form.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-lg border bg-white p-4"
    >
      <input
        name="title"
        placeholder="Title"
        className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus-visible:ring-2 focus-visible:ring-gray-200 focus-visible:ring-offset-2"
        required
      />
      <input
        name="description"
        placeholder="Description"
        className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus-visible:ring-2 focus-visible:ring-gray-200 focus-visible:ring-offset-2"
        required
      />
      <textarea
        name="content"
        placeholder="Content"
        className="min-h-28 w-full resize-y rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus-visible:ring-2 focus-visible:ring-gray-200 focus-visible:ring-offset-2"
        required
      />
      <button
        disabled={mutation.isPending}
        className="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60"
      >
        {mutation.isPending ? "Creating…" : "Create Blog"}
      </button>
    </form>
  );
};

export default CreateBlogForm;