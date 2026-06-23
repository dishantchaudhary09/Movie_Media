import { useDispatch } from "react-redux";
import { addCollection } from "../redux/features/collectionSlice";

function ResultCard({ item }) {
  const dispatch = useDispatch();
  const addToCollection = (item) => {
    dispatch(addCollection(item));
  };
  const mediaSrc = item.src || item.thumbnail || "";
  return (
    <div className="group overflow-hidden rounded-3xl bg-slate-900 shadow-2xl shadow-slate-950/40 transition-transform duration-300 hover:-translate-y-1 hover:shadow-accent-2/30">
      <div className="aspect-[4/5] w-full overflow-hidden bg-slate-900">
        {item.type === "photo" ? (
          <img
            className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
            src={mediaSrc}
            alt={item.title}
          />
        ) : item.type === "video" ? (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            playsInline
            src={mediaSrc}
            poster={item.thumbnail}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-slate-800 text-slate-200">
            No preview
          </div>
        )}
      </div>

      <div className="p-4 glass flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-white sm:text-base">
            {item.title || "Untitled"}
          </h2>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCollection(item);
          }}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-accent-1 to-accent-2 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-accent-2/25 transition-transform duration-200 hover:scale-105"
        >
          Save
        </button>
      </div>
    </div>
  );
}

export default ResultCard;
