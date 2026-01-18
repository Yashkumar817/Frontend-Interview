import { useState } from "react";
import BlogList from "./components/BlogList";
import BlogDetails from "./components/BlogDetails";
import CreateBlogForm from "./components/CreateBlogForm";
import Header from "./components/Header";

function App() {
  const [selectedBlog, setSelectedBlog] = useState<number | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header
        onCreateBlogClick={() => {
          setSelectedBlog(null);
          setSelectedCategory(null);
          setIsCreateOpen(true);
          setIsCategoriesOpen(false);
          requestAnimationFrame(() => {
            document.getElementById("create")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          });
        }}
        onHomeClick={() => {
          setSelectedBlog(null);
          setSelectedCategory(null);
          setIsCreateOpen(false);
          setIsCategoriesOpen(false);
        }}
        onCategoriesClick={() => {
          setSelectedBlog(null);
          setIsCreateOpen(false);
          setIsCategoriesOpen(true);
          requestAnimationFrame(() => {
            document.getElementById("categories")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          });
        }}
      />

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div id="top" className="scroll-mt-24" />

        <div id="create" className="scroll-mt-20" />
        {isCreateOpen && (
          <section className="mb-8">
            <h2 className="text-lg font-semibold">Create a blog</h2>
            <p className="text-sm text-gray-600 mt-1">
              Share a short description and the full content.
            </p>
            <div className="mt-4">
              <CreateBlogForm />
            </div>
          </section>
        )}

        {/* Mobile: details open as its own screen */}
        <div className="lg:hidden">
          {selectedBlog === null ? (
            <section>
              <div id="categories" className="scroll-mt-24">
                <h2 className="text-lg font-semibold">Latest posts</h2>
                <div className="mt-4">
                  <BlogList
                    onSelect={setSelectedBlog}
                    showCategories={isCategoriesOpen}
                    selectedCategory={selectedCategory}
                    onCategorySelect={(category) => {
                      setSelectedBlog(null);
                      setSelectedCategory((prev) =>
                        prev === category ? null : category
                      );
                    }}
                  />
                </div>
              </div>
            </section>
          ) : (
            <section>
              <button
                type="button"
                onClick={() => setSelectedBlog(null)}
                className="text-sm font-medium text-gray-700"
              >
                ← Back
              </button>
              <h2 className="mt-3 text-lg font-semibold">Post details</h2>
              <div className="mt-4">
                <BlogDetails blogId={selectedBlog} />
              </div>
            </section>
          )}
        </div>

        {/* Desktop: side-by-side */}
        <div className="hidden gap-6 lg:grid lg:grid-cols-2">
          <section>
            <div id="categories" className="scroll-mt-24">
              <h2 className="text-lg font-semibold">Latest posts</h2>
              <div className="mt-4">
                <BlogList
                  onSelect={setSelectedBlog}
                  showCategories={isCategoriesOpen}
                  selectedCategory={selectedCategory}
                  onCategorySelect={(category) => {
                    setSelectedBlog(null);
                    setSelectedCategory((prev) => prev === category ? null : category);
                  }}
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold">Post details</h2>
            <div className="mt-4">
              <BlogDetails blogId={selectedBlog} />
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-600">
          © {new Date().getFullYear()} CABLOG
        </div>
      </footer>
    </div>
  );
}

export default App;