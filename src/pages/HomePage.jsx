import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";

function HomePage() {
  return (
    <main className="min-h-screen py-10">
      <div className="container-max">
        <header className="mb-8 flex flex-col gap-4 items-start">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            <span className="inline-block bg-clip-text text-white-700 from-accent-1 to-accent-2">
              Media Explorer
            </span>
          </h1>
        </header>

        <section className="glass rounded-2xl p-6 shadow-xl">
          <div className="mb-6">
            <SearchBar />
          </div>
          <div className="mb-6">
            <Tabs />
          </div>
          <div>
            <ResultGrid />
          </div>
        </section>
      </div>
    </main>
  );
}

export default HomePage;
