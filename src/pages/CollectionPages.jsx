import { Link } from "react-router-dom";
import CollectionCard from "../components/CollectionCard";
import { useSelector } from "react-redux";

function CollectionPages() {
  const collection = useSelector((store) => store.collection.items);

  return (
    <main className="min-h-screen px-4 py-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-white">My Collection</h1>

        {/* Back Home Button */}
        <Link
          to="/"
          className="
          inline-flex
          items-center
          justify-center
          gap-2
          rounded-full
          bg-white/10
          backdrop-blur-md
          border
          border-white/20
          px-5
          py-2.5
          text-sm
          font-semibold
          text-white
          transition-all
          duration-300
          hover:bg-white
          hover:text-black
          hover:scale-105
          "
        >
          ← Back to Home
        </Link>
      </div>

      {/* Collection Grid */}
      <div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        gap-5
        "
      >
        {collection.map((item) => (
          <CollectionCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}

export default CollectionPages;
