type HeaderProps = {
  brandName?: string;
  onCreateBlogClick?: () => void;
  onHomeClick?: () => void;
  onCategoriesClick?: () => void;
};

const Header = ({
  brandName = "CABLOG",
  onCreateBlogClick,
  onHomeClick,
  onCategoriesClick,
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:py-4">

        {/* Logo + Brand */}
        <a
          href="#top"
          className="flex items-center gap-2 group focus-visible:outline-none"
          aria-label={brandName}
        >
          {/* Logo */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-md group-hover:scale-105 transition-transform">
            C
          </div>

          {/* Brand Name */}
          <span className="text-lg font-extrabold tracking-wide text-gray-900">
            {brandName}
          </span>
        </a>

        {/* Navigation */}
        <nav className="flex items-center gap-3 text-sm">

          <a
            href="#top"
            onClick={onHomeClick}
            className="rounded-full px-4 py-2 font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-300"
          >
            Home
          </a>

          <a
            href="#categories"
            onClick={onCategoriesClick}
            className="rounded-full px-4 py-2 font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-300"
          >
            Categories
          </a>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onCreateBlogClick}
            className="rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2 font-semibold text-white shadow-md hover:shadow-lg hover:brightness-110 transition-all duration-300"
          >
            ✍ Create Blog
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;