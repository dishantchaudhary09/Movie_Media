import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";

function HomePage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        {/* Header */}
        <header
          className="
          mb-10
          flex
          flex-col
          items-center
          text-center
          gap-4
          "
        >
          <h1
            className="
            text-4xl
            sm:text-5xl
            md:text-6xl
            font-extrabold
            tracking-tight
            "
          >
            <span
              className="
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-purple-500
              bg-clip-text
              text-transparent
              "
            >
              Media Explorer
            </span>
          </h1>

          <p
            className="
            max-w-2xl
            text-sm
            sm:text-base
            md:text-lg
            text-slate-400
            "
          >
            Discover stunning photos and videos from multiple sources. Search,
            explore and save your favorite media.
          </p>

          {/* Small Badge */}
          <div
            className="
            rounded-full
            border
            border-white/10
            bg-white/5
            px-4
            py-1.5
            text-xs
            sm:text-sm
            text-slate-300
            backdrop-blur-md
            "
          >
            ✨ Explore • Save • Create
          </div>
        </header>

        {/* Main Content */}
        <section
          className="
          rounded-3xl
          glass
          p-4
          sm:p-6
          md:p-8
          shadow-2xl
          "
        >
          <div className="mb-6">
            <SearchBar />
          </div>

          <div className="mb-6">
            <Tabs />
          </div>

          <ResultGrid />
        </section>
      </div>
    </main>
  );
}

export default HomePage;
